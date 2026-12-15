// ============================================================
// Inventory Excel Parser
//
// Parses .xlsx and .xls files for inventory/stock data using
// the xlsx package. Auto-detects header row and maps columns
// to inventory fields using fuzzy header matching.
// ============================================================

import * as XLSX from 'xlsx';
import type { ParsedInventoryItem } from '@/lib/import/inventory-ocr-processor';
import { parseQuantity } from '@/lib/import/inventory-ocr-processor';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';

// ── Header Matching ─────────────────────────────────────────

type InventoryField = 'product' | 'location' | 'quantity' | 'reorder_point' | 'unit' | 'notes';

const HEADER_PATTERNS: Record<InventoryField, RegExp> = {
  product: /^(product|item|name|product[_\s-]?name|sku|goods|stock[_\s-]?item|description)$/i,
  location: /^(location|warehouse|store|branch|outlet|shop|depot|site)$/i,
  quantity: /^(quantity|qty|stock|count|available|on[_\s-]?hand|in[_\s-]?stock|balance|total)$/i,
  reorder_point: /^(reorder[_\s-]?point|reorder|min|minimum|min[_\s-]?stock|min[_\s-]?qty|low[_\s-]?stock|threshold)$/i,
  unit: /^(unit|unit[_\s-]?of[_\s-]?measure|uom|measurement)$/i,
  notes: /^(notes?|comment|remarks?|details?|info)$/i,
};

function matchHeader(header: string): InventoryField | null {
  const h = header.trim();
  for (const [field, pattern] of Object.entries(HEADER_PATTERNS)) {
    if (pattern.test(h)) return field as InventoryField;
  }
  return null;
}

// ── Main Parser ─────────────────────────────────────────────

export interface InventoryExcelResult {
  items: ParsedInventoryItem[];
  warnings: string[];
  truncated: boolean;
  originalCount: number;
}

export function parseInventoryExcel(buffer: Buffer): InventoryExcelResult {
  const warnings: string[] = [];
  const items: ParsedInventoryItem[] = [];

  let workbook: XLSX.WorkBook;
  try {
    workbook = XLSX.read(buffer, { type: 'buffer' });
  } catch (err) {
    return {
      items: [],
      warnings: [
        `Failed to parse Excel file: ${err instanceof Error ? err.message : String(err)}`,
      ],
      truncated: false,
      originalCount: 0,
    };
  }

  if (workbook.SheetNames.length === 0) {
    return { items: [], warnings: ['Excel file has no sheets'], truncated: false, originalCount: 0 };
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
    let columnMap: Partial<Record<InventoryField, number>> = {};

    for (let i = 0; i < Math.min(5, rows.length); i++) {
      const row = rows[i];
      const map: Partial<Record<InventoryField, number>> = {};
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

      // Accept if we matched at least 1 field (product or quantity)
      if (matchCount >= 1 && (map.product !== undefined || map.quantity !== undefined)) {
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
        columnMap = { product: 0 };
        if (firstRow.length >= 2) columnMap.quantity = 1;
        if (firstRow.length >= 3) columnMap.location = 2;
        if (firstRow.length >= 4) columnMap.reorder_point = 3;
      }
    }

    const dataStart = headerRowIdx + 1;

    for (let i = dataStart; i < rows.length; i++) {
      const row = rows[i];
      if (!row || row.every((c) => !String(c).trim())) continue;

      const item: ParsedInventoryItem = {
        product_identifier:
          columnMap.product !== undefined ? String(row[columnMap.product] || '').trim() : '',
        location_name:
          columnMap.location !== undefined ? String(row[columnMap.location] || '').trim() : '',
        quantity: 0,
        reorder_point: null,
        confidence: 0.7,
        warnings: [],
      };

      // Quantity handling
      const rawQty =
        columnMap.quantity !== undefined ? String(row[columnMap.quantity] || '').trim() : '';
      if (rawQty) {
        const { quantity, valid } = parseQuantity(rawQty);
        item.quantity = quantity;
        if (!valid) {
          item.warnings.push(`Quantity "${rawQty}" could not be parsed`);
          item.confidence = Math.max(0.3, item.confidence - 0.15);
        } else {
          item.confidence = Math.min(1, item.confidence + 0.1);
        }
      } else {
        item.warnings.push('No quantity found — defaulting to 0');
        item.confidence = Math.max(0.3, item.confidence - 0.1);
      }

      // Reorder point
      if (columnMap.reorder_point !== undefined) {
        const rawRp = String(row[columnMap.reorder_point] || '').trim();
        if (rawRp) {
          const { quantity: rp, valid } = parseQuantity(rawRp);
          if (valid) item.reorder_point = rp;
        }
      }

      // Unit of measure
      if (columnMap.unit !== undefined) {
        const v = String(row[columnMap.unit] || '').trim();
        if (v) item.unit_of_measure = v;
      }

      // Notes
      if (columnMap.notes !== undefined) {
        const v = String(row[columnMap.notes] || '').trim();
        if (v) item.notes = v;
      }

      // Confidence boosts
      if (item.product_identifier) item.confidence = Math.min(1, item.confidence + 0.05);
      if (item.location_name) item.confidence = Math.min(1, item.confidence + 0.05);

      // Must have a product identifier
      if (!item.product_identifier) {
        item.warnings.push('No product name/SKU — skipping');
        item.confidence = 0.1;
      }

      items.push(item);
    }

    if (sheetsToProcess.length > 1 && items.length > 0) {
      warnings.push(`Processed sheet "${sheetName}": ${items.length} stock entries found`);
    }
  }

  if (items.length === 0) {
    warnings.push('No inventory entries could be extracted from the Excel file');
  }

  // Enforce limit
  const limit = IMPORT_LIMITS.inventory.excel.perFile;
  let truncated = false;
  const originalCount = items.length;

  if (items.length > limit) {
    warnings.push(
      `Limit reached: only the first ${limit.toLocaleString()} stock entries were imported. ` +
        `Your file contained ${originalCount.toLocaleString()} entries. ` +
        `Split your file to import the remaining ${(originalCount - limit).toLocaleString()} entries.`
    );
    items.splice(limit);
    truncated = true;
  }

  return { items, warnings, truncated, originalCount };
}
