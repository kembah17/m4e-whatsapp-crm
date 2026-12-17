// ============================================================
// Inventory Import Configuration
// Defines columns, endpoints, duplicate checking, and save
// logic for the unified import wizard.
// ============================================================

import { Warehouse } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { ImportConfig, BaseImportItem, ImportResult } from './import-types';
import type { ItemType } from '@/types';

// ── Inventory Item Data Shape ───────────────────────────────

export interface ImportInventoryItem extends BaseImportItem {
  product_identifier: string;
  location_name: string;
  quantity: number;
  reorder_point: number | null;
  unit_of_measure: string;
  notes: string;
}

// ── Configuration ───────────────────────────────────────────

export const inventoryImportConfig: ImportConfig<ImportInventoryItem> = {
  dataType: 'inventory',
  title: 'Import Inventory',
  description: 'Add stock levels from any source — CSV, Excel, photo, or paste',
  icon: Warehouse,
  sessionLimitInfo: 'Up to 500 items per session',

  // ── Columns ─────────────────────────────────────────────
  columns: [
    {
      key: 'product_identifier',
      label: 'Product',
      type: 'text',
      editable: true,
      visible: true,
      minWidth: 160,
      isPrimary: true,
      placeholder: 'Product name or SKU',
    },
    {
      key: 'location_name',
      label: 'Location',
      type: 'text',
      editable: true,
      visible: true,
      minWidth: 130,
      placeholder: 'Warehouse or store',
    },
    {
      key: 'quantity',
      label: 'Quantity',
      type: 'number',
      editable: true,
      visible: true,
      minWidth: 80,
      placeholder: '0',
    },
    {
      key: 'reorder_point',
      label: 'Reorder Pt',
      type: 'number',
      editable: true,
      visible: true,
      minWidth: 100,
      placeholder: '10',
    },
    {
      key: 'unit_of_measure',
      label: 'Unit',
      type: 'text',
      editable: true,
      visible: false,
      placeholder: 'pieces',
    },
    {
      key: 'notes',
      label: 'Notes',
      type: 'text',
      editable: true,
      visible: false,
      placeholder: 'Notes',
    },
  ],

  // ── Sources ─────────────────────────────────────────────
  sources: ['csv', 'excel', 'ocr', 'text', 'google-sheets'],

  // ── Endpoints ───────────────────────────────────────────
  endpoints: {
    csv: '/api/inventory/import/csv',
    excel: '/api/inventory/import/excel',
    ocr: '/api/inventory/import/ocr',
    text: '/api/inventory/import/text',
    save: '/api/inventory/import/save',
    undo: '/api/inventory/import/undo',
    template: '/api/inventory/import/csv',
    googleSheets: '/api/inventory/import/google-sheets',
  },

  /** Key in the API parse response that contains the items array */
  responseKey: 'items',

  // ── Features ────────────────────────────────────────────
  features: {
    tags: false,
    undo: true,
    updateExisting: true,
    itemTypeSelector: false,
    templateDownload: true,
    showLimits: true,
    previewMode: true,
  },

  // ── Duplicate Checking ──────────────────────────────────
  checkDuplicates: async (items: ImportInventoryItem[], accountId: string) => {
    const supabase = createClient();

    // Fetch existing inventory levels joined with products and locations
    const { data: existing } = await supabase
      .from('inventory_levels')
      .select(`
        id,
        product_id,
        location_id,
        products!inner ( id, name ),
        inventory_locations!inner ( id, name )
      `)
      .eq('account_id', accountId);

    // Build a lookup map: "product_name_lower::location_name_lower" → true
    const existingKeys = new Set<string>();
    (existing || []).forEach((lv: Record<string, unknown>) => {
      const product = lv.products as { name: string } | null;
      const location = lv.inventory_locations as { name: string } | null;
      if (product?.name && location?.name) {
        const key = `${product.name.toLowerCase()}::${location.name.toLowerCase()}`;
        existingKeys.add(key);
      }
    });

    return items.map((item) => {
      const productLower = item.product_identifier?.trim().toLowerCase();
      const locationLower = item.location_name?.trim().toLowerCase();

      if (productLower && locationLower) {
        const key = `${productLower}::${locationLower}`;
        if (existingKeys.has(key)) {
          return {
            isDuplicate: true,
            reason: 'Stock level already exists for this product at this location',
          };
        }
      }
      return { isDuplicate: false };
    });
  },

  // ── Save Payload ────────────────────────────────────────
  buildSavePayload: (
    newItems: ImportInventoryItem[],
    updateItems: ImportInventoryItem[],
    _options: { tagName?: string; itemType?: ItemType },
  ) => {
    const allItems = [...newItems, ...updateItems];
    return {
      items: allItems.map((item) => ({
        product_identifier: item.product_identifier,
        location_name: item.location_name,
        quantity: item.quantity,
        reorder_point: item.reorder_point,
        unit_of_measure: item.unit_of_measure,
        notes: item.notes,
      })),
      updateExisting: updateItems.length > 0,
    };
  },

  // ── Parse Save Response ─────────────────────────────────
  parseSaveResponse: (response: Record<string, unknown>): ImportResult => ({
    imported: (response.imported as number) || 0,
    updated: (response.updated as number) || 0,
    duplicates: 0,
    failed: (response.failed as number) || 0,
    errors: (response.errors as ImportResult['errors']) || undefined,
  }),

  // ── Row Identifier ──────────────────────────────────────
  getRowIdentifier: (item: ImportInventoryItem) =>
    item.product_identifier || 'Unknown item',

  // ── Validation ──────────────────────────────────────────
  validateItem: (item: ImportInventoryItem) => {
    if (!item.product_identifier?.trim()) {
      return 'Item must have a product identifier';
    }
    if (item.quantity == null || Number(item.quantity) < 0) {
      return 'Quantity must be 0 or greater';
    }
    return null;
  },
};
