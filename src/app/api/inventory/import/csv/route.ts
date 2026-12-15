import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit';
import type { ParsedInventoryItem } from '@/lib/import/inventory-ocr-processor';

/* ------------------------------------------------------------------ */
/*  GET — Download CSV template for inventory import                   */
/* ------------------------------------------------------------------ */
export async function GET() {
  const csv = [
    'product_name,location,quantity,reorder_point,unit_of_measure,notes',
    'Jollof Rice,Main Store,50,10,bags,',
    'Chicken Wings,Cold Room,200,30,packs,Frozen',
    'Palm Oil,Warehouse A,25,5,kegs,25-litre kegs',
  ].join('\n');

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="inventory_import_template.csv"',
    },
  });
}

/* ------------------------------------------------------------------ */
/*  POST — Parse CSV content for inventory items                       */
/* ------------------------------------------------------------------ */

// Header aliases for fuzzy matching
const HEADER_MAP: Record<string, string[]> = {
  product_identifier: ['product', 'product_name', 'product name', 'item', 'name', 'sku', 'product code', 'goods', 'description'],
  location_name: ['location', 'warehouse', 'store', 'branch', 'outlet', 'location_name', 'location name', 'store name'],
  quantity: ['quantity', 'qty', 'stock', 'count', 'available', 'on_hand', 'on hand', 'in stock', 'units', 'amount', 'balance'],
  reorder_point: ['reorder', 'reorder_point', 'reorder point', 'min', 'minimum', 'min_stock', 'min stock', 'low stock'],
  unit_of_measure: ['unit', 'uom', 'unit_of_measure', 'unit of measure', 'measurement'],
  notes: ['notes', 'note', 'comment', 'comments', 'remarks', 'memo'],
};

function matchHeader(raw: string): string | null {
  const h = raw.toLowerCase().replace(/[^a-z0-9 _]/g, '').trim();
  for (const [field, aliases] of Object.entries(HEADER_MAP)) {
    if (aliases.includes(h)) return field;
  }
  return null;
}

function parseQuantity(raw: string): number {
  if (!raw) return 0;
  // Remove common suffixes: pcs, units, bags, etc.
  const cleaned = raw.replace(/[^\d.,\-]/g, '').replace(/,/g, '');
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : Math.max(0, Math.round(n));
}

export async function POST(req: NextRequest) {
  try {
    const rlIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rl = checkRateLimit(`inventoryImport:${rlIp}`, RATE_LIMITS.contactImport);
    if (!rl.success) return rateLimitResponse(rl);

    await requireRole('admin');

    const body = await req.json();
    const { content } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'content (string) is required — paste CSV text' },
        { status: 400 },
      );
    }

    // Split into lines, skip empty
    const lines = content.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 2) {
      return NextResponse.json(
        { error: 'CSV must have a header row and at least one data row' },
        { status: 400 },
      );
    }

    // Detect delimiter
    const firstLine = lines[0];
    const delimiter = firstLine.includes('\t') ? '\t' : ',';

    // Parse header
    const rawHeaders = firstLine.split(delimiter).map((h) => h.trim().replace(/^"|"$/g, ''));
    const colMap: Record<string, number> = {};
    rawHeaders.forEach((h, i) => {
      const field = matchHeader(h);
      if (field && !(field in colMap)) colMap[field] = i;
    });

    if (!('product_identifier' in colMap) && !('quantity' in colMap)) {
      return NextResponse.json(
        {
          error: 'Could not detect product or quantity columns. Expected headers like: product, item, name, quantity, qty, stock',
          detectedHeaders: rawHeaders,
        },
        { status: 400 },
      );
    }

    const limit = IMPORT_LIMITS.inventory.csv.perFile;
    const warnings: string[] = [];
    const items: ParsedInventoryItem[] = [];
    let truncated = false;

    for (let i = 1; i < lines.length; i++) {
      if (items.length >= limit) {
        truncated = true;
        warnings.push(`File contained more than ${limit.toLocaleString()} rows. Only the first ${limit.toLocaleString()} were imported.`);
        break;
      }

      const cols = lines[i].split(delimiter).map((c) => c.trim().replace(/^"|"$/g, ''));
      const productId = cols[colMap.product_identifier ?? -1]?.trim() || '';
      if (!productId) continue; // skip rows without product identifier

      const rawQty = cols[colMap.quantity ?? -1] || '0';
      const quantity = parseQuantity(rawQty);
      const location = cols[colMap.location_name ?? -1]?.trim() || '';
      const rawReorder = cols[colMap.reorder_point ?? -1] || '';
      const reorderPoint = rawReorder ? parseQuantity(rawReorder) : null;
      const unit = cols[colMap.unit_of_measure ?? -1]?.trim() || undefined;
      const notes = cols[colMap.notes ?? -1]?.trim() || undefined;

      const itemWarnings: string[] = [];
      let confidence = 1.0;

      if (quantity === 0 && rawQty !== '0') {
        itemWarnings.push(`Could not parse quantity "${rawQty}", defaulted to 0`);
        confidence = 0.7;
      }
      if (!location) {
        confidence = Math.min(confidence, 0.9);
      }

      items.push({
        product_identifier: productId,
        location_name: location,
        quantity,
        reorder_point: reorderPoint !== null ? reorderPoint : null,
        unit_of_measure: unit,
        notes,
        confidence,
        warnings: itemWarnings,
      });
    }

    return NextResponse.json({
      items,
      warnings,
      total: items.length,
      originalCount: lines.length - 1,
      truncated,
      columnMapping: colMap,
      source: 'csv',
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
