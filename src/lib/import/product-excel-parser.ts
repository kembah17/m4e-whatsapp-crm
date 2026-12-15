// ============================================================
// Product Excel Parser
//
// Parses .xlsx and .xls files using the xlsx package.
// Auto-detects header row and maps columns to product fields
// using fuzzy header matching. Handles Nigerian price formats.
// ============================================================

import * as XLSX from 'xlsx';
import type { ParsedProduct } from '@/lib/import/product-ocr-processor';
import { parseNigerianPrice } from '@/lib/import/product-ocr-processor';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';

// ── Header Matching ─────────────────────────────────────────

type ProductField =
  | 'name'
  | 'price'
  | 'category'
  | 'description'
  | 'sku'
  | 'cost'
  | 'image_url'
  | 'status'
  | 'unit_of_measure'
  | 'tags'
  | 'short_pitch'
  | 'track_inventory'
  | 'reorder_point';

const HEADER_PATTERNS: Record<ProductField, RegExp> = {
  name: /^(name|product[_\s-]?name|product\s*name|title|item|goods|product)$/i,
  price: /^(price|amount|unit[_\s-]?price|selling[_\s-]?price|retail[_\s-]?price)$/i,
  category: /^(category|type|group|department|section)$/i,
  description: /^(description|desc|details?|info)$/i,
  sku: /^(sku|product[_\s-]?code|code|barcode|item[_\s-]?code)$/i,
  cost: /^(cost|cost[_\s-]?price|buying[_\s-]?price|purchase[_\s-]?price)$/i,
  image_url: /^(image[_\s-]?url|image|photo|picture|photo[_\s-]?url)$/i,
  status: /^(status|state|availability)$/i,
  unit_of_measure: /^(unit|unit[_\s-]?of[_\s-]?measure|uom|measurement)$/i,
  tags: /^(tags?|labels?|keywords?)$/i,
  short_pitch: /^(short[_\s-]?pitch|pitch|tagline|slogan)$/i,
  track_inventory: /^(track[_\s-]?inventory|inventory|stock[_\s-]?tracking)$/i,
  reorder_point: /^(reorder[_\s-]?point|reorder|min[_\s-]?stock|minimum)$/i,
};

function matchHeader(header: string): ProductField | null {
  const h = header.trim();
  for (const [field, pattern] of Object.entries(HEADER_PATTERNS)) {
    if (pattern.test(h)) return field as ProductField;
  }
  return null;
}

// ── Enhanced Nigerian Price Parsing ─────────────────────────
// Extends the base parseNigerianPrice to handle 'k' suffix,
// 'naira' text, and other informal formats.

function parsePrice(raw: string): { price: number; valid: boolean } {
  if (!raw || !raw.trim()) return { price: 0, valid: false };

  let cleaned = raw.trim();

  // Handle 'k' suffix for thousands (e.g., '2.5k', '2.5K', 'N2.5k')
  const kMatch = cleaned.match(/^[₦N]?\s*([\d,.]+)\s*[kK]$/i);
  if (kMatch) {
    const num = parseFloat(kMatch[1].replace(/,/g, ''));
    if (!isNaN(num)) return { price: num * 1000, valid: true };
  }

  // Handle 'naira' suffix (e.g., '2500naira', '2500 naira')
  cleaned = cleaned.replace(/\s*naira\s*/gi, '');

  // Delegate to the standard parser
  return parseNigerianPrice(cleaned);
}

// ── Main Parser ─────────────────────────────────────────────

export interface ProductExcelResult {
  products: ParsedProduct[];
  warnings: string[];
  truncated: boolean;
  originalCount: number;
}

