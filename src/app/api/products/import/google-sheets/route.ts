import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';
import { parseProductExcel } from '@/lib/import/product-excel-parser';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit';

/**
 * POST /api/products/import/google-sheets
 *
 * Accepts a Google Sheets URL, exports it as CSV, and parses
 * products using the same pipeline as Excel/CSV imports.
 */
export async function POST(req: NextRequest) {
  try {
    const rlIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rl = checkRateLimit(`productImport:${rlIp}`, RATE_LIMITS.contactImport);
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

    // Validate it looks like a Google Sheets URL
    if (!url.includes('docs.google.com/spreadsheets')) {
      return NextResponse.json(
        { error: 'URL must be a Google Sheets link (docs.google.com/spreadsheets/...)' },
        { status: 400 },
      );
    }

    // Extract the spreadsheet ID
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

    // Export as XLSX for richer parsing (handles merged cells, formatting better)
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

      // Parse CSV content using the product CSV parser logic
      const csvText = await csvResponse.text();
      if (!csvText.trim()) {
        return NextResponse.json(
          { error: 'The spreadsheet appears to be empty' },
          { status: 400 },
        );
      }

      // Use inline CSV parsing (same as product CSV route)
      const result = parseCSVProducts(csvText);
      const limit = IMPORT_LIMITS.products.googleSheets?.perSheet ?? 500;
      let products = result.products;
      const originalCount = products.length;
      let truncated = false;
      let warning: string | undefined;

      if (products.length > limit) {
        warning = `Sheet contained ${originalCount.toLocaleString()} rows. Only the first ${limit.toLocaleString()} were imported.`;
        products = products.slice(0, limit);
        truncated = true;
      }

      return NextResponse.json({
        products,
        warnings: result.warnings,
        total: products.length,
        originalCount,
        truncated,
        ...(warning && { warning }),
        source: 'google-sheets',
      });
    }

    // Parse XLSX using the product Excel parser
    const arrayBuffer = await xlsxResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const result = parseProductExcel(buffer);

    const limit = IMPORT_LIMITS.products.googleSheets?.perSheet ?? 500;
    let products = result.products;
    const originalCount = result.originalCount;
    let truncated = result.truncated;
    let warning: string | undefined;

    if (products.length > limit) {
      warning = `Sheet contained ${originalCount.toLocaleString()} rows. Only the first ${limit.toLocaleString()} were imported.`;
      products = products.slice(0, limit);
      truncated = true;
    }

    return NextResponse.json({
      products,
      warnings: result.warnings,
      total: products.length,
      originalCount,
      truncated,
      ...(warning && { warning }),
      source: 'google-sheets',
    });
  } catch (err) {
    console.error('[product-google-sheets-import] error:', err);
    return toErrorResponse(err);
  }
}

// ── Inline CSV parser for fallback ──────────────────────────

interface ParsedProduct {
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
  confidence: number;
  warnings: string[];
}

const COLUMN_MAP: Record<string, string> = {
  name: 'name', product_name: 'name', 'product name': 'name', title: 'name', item: 'name',
  price: 'price', amount: 'price', 'unit price': 'price', unit_price: 'price', 'selling price': 'price',
  category: 'category', type: 'category', group: 'category',
  description: 'description', desc: 'description', details: 'description',
  short_pitch: 'short_pitch', pitch: 'short_pitch', tagline: 'short_pitch',
  cost: 'cost', 'cost price': 'cost', cost_price: 'cost', 'buying price': 'cost',
  sku: 'sku', 'product code': 'sku', product_code: 'sku', code: 'sku', barcode: 'sku',
  image_url: 'image_url', image: 'image_url', photo: 'image_url',
  status: 'status',
  unit_of_measure: 'unit_of_measure', unit: 'unit_of_measure', uom: 'unit_of_measure',
  tags: 'tags',
};

function parseCSVProducts(content: string): { products: ParsedProduct[]; warnings: string[] } {
  const lines = content.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return { products: [], warnings: ['No data rows found'] };

  const delimiter = lines[0].includes('\t') ? '\t' : ',';
  const headers = lines[0].split(delimiter).map((h) => h.trim().replace(/^"|"$/g, '').toLowerCase());
  const colMap: Record<string, number> = {};
  headers.forEach((h, i) => {
    const mapped = COLUMN_MAP[h];
    if (mapped && !(mapped in colMap)) colMap[mapped] = i;
  });

  if (!('name' in colMap)) return { products: [], warnings: ['No product name column found'] };

  const products: ParsedProduct[] = [];
  const warnings: string[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(delimiter).map((c) => c.trim().replace(/^"|"$/g, ''));
    const name = cols[colMap.name]?.trim();
    if (!name) continue;

    let price = 0;
    let confidence = 1.0;
    const itemWarnings: string[] = [];

    if ('price' in colMap && cols[colMap.price]) {
      const cleaned = cols[colMap.price].replace(/[₦N,]/gi, '').trim();
      const parsed = parseFloat(cleaned);
      if (!isNaN(parsed) && parsed >= 0) {
        price = parsed;
      } else {
        itemWarnings.push(`Could not parse price "${cols[colMap.price]}"`);
        confidence = 0.7;
      }
    } else {
      confidence = 0.8;
    }

    const product: ParsedProduct = {
      name,
      price,
      confidence,
      warnings: itemWarnings,
    };

    if ('category' in colMap && cols[colMap.category]) product.category = cols[colMap.category].trim();
    if ('description' in colMap && cols[colMap.description]) product.description = cols[colMap.description].trim();
    if ('short_pitch' in colMap && cols[colMap.short_pitch]) product.short_pitch = cols[colMap.short_pitch].trim();
    if ('sku' in colMap && cols[colMap.sku]) product.sku = cols[colMap.sku].trim();
    if ('image_url' in colMap && cols[colMap.image_url]) product.image_url = cols[colMap.image_url].trim();
    if ('unit_of_measure' in colMap && cols[colMap.unit_of_measure]) product.unit_of_measure = cols[colMap.unit_of_measure].trim();
    if ('status' in colMap && cols[colMap.status]) {
      const s = cols[colMap.status].toLowerCase().trim();
      if (['active', 'discontinued', 'seasonal'].includes(s)) product.status = s;
    }
    if ('cost' in colMap && cols[colMap.cost]) {
      const cleaned = cols[colMap.cost].replace(/[₦N,]/gi, '').trim();
      const parsed = parseFloat(cleaned);
      if (!isNaN(parsed)) product.cost = parsed;
    }
    if ('tags' in colMap && cols[colMap.tags]) {
      product.tags = cols[colMap.tags].split(/[;|]/).map((t) => t.trim()).filter(Boolean);
    }

    products.push(product);
  }

  return { products, warnings };
}
