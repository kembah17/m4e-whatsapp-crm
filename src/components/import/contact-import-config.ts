// ============================================================
// Contact Import Configuration
// Defines columns, endpoints, duplicate checking, and save
// logic for the unified import wizard.
// ============================================================

import { Users } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { ImportConfig, BaseImportItem, ImportResult } from './import-types';
import type { ItemType } from '@/types';

// ── Contact Data Shape ──────────────────────────────────────

export interface ImportContact extends BaseImportItem {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  tags?: string[];
  /** Set during duplicate check if this matches an existing contact */
  existingId?: string;
}

// ── Configuration ───────────────────────────────────────────

export const contactImportConfig: ImportConfig<ImportContact> = {
  dataType: 'contacts',
  title: 'Import Contacts',
  description: 'Add contacts from any source — CSV, Excel, photo, or paste',
  icon: Users,
  sessionLimitInfo: 'Up to 10,000 contacts per session',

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
      placeholder: 'Contact name',
    },
    {
      key: 'phone',
      label: 'Phone',
      type: 'phone',
      editable: true,
      visible: true,
      minWidth: 130,
      placeholder: '08012345678',
    },
    {
      key: 'email',
      label: 'Email',
      type: 'email',
      editable: true,
      visible: true,
      minWidth: 160,
      placeholder: 'email@example.com',
    },
    {
      key: 'address',
      label: 'Address',
      type: 'text',
      editable: true,
      visible: false, // hidden by default, shown in expanded view
      placeholder: 'Address',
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
  sources: ['csv', 'excel', 'ocr', 'text', 'vcf', 'google-sheets', 'phone-guide'],

  // ── Endpoints ───────────────────────────────────────────
  endpoints: {
    csv: '/api/contacts/import/csv',
    excel: '/api/contacts/import/excel',
    ocr: '/api/contacts/import/ocr',
    text: '/api/contacts/import/ocr', // text route uses OCR processor
    save: '/api/contacts/import/bulk',
    template: '/api/contacts/import/csv', // GET returns template
    vcf: '/api/contacts/import/vcf',
    googleSheets: '/api/contacts/import/google-sheets',
    undo: '/api/contacts/import/undo',
  },

  /** Key in the API parse response that contains the items array */
  responseKey: 'contacts',

  // ── Features ────────────────────────────────────────────
  features: {
    tags: true,
    undo: true,
    updateExisting: true,
    itemTypeSelector: false,
    templateDownload: true,
    showLimits: true,
    previewMode: true,
  },

  // ── Duplicate Checking ──────────────────────────────────
  checkDuplicates: async (items: ImportContact[], accountId: string) => {
    const supabase = createClient();
    // Collect all phone numbers for batch lookup
    const phones = items
      .map((c) => c.phone?.replace(/\D/g, ''))
      .filter(Boolean);

    if (phones.length === 0) {
      return items.map(() => ({ isDuplicate: false }));
    }

    // Normalize to last 10 digits for Nigerian numbers
    const normalize = (p: string) => {
      const digits = p.replace(/\D/g, '');
      return digits.length >= 10 ? digits.slice(-10) : digits;
    };

    // Fetch existing contacts' phones
    const { data: existing } = await supabase
      .from('contacts')
      .select('id, phone')
      .eq('account_id', accountId);

    const existingPhones = new Map<string, string>();
    (existing || []).forEach((c) => {
      if (c.phone) {
        const norm = normalize(c.phone);
        if (norm) existingPhones.set(norm, c.id);
      }
    });

    return items.map((item) => {
      const norm = normalize(item.phone || '');
      const existingId = norm ? existingPhones.get(norm) : undefined;
      if (existingId) {
        // Attach existingId to the item for update logic
        item.existingId = existingId;
        return { isDuplicate: true, reason: 'Phone number already exists' };
      }
      return { isDuplicate: false };
    });
  },

  // ── Save Payload ────────────────────────────────────────
  buildSavePayload: (
    newItems: ImportContact[],
    updateItems: ImportContact[],
    options: { tagName?: string; itemType?: ItemType },
  ) => ({
    contacts: newItems.map((c) => ({
      name: c.name,
      phone: c.phone,
      email: c.email,
      address: c.address,
      notes: c.notes,
    })),
    updateContacts: updateItems.length > 0
      ? updateItems.map((c) => ({
          name: c.name,
          phone: c.phone,
          email: c.email,
          address: c.address,
          notes: c.notes,
        }))
      : undefined,
    tagName: options.tagName || undefined,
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
  getRowIdentifier: (item: ImportContact) =>
    item.name || item.phone || 'Unknown contact',

  // ── Validation ──────────────────────────────────────────
  validateItem: (item: ImportContact) => {
    if (!item.name?.trim() && !item.phone?.trim()) {
      return 'Contact must have at least a name or phone number';
    }
    return null;
  },
};
