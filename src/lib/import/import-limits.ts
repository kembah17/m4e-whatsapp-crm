// ============================================================
// Import Limits — Single Source of Truth
//
// All import limits for every import route (WhatsApp, Web, Email).
// Import this file wherever limits need to be checked or displayed.
// ============================================================

export const IMPORT_LIMITS = {
  // WhatsApp import limits (contacts)
  whatsapp: {
    contactCards: { perMessage: 20, description: '20 contact cards per message (WhatsApp API limit)' },
    vcfFile: { perFile: 5_000, description: 'Up to 5,000 contacts per .vcf file' },
    excelFile: { perFile: 10_000, description: 'Up to 10,000 contacts per Excel file' },
    csvFile: { perFile: 10_000, description: 'Up to 10,000 contacts per CSV file' },
    photoOcr: { perImage: 50, description: 'Up to 50 contacts per photo (AI reads handwriting)' },
    textMessage: { perMessage: 100, description: 'Up to 100 contacts per text message' },
  },
  // WhatsApp import limits (products)
  whatsappProducts: {
    photoOcr: { perImage: 50, description: 'Up to 50 products per photo' },
    textMessage: { perMessage: 200, description: 'Up to 200 products per text message' },
    excelFile: { perFile: 500, description: 'Up to 500 products per Excel file' },
    csvFile: { perFile: 500, description: 'Up to 500 products per CSV file' },
  },
  // WhatsApp import limits (inventory)
  whatsappInventory: {
    photoOcr: { perImage: 100, description: 'Up to 100 stock entries per photo' },
    textMessage: { perMessage: 500, description: 'Up to 500 stock entries per text message' },
    excelFile: { perFile: 2_000, description: 'Up to 2,000 stock entries per Excel file' },
    csvFile: { perFile: 2_000, description: 'Up to 2,000 stock entries per CSV file' },
  },
  // Web UI import limits
  web: {
    csv: { perFile: 10_000, description: 'Up to 10,000 contacts per CSV file' },
    excel: { perFile: 10_000, description: 'Up to 10,000 contacts per Excel file' },
    vcf: { perFile: 5_000, description: 'Up to 5,000 contacts per .vcf file' },
    googleSheets: { perSheet: 10_000, description: 'Up to 10,000 rows per Google Sheet' },
    photoOcr: { perImage: 50, description: 'Up to 50 contacts per photo' },
    textPaste: { perPaste: 200, description: 'Up to 200 contacts per text paste' },
  },
  // Email import limits
  email: {
    perAttachment: 10_000,
    description: 'Up to 10,000 contacts per email attachment',
  },
  // Session limits
  session: {
    maxContactsPerSession: 10_000,
    maxProductsPerSession: 500,
    maxInventoryPerSession: 2_000,
    maxSessionsPerDay: 10,
    sessionTimeoutMinutes: 30,
    description: 'Up to 10,000 contacts / 500 products / 2,000 stock entries per session',
  },
  // Product import limits (web)
  products: {
    csv: { perFile: 500, description: 'Up to 500 products per CSV file' },
    excel: { perFile: 500, description: 'Up to 500 products per Excel file' },
    googleSheets: { perSheet: 500, description: 'Up to 500 products per Google Sheet' },
    photoOcr: { perImage: 50, description: 'Up to 50 products per photo' },
    textPaste: { perPaste: 200, description: 'Up to 200 products per text paste' },
  },
  // Inventory import limits (web)
  inventory: {
    csv: { perFile: 2_000, description: 'Up to 2,000 stock entries per CSV file' },
    excel: { perFile: 2_000, description: 'Up to 2,000 stock entries per Excel file' },
    googleSheets: { perSheet: 2_000, description: 'Up to 2,000 stock entries per Google Sheet' },
    photoOcr: { perImage: 100, description: 'Up to 100 stock entries per photo' },
    textPaste: { perPaste: 500, description: 'Up to 500 stock entries per text paste' },
  },
} as const;

