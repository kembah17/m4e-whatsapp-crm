import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';
import { parseInventoryExcel } from '@/lib/import/inventory-excel-parser';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit';
import type { ParsedInventoryItem } from '@/lib/import/inventory-ocr-processor';

/**
 * POST /api/inventory/import/google-sheets
 *
 * Accepts a Google Sheets URL, exports it as XLSX (or CSV fallback),
 * and parses inventory items using the same pipeline as Excel/CSV imports.
 */
export async function POST(req: NextRequest) {
  try {
    const rlIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rl = checkRateLimit(`inventoryImport:${rlIp}`, RATE_LIMITS.contactImport);
    if (!rl.success) return rateLimitResponse(rl);

    await requireRole('admin');

    const body = await req.json();
    const { url } = body;

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'A Google Sheets URL is required' },
        { status: 400 },
      );
    }

    if (!url.includes('docs.google.com/spreadsheets')) {
      return NextResponse.json(
        { error: 'URL must be a Google Sheets link (docs.google.com/spreadsheets/...)' },
        { status: 400 },
      );
    }

    const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
    if (!match) {
      return NextResponse.json(
        { error: 'Could not extract spreadsheet ID from URL. Make sure the sheet is shared publicly.' },
        { status: 400 },
      );
    }

    const spreadsheetId = match[1];
    const gidMatch = url.match(/gid=([0-9]+)/);
    const gid = gidMatch ? gidMatch[1] : '0';

    // Try XLSX export first for richer parsing
    const xlsxUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=xlsx&gid=${gid}`;

    const xlsxResponse = await fetch(xlsxUrl, {
      headers: { Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
      signal: AbortSignal.timeout(20000),
    });

    if (!xlsxResponse.ok) {
      // Fallback: try CSV export
      const csvUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv&gid=${gid}`;
      const csvResponse = await fetch(csvUrl, {
        headers: { Accept: 'text/csv' },
        signal: AbortSignal.timeout(15000),
      });

      if (!csvResponse.ok) {
        return NextResponse.json(
          {
            error: csvResponse.status === 404
              ? 'Spreadsheet not found. Make sure it exists and is shared publicly (Anyone with the link can view).'
              : `Failed to fetch spreadsheet (HTTP ${csvResponse.status}). Ensure the sheet is shared publicly.`,
          },
          { status: 400 },
        );
      }

      const csvText = await csvResponse.text();
      if (!csvText.trim()) {
        return NextResponse.json(
          { error: 'The spreadsheet appears to be empty' },
          { status: 400 },
        );
      }

      // Parse CSV content using inline inventory CSV parser
      const result = parseCSVInventory(csvText);
      const limit = IMPORT_LIMITS.inventory.googleSheets?.perSheet ?? 2000;
      let items = result.items;
      const originalCount = items.length;
      let truncated = false;
      let warning: string | undefined;

      if (items.length > limit) {
        warning = `Sheet contained ${originalCount.toLocaleString()} rows. Only the first ${limit.toLocaleString()} were imported.`;
        items = items.slice(0, limit);
        truncated = true;
      }

      return NextResponse.json({
        items,
        warnings: result.warnings,
        total: items.length,
        originalCount,
        truncated,
        ...(warning && { warning }),
        source: 'google-sheets',
      });
    }

    // Parse XLSX using the inventory Excel parser
    const arrayBuffer = await xlsxResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const result = parseInventoryExcel(buffer);

    const limit = IMPORT_LIMITS.inventory.googleSheets?.perSheet ?? 2000;
    let items = result.items;
    const originalCount = result.originalCount;
    let truncated = result.truncated;
    let warning: string | undefined;

    if (items.length > limit) {
      warning = `Sheet contained ${originalCount.toLocaleString()} rows. Only the first ${limit.toLocaleString()} were imported.`;
      items = items.slice(0, limit);
      truncated = true;
    }

    return NextResponse.json({
      items,
      warnings: result.warnings,
      total: items.length,
      originalCount,
      truncated,
      ...(warning && { warning }),
      source: 'google-sheets',
    });
  } catch (err) {
    console.error('[inventory-google-sheets-import] error:', err);
    return toErrorResponse(err);
  }
}

// ── Inline CSV parser for fallback ──────────────────────────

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

function parseQty(raw: string): number {
  if (!raw) return 0;
  const cleaned = raw.replace(/[^\d.,\-]/g, '').replace(/,/g, '');
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : Math.max(0, Math.round(n));
}

function parseCSVInventory(content: string): { items: ParsedInventoryItem[]; warnings: string[] } {
  const lines = content.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return { items: [], warnings: ['No data rows found'] };

  const delimiter = lines[0].includes('\t') ? '\t' : ',';
  const rawHeaders = lines[0].split(delimiter).map((h) => h.trim().replace(/^"|"$/g, ''));
  const colMap: Record<string, number> = {};
  rawHeaders.forEach((h, i) => {
    const field = matchHeader(h);
    if (field && !(field in colMap)) colMap[field] = i;
  });

  if (!('product_identifier' in colMap) && !('quantity' in colMap)) {
    return { items: [], warnings: ['Could not detect product or quantity columns'] };
  }

  const items: ParsedInventoryItem[] = [];
  const warnings: string[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(delimiter).map((c) => c.trim().replace(/^"|"$/g, ''));
    const productId = cols[colMap.product_identifier ?? -1]?.trim() || '';
    if (!productId) continue;

    const rawQty = cols[colMap.quantity ?? -1] || '0';
    const quantity = parseQty(rawQty);
    const location = cols[colMap.location_name ?? -1]?.trim() || '';
    const rawReorder = cols[colMap.reorder_point ?? -1] || '';
    const reorderPoint = rawReorder ? parseQty(rawReorder) : null;
    const unit = cols[colMap.unit_of_measure ?? -1]?.trim() || undefined;
    const notes = cols[colMap.notes ?? -1]?.trim() || undefined;

    const itemWarnings: string[] = [];
    let confidence = 1.0;

    if (quantity === 0 && rawQty !== '0') {
      itemWarnings.push(`Could not parse quantity "${rawQty}", defaulted to 0`);
      confidence = 0.7;
    }
    if (!location) confidence = Math.min(confidence, 0.9);

    items.push({
      product_identifier: productId,
      location_name: location,
      quantity,
      reorder_point: reorderPoint,
      unit_of_measure: unit,
      notes,
      confidence,
      warnings: itemWarnings,
    });
  }

  return { items, warnings };
}
