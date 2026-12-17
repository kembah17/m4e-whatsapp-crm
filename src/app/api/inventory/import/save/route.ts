import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';

interface InventoryItemToSave {
  product_identifier: string;
  location_name: string;
  quantity: number;
  reorder_point?: number | null;
  unit_of_measure?: string;
  notes?: string;
}

export async function POST(req: NextRequest) {
  try {
    const ctx = await requireRole('admin');
    const body = await req.json();
    const { items, updateExisting } = body as {
      items: InventoryItemToSave[];
      updateExisting?: boolean;
    };

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'items array is required' },
        { status: 400 },
      );
    }

    if (items.length > 500) {
      return NextResponse.json(
        { error: 'Maximum 500 items per import' },
        { status: 400 },
      );
    }

    // ── Fetch existing products for matching ────────────────
    const { data: existingProducts } = await ctx.supabase
      .from('products')
      .select('id, name, sku')
      .eq('account_id', ctx.accountId);

    const productsByNameLower = new Map<string, string>();
    const productsBySku = new Map<string, string>();
    (existingProducts || []).forEach((p) => {
      if (p.name) productsByNameLower.set(p.name.toLowerCase(), p.id);
      if (p.sku) productsBySku.set(p.sku, p.id);
    });

    // ── Fetch existing locations ────────────────────────────
    const { data: existingLocations } = await ctx.supabase
      .from('inventory_locations')
      .select('id, name')
      .eq('account_id', ctx.accountId);

    const locationsByNameLower = new Map<string, string>();
    (existingLocations || []).forEach((l) => {
      if (l.name) locationsByNameLower.set(l.name.toLowerCase(), l.id);
    });

    // ── Fetch existing inventory levels for duplicate check ─
    const { data: existingLevels } = await ctx.supabase
      .from('inventory_levels')
      .select('id, product_id, location_id')
      .eq('account_id', ctx.accountId);

    const levelKey = (productId: string, locationId: string) =>
      `${productId}::${locationId}`;
    const existingLevelKeys = new Set<string>();
    const existingLevelIds = new Map<string, string>();
    (existingLevels || []).forEach((lv) => {
      const key = levelKey(lv.product_id, lv.location_id);
      existingLevelKeys.add(key);
      existingLevelIds.set(key, lv.id);
    });

    // ── Process each item ───────────────────────────────────
    let imported = 0;
    let updated = 0;
    let failed = 0;
    const importedIds: string[] = [];
    const errors: { row: number; identifier: string; reason: string }[] = [];

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const identifier = item.product_identifier?.trim() || `Row ${i + 1}`;

      // Validate required fields
      if (!item.product_identifier?.trim()) {
        errors.push({ row: i + 1, identifier, reason: 'Missing product identifier' });
        failed++;
        continue;
      }
      if (!item.location_name?.trim()) {
        errors.push({ row: i + 1, identifier, reason: 'Missing location name' });
        failed++;
        continue;
      }
      if (item.quantity == null || isNaN(Number(item.quantity))) {
        errors.push({ row: i + 1, identifier, reason: 'Invalid quantity' });
        failed++;
        continue;
      }

      // ── Match product ───────────────────────────────────
      const nameLower = item.product_identifier.trim().toLowerCase();
      let productId =
        productsBySku.get(item.product_identifier.trim()) ||
        productsByNameLower.get(nameLower);

      if (!productId) {
        // Try ILIKE query as fallback for partial matches
        const { data: matched } = await ctx.supabase
          .from('products')
          .select('id')
          .eq('account_id', ctx.accountId)
          .ilike('name', item.product_identifier.trim())
          .limit(1);

        if (matched && matched.length > 0) {
          productId = matched[0].id;
        }
      }

      if (!productId) {
        errors.push({ row: i + 1, identifier, reason: 'Product not found' });
        failed++;
        continue;
      }

      // ── Match or create location ────────────────────────
      const locNameLower = item.location_name.trim().toLowerCase();
      let locationId = locationsByNameLower.get(locNameLower);

      if (!locationId) {
        const { data: newLoc, error: locErr } = await ctx.supabase
          .from('inventory_locations')
          .insert({
            account_id: ctx.accountId,
            name: item.location_name.trim(),
          })
          .select('id')
          .single();

        if (locErr || !newLoc) {
          errors.push({
            row: i + 1,
            identifier,
            reason: `Failed to create location: ${locErr?.message || 'unknown error'}`,
          });
          failed++;
          continue;
        }
        locationId = newLoc.id;
        locationsByNameLower.set(locNameLower, newLoc.id);
      }

      // locationId is guaranteed defined here (set from map or insert above)
      if (!locationId) {
        errors.push({ row: i + 1, identifier, reason: 'Location could not be resolved' });
        failed++;
        continue;
      }

      // ── Check if inventory level already exists ─────────
      const key = levelKey(productId, locationId);
      const alreadyExists = existingLevelKeys.has(key);

      if (alreadyExists && !updateExisting) {
        // Skip — user chose not to update existing
        continue;
      }

      const row = {
        account_id: ctx.accountId,
        product_id: productId,
        location_id: locationId,
        quantity: Number(item.quantity),
        reorder_point: item.reorder_point != null ? Number(item.reorder_point) : null,
        unit_of_measure: item.unit_of_measure?.trim() || null,
        notes: item.notes?.trim() || null,
        updated_at: new Date().toISOString(),
      };

      if (alreadyExists) {
        // Update existing level
        const existingId = existingLevelIds.get(key)!;
        const { error: updErr } = await ctx.supabase
          .from('inventory_levels')
          .update(row)
          .eq('id', existingId);

        if (updErr) {
          errors.push({
            row: i + 1,
            identifier,
            reason: `Update failed: ${updErr.message}`,
          });
          failed++;
        } else {
          updated++;
        }
      } else {
        // Insert new level
        const { data: insData, error: insErr } = await ctx.supabase
          .from('inventory_levels')
          .insert(row)
          .select('id')
          .single();

        if (insErr) {
          errors.push({
            row: i + 1,
            identifier,
            reason: `Insert failed: ${insErr.message}`,
          });
          failed++;
        } else {
          imported++;
          existingLevelKeys.add(key);
          if (insData?.id) importedIds.push(insData.id);
        }
      }
    }

    // ── Log to import_history ────────────────────────────
    await ctx.supabase.from('import_history').insert({
      account_id: ctx.accountId,
      entity_type: 'inventory',
      source_type: body.sourceType || 'csv',
      items_imported: imported,
      items_updated: updated,
      items_failed: failed,
      items_duplicate: 0,
      metadata: { errors: errors.length > 0 ? errors.slice(0, 20) : undefined },
    }).then(() => {}).catch(() => {}); // non-blocking

    return NextResponse.json({
      imported,
      updated,
      failed,
      errors: errors.length > 0 ? errors : undefined,
      importedIds,
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