export function parseProductExcel(buffer: Buffer): ProductExcelResult {
  const warnings: string[] = [];
  const products: ParsedProduct[] = [];

  let workbook: XLSX.WorkBook;
  try {
    workbook = XLSX.read(buffer, { type: 'buffer' });
  } catch (err) {
    return {
      products: [],
      warnings: [
        `Failed to parse Excel file: ${err instanceof Error ? err.message : String(err)}`,
      ],
      truncated: false,
      originalCount: 0,
    };
  }

  if (workbook.SheetNames.length === 0) {
    return { products: [], warnings: ['Excel file has no sheets'], truncated: false, originalCount: 0 };
  }

  // Process first sheet (or up to 3 sheets)
  const sheetsToProcess =
    workbook.SheetNames.length > 3 ? [workbook.SheetNames[0]] : workbook.SheetNames;

  for (const sheetName of sheetsToProcess) {
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) continue;

    const rows: string[][] = XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      defval: '',
      raw: false,
    });

    if (rows.length < 2) {
      warnings.push(`Sheet "${sheetName}" has fewer than 2 rows — skipping`);
      continue;
    }

    // Auto-detect header row (scan first 5 rows)
    let headerRowIdx = -1;
    let columnMap: Partial<Record<ProductField, number>> = {};

    for (let i = 0; i < Math.min(5, rows.length); i++) {
      const row = rows[i];
      const map: Partial<Record<ProductField, number>> = {};
      let matchCount = 0;

      for (let j = 0; j < row.length; j++) {
        const cellValue = String(row[j] || '').trim();
        if (!cellValue) continue;
        const field = matchHeader(cellValue);
        if (field && map[field] === undefined) {
          map[field] = j;
          matchCount++;
        }
      }

      // Accept if we matched at least 1 field (name or price)
      if (matchCount >= 1 && (map.name !== undefined || map.price !== undefined)) {
        headerRowIdx = i;
        columnMap = map;
        break;
      }
    }

    if (headerRowIdx < 0) {
      warnings.push(
        `Sheet "${sheetName}": could not detect column headers. Attempting positional mapping.`
      );
      headerRowIdx = 0;
      const firstRow = rows[0];
      if (firstRow.length >= 1) {
        columnMap = { name: 0 };
        if (firstRow.length >= 2) columnMap.price = 1;
        if (firstRow.length >= 3) columnMap.category = 2;
        if (firstRow.length >= 4) columnMap.description = 3;
      }
    }

    const dataStart = headerRowIdx + 1;

    // If price column not found but cost column exists, use cost as price
    if (columnMap.price === undefined && columnMap.cost !== undefined) {
      columnMap.price = columnMap.cost;
      warnings.push('No "price" column found — using "cost" column as price');
    }

    for (let i = dataStart; i < rows.length; i++) {
      const row = rows[i];
      if (!row || row.every((c) => !String(c).trim())) continue;

      const product: ParsedProduct = {
        name: columnMap.name !== undefined ? String(row[columnMap.name] || '').trim() : '',
        price: 0,
        confidence: 0.7,
        warnings: [],
      };

      // Price handling
      const rawPrice =
        columnMap.price !== undefined ? String(row[columnMap.price] || '').trim() : '';
      if (rawPrice) {
        const { price, valid } = parsePrice(rawPrice);
        product.price = price;
        if (!valid) {
          product.warnings.push(`Price "${rawPrice}" could not be parsed`);
          product.confidence = Math.max(0.3, product.confidence - 0.1);
        } else {
          product.confidence = Math.min(1, product.confidence + 0.1);
        }
      } else {
        product.warnings.push('No price found — defaulting to 0');
        product.confidence = Math.max(0.3, product.confidence - 0.1);
      }

      // Optional string fields
      if (columnMap.category !== undefined) {
        const v = String(row[columnMap.category] || '').trim();
        if (v) product.category = v;
      }
      if (columnMap.description !== undefined) {
        const v = String(row[columnMap.description] || '').trim();
        if (v) product.description = v;
      }
      if (columnMap.sku !== undefined) {
        const v = String(row[columnMap.sku] || '').trim();
        if (v) product.sku = v;
      }
      if (columnMap.image_url !== undefined) {
        const v = String(row[columnMap.image_url] || '').trim();
        if (v) product.image_url = v;
      }
      if (columnMap.unit_of_measure !== undefined) {
        const v = String(row[columnMap.unit_of_measure] || '').trim();
        if (v) product.unit_of_measure = v;
      }
      if (columnMap.short_pitch !== undefined) {
        const v = String(row[columnMap.short_pitch] || '').trim();
        if (v) {
          // short_pitch is not on ParsedProduct, store in description if empty
          if (!product.description) product.description = v;
        }
      }

      // Cost
      if (columnMap.cost !== undefined && columnMap.cost !== columnMap.price) {
        const rawCost = String(row[columnMap.cost] || '').trim();
        if (rawCost) {
          const { price: costVal, valid } = parsePrice(rawCost);
          if (valid) product.cost = costVal;
        }
      }

      // Tags
      if (columnMap.tags !== undefined) {
        const rawTags = String(row[columnMap.tags] || '').trim();
        if (rawTags) {
          product.tags = rawTags
            .split(/[,;|]/)
            .map((t) => t.trim())
            .filter(Boolean);
        }
      }

      // Confidence boosts
      if (product.name) product.confidence = Math.min(1, product.confidence + 0.05);
      if (product.category) product.confidence = Math.min(1, product.confidence + 0.05);
      if (product.sku) product.confidence = Math.min(1, product.confidence + 0.05);

      // Must have a name
      if (!product.name) {
        product.warnings.push('No product name — skipping');
        product.confidence = 0.1;
      }

      products.push(product);
    }

    if (sheetsToProcess.length > 1 && products.length > 0) {
      warnings.push(`Processed sheet "${sheetName}": ${products.length} products found`);
    }
  }

  if (products.length === 0) {
    warnings.push('No products could be extracted from the Excel file');
  }

  // Enforce limit
  const limit = IMPORT_LIMITS.products.excel.perFile;
  let truncated = false;
  const originalCount = products.length;

  if (products.length > limit) {
    warnings.push(
      `Limit reached: only the first ${limit.toLocaleString()} products were imported. ` +
        `Your file contained ${originalCount.toLocaleString()} products. ` +
        `Split your file to import the remaining ${(originalCount - limit).toLocaleString()} products.`
    );
    products.splice(limit);
    truncated = true;
  }

  return { products, warnings, truncated, originalCount };
}