// Helper to format limit for display
export function formatLimit(limit: number): string {
  return limit >= 1000 ? `${(limit / 1000).toFixed(0)}K` : `${limit}`;
}

// Summary table for UI display
export const IMPORT_LIMITS_SUMMARY = [
  // Contact imports
  { method: 'WhatsApp — Contact Cards', limit: '20 per message', notes: 'Send multiple messages for more. No daily cap.' },
  { method: 'WhatsApp — VCF File', limit: '5,000 per file', notes: 'Export contacts from your phone as .vcf' },
  { method: 'WhatsApp — Excel/CSV File', limit: '10,000 per file', notes: 'Send spreadsheet directly on WhatsApp' },
  { method: 'WhatsApp — Photo of List', limit: '50 per photo', notes: 'AI reads handwriting. Take clear, well-lit photos.' },
  { method: 'WhatsApp — Text Message', limit: '100 per message', notes: 'Type or paste names and numbers' },
  { method: 'Web — CSV Upload', limit: '10,000 per file', notes: 'Standard CSV with name and phone columns' },
  { method: 'Web — Excel Upload', limit: '10,000 per file', notes: '.xlsx or .xls files' },
  { method: 'Web — vCard Upload', limit: '5,000 per file', notes: '.vcf files from phone or Google Contacts' },
  { method: 'Web — Google Sheets', limit: '10,000 rows', notes: 'Paste your Google Sheets URL' },
  { method: 'Web — Photo (OCR)', limit: '50 per photo', notes: 'Upload photo of handwritten or printed list' },
  { method: 'Web — Text Paste', limit: '200 per paste', notes: 'Copy-paste from any source' },
  { method: 'Email Attachment', limit: '10,000 per file', notes: 'Send CSV, Excel, or VCF to your import email' },
  // Product imports
  { method: 'Products — WhatsApp Photo', limit: '50 per photo', notes: 'AI reads menus, price lists, catalogs' },
  { method: 'Products — WhatsApp Text', limit: '200 per message', notes: 'Type or paste product names & prices' },
  { method: 'Products — WhatsApp Excel/CSV', limit: '500 per file', notes: 'Send spreadsheet directly on WhatsApp' },
  { method: 'Products — CSV Upload', limit: '500 per file', notes: 'Standard CSV with product name and price columns' },
  { method: 'Products — Excel Upload', limit: '500 per file', notes: '.xlsx or .xls files with product data' },
  { method: 'Products — Photo (OCR)', limit: '50 per photo', notes: 'AI reads menus, price lists, catalogs, receipts' },
  { method: 'Products — Text Paste', limit: '200 per paste', notes: 'Paste product lists from WhatsApp, notes, etc.' },
  { method: 'Products — Google Sheets', limit: '500 rows', notes: 'Paste your Google Sheets URL (sheet must be shared publicly)' },
  // Inventory imports
  { method: 'Inventory — WhatsApp Photo', limit: '100 per photo', notes: 'AI reads stock sheets, tally books' },
  { method: 'Inventory — WhatsApp Text', limit: '500 per message', notes: 'Type or paste stock levels' },
  { method: 'Inventory — WhatsApp Excel/CSV', limit: '2,000 per file', notes: 'Send spreadsheet directly on WhatsApp' },
  { method: 'Inventory — CSV Upload', limit: '2,000 per file', notes: 'CSV with product, location, and quantity columns' },
  { method: 'Inventory — Excel Upload', limit: '2,000 per file', notes: '.xlsx or .xls files with stock data' },
  { method: 'Inventory — Photo (OCR)', limit: '100 per photo', notes: 'AI reads stock sheets, tally books, warehouse records' },
  { method: 'Inventory — Text Paste', limit: '500 per paste', notes: 'Paste stock levels from WhatsApp, notes, etc.' },
  { method: 'Inventory — Google Sheets', limit: '2,000 rows', notes: 'Paste your Google Sheets URL (sheet must be shared publicly)' },
] as const;
