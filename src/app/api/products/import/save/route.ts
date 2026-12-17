import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';

interface ProductToSave {
  name: string;
  price: number;
  category?: string;
  description?: string;
  short_pitch?: string;
  cost?: number;
  sku?: string;
  image_url?: string;
  status?: string;
  unit_of_measure?: string;
  track_inventory?: boolean;
  reorder_point?: number;
  tags?: string[];
}

export async function POST(req: NextRequest) {
  try {
    const ctx = await requireRole('admin');
    const body = await req.json();
    const { products, updateExisting } = body as {
      products: ProductToSave[];
      updateExisting?: boolean;
    };

    if (!Array.isArray(products) || products.length === 0) {
      return NextResponse.json(
        { error: 'products array is required' },
        { status: 400 },
      );
    }

    if (products.length > 500) {
      return NextResponse.json(
        { error: 'Maximum 500 products per import' },
        { status: 400 },
      );
    }

    // Generate import tag for undo support
    const now = new Date();
    const importTag = `import_${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;

    // ── Fetch existing products for duplicate checking ───
    const { data: existingProducts } = await ctx.supabase
      .from('products')
      .select('id, name, sku')
      .eq('account_id', ctx.accountId);

    const nameToId = new Map<string, string>();
    const skuToId = new Map<string, string>();
    (existingProducts || []).forEach((p) => {
      if (p.name) nameToId.set(p.name.toLowerCase(), p.id);
      if (p.sku) skuToId.set(p.sku, p.id);
    });

    // ── Process each product ────────────────────────────
    let imported = 0;
    let updated = 0;
    let duplicates = 0;
    let failed = 0;
    const importedIds: string[] = [];
    const errors: { row: number; identifier: string; reason: string }[] = [];

    for (let i = 0; i < products.length; i++) {
      const p = products[i];
      const identifier = p.name?.trim() || p.sku?.trim() || `Row ${i + 1}`;

      if (!p.name?.trim()) {
        errors.push({ row: i + 1, identifier, reason: 'Missing product name' });
        failed++;
        continue;
      }

      // Check for duplicate by name or SKU
      const nameLower = p.name.trim().toLowerCase();
      const existingId = nameToId.get(nameLower) || (p.sku?.trim() ? skuToId.get(p.sku.trim()) : undefined);

      if (existingId) {
        if (updateExisting) {
          // Update existing product
          const updatePayload: Record<string, unknown> = {
            price: Number(p.price) || 0,
            status: p.status || 'active',
            category: p.category?.trim() || null,
            description: p.description?.trim() || null,
            short_pitch: p.short_pitch?.trim() || null,
            cost: p.cost != null ? Number(p.cost) : null,
            sku: p.sku?.trim() || null,
            image_url: p.image_url?.trim() || null,
            unit_of_measure: p.unit_of_measure?.trim() || 'pieces',
            track_inventory: p.track_inventory ?? false,
            reorder_point: p.reorder_point ?? 5,
          };

          const { error: updErr } = await ctx.supabase
            .from('products')
            .update(updatePayload)
            .eq('id', existingId);

          if (updErr) {
            errors.push({ row: i + 1, identifier, reason: `Update failed: ${updErr.message}` });
            failed++;
          } else {
            updated++;
          }
        } else {
          duplicates++;
        }
        continue;
      }

      // Insert new product with import tag
      const existingTags = Array.isArray(p.tags) ? p.tags : [];
      const row = {
        account_id: ctx.accountId,
        name: p.name.trim(),
        price: Number(p.price) || 0,
        status: p.status || 'active',
        category: p.category?.trim() || null,
        description: p.description?.trim() || null,
        short_pitch: p.short_pitch?.trim() || null,
        cost: p.cost != null ? Number(p.cost) : null,
        sku: p.sku?.trim() || null,
        image_url: p.image_url?.trim() || null,
        unit_of_measure: p.unit_of_measure?.trim() || 'pieces',
        track_inventory: p.track_inventory ?? false,
        reorder_point: p.reorder_point ?? 5,
        tags: [...existingTags, importTag],
      };

      const { data: inserted, error: insErr } = await ctx.supabase
        .from('products')
        .insert(row)
        .select('id, name')
        .single();

      if (insErr) {
        errors.push({ row: i + 1, identifier, reason: `Insert failed: ${insErr.message}` });
        failed++;
      } else {
        imported++;
        if (inserted?.id) {
          importedIds.push(inserted.id);
          // Update lookup maps for subsequent duplicate checks within same batch
          nameToId.set(nameLower, inserted.id);
          if (p.sku?.trim()) skuToId.set(p.sku.trim(), inserted.id);
        }
      }
    }

    // ── Log to import_history ────────────────────────────
    await ctx.supabase.from('import_history').insert({
      account_id: ctx.accountId,
      entity_type: 'products',
      source_type: body.sourceType || 'csv',
      items_imported: imported,
      items_updated: updated,
      items_failed: failed,
      items_duplicate: duplicates,
      import_tag: importTag,
      metadata: { errors: errors.length > 0 ? errors.slice(0, 20) : undefined },
    }).then(() => {}).catch(() => {}); // non-blocking

    return NextResponse.json({
      imported,
      updated,
      duplicates,
      failed,
      errors: errors.length > 0 ? errors : undefined,
      tagName: importTag,
      importedIds,
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
