// ============================================================
// Product Import Configuration
// Defines columns, endpoints, duplicate checking, and save
// logic for the unified import wizard.
// ============================================================

import { Package } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { ImportConfig, BaseImportItem, ImportResult } from './import-types';
import type { ItemType } from '@/types';

// ── Product Data Shape ──────────────────────────────────────

export interface ImportProduct extends BaseImportItem {
  name: string;
  price: number;
  category: string;
  description: string;
  sku: string;
  cost: number;
  unit_of_measure: string;
  tags: string[];
  /** Set during duplicate check if this matches an existing product */
  existingId?: string;
}

// ── Configuration ───────────────────────────────────────────

export const productImportConfig: ImportConfig<ImportProduct> = {
  dataType: 'products',
  title: 'Import Products',
  description: 'Add products from any source — CSV, Excel, photo, or paste',
  icon: Package,
  sessionLimitInfo: 'Up to 500 products per session',

  // ── Columns ─────────────────────────────────────────────
  columns: [
    {
      key: 'name',
      label: 'Name',
      type: 'text',
      editable: true,
      visible: true,
      minWidth: 140,
      isPrimary: true,
      placeholder: 'Product name',
    },
    {
      key: 'price',
      label: 'Price',
      type: 'currency',
      editable: true,
      visible: true,
      minWidth: 100,
      placeholder: '0.00',
    },
    {
      key: 'category',
      label: 'Category',
      type: 'text',
      editable: true,
      visible: true,
      minWidth: 120,
      placeholder: 'Category',
    },
    {
      key: 'sku',
      label: 'SKU',
      type: 'text',
      editable: true,
      visible: true,
      minWidth: 100,
      placeholder: 'SKU-001',
    },
    {
      key: 'description',
      label: 'Description',
      type: 'text',
      editable: true,
      visible: false,
      placeholder: 'Product description',
    },
    {
      key: 'cost',
      label: 'Cost',
      type: 'currency',
      editable: true,
      visible: false,
      placeholder: '0.00',
    },
  ],

  // ── Sources ─────────────────────────────────────────────
  sources: ['csv', 'excel', 'ocr', 'text', 'google-sheets'],

  // ── Endpoints ───────────────────────────────────────────
  endpoints: {
    csv: '/api/products/import/csv',
    excel: '/api/products/import/excel',
    ocr: '/api/products/import/ocr',
    text: '/api/products/import/text',
    save: '/api/products/import/save',
    undo: '/api/products/import/undo',
    template: '/api/products/import/csv',
    googleSheets: '/api/products/import/google-sheets',
  },

  /** Key in the API parse response that contains the items array */
  responseKey: 'products',

  // ── Features ────────────────────────────────────────────
  features: {
    tags: false,
    undo: true,
    updateExisting: true,
    itemTypeSelector: true,
    templateDownload: true,
    showLimits: true,
    previewMode: true,
  },

  // ── Duplicate Checking ──────────────────────────────────
  checkDuplicates: async (items: ImportProduct[], accountId: string) => {
    const supabase = createClient();

    // Fetch existing products for this account
    const { data: existing } = await supabase
      .from('products')
      .select('id, name')
      .eq('account_id', accountId);

    const existingByNameLower = new Map<string, string>();
    (existing || []).forEach((p) => {
      if (p.name) existingByNameLower.set(p.name.toLowerCase(), p.id);
    });

    return items.map((item) => {
      const nameLower = item.name?.trim().toLowerCase();
      const existingId = nameLower ? existingByNameLower.get(nameLower) : undefined;
      if (existingId) {
        item.existingId = existingId;
        return { isDuplicate: true, reason: 'Product name already exists' };
      }
      return { isDuplicate: false };
    });
  },

  // ── Save Payload ────────────────────────────────────────
  buildSavePayload: (
    newItems: ImportProduct[],
    updateItems: ImportProduct[],
    options: { tagName?: string; itemType?: ItemType },
  ) => ({
    products: [...newItems, ...(updateItems || [])].map((p) => ({
      name: p.name,
      price: p.price,
      category: p.category,
      description: p.description,
      sku: p.sku,
      cost: p.cost,
      unit_of_measure: p.unit_of_measure,
      tags: p.tags,
    })),
    updateExisting: updateItems.length > 0,
  }),

  // ── Parse Save Response ─────────────────────────────────
  parseSaveResponse: (response: Record<string, unknown>): ImportResult => ({
    imported: (response.imported as number) || 0,
    updated: (response.updated as number) || 0,
    duplicates: (response.duplicates as number) || 0,
    failed: (response.failed as number) || 0,
    errors: (response.errors as ImportResult['errors']) || undefined,
  }),

  // ── Row Identifier ──────────────────────────────────────
  getRowIdentifier: (item: ImportProduct) =>
    item.name || item.sku || 'Unknown product',

  // ── Validation ──────────────────────────────────────────
  validateItem: (item: ImportProduct) => {
    if (!item.name?.trim()) {
      return 'Product must have a name';
    }
    if (!item.price || Number(item.price) <= 0) {
      return 'Product must have a price greater than 0';
    }
    return null;
  },
};
