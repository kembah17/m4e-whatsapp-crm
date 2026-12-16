// ============================================================
// Unified Import Wizard — Types & Configuration
//
// Configuration-driven import system that provides the same
// high-quality UX (confidence dots, inline editing, duplicate
// detection, undo) for contacts, products, and inventory.
// ============================================================

import type { LucideIcon } from 'lucide-react';
import type { ItemType } from '@/types';

// ── Base Types ──────────────────────────────────────────────

/** Every imported row has these common fields */
export interface BaseImportItem {
  confidence: number; // 0–1
  warnings: string[];
}

/** Review-state wrapper added by the wizard */
export interface ReviewItem<T extends BaseImportItem> {
  data: T;
  selected: boolean;
  isDuplicate: boolean;
  editing: boolean;
  /** Original index in the parsed array (stable key) */
  originalIndex: number;
}


// ── File Processing Status (Batch Processing) ──────────────

export type FileProcessingState = 'pending' | 'processing' | 'success' | 'failed' | 'retrying'

export interface FileProcessingStatus {
  fileName: string
  state: FileProcessingState
  itemsExtracted: number
  error?: string
  retryCount: number
}

// ── Column Definition ───────────────────────────────────────

export type ColumnType = 'text' | 'number' | 'currency' | 'phone' | 'email' | 'select' | 'tags';

export interface ColumnDef<T extends BaseImportItem> {
  /** Key in the data object */
  key: keyof T & string;
  /** Display label */
  label: string;
  /** Column type for rendering and editing */
  type: ColumnType;
  /** Whether this column is editable inline */
  editable: boolean;
  /** Whether to show this column in the review table */
  visible: boolean;
  /** Minimum width in pixels */
  minWidth?: number;
  /** Maximum width for truncation */
  maxWidth?: number;
  /** For 'select' type: options */
  options?: { value: string; label: string }[];
  /** Format function for display */
  format?: (value: unknown, row: T) => string;
  /** Placeholder text for editing */
  placeholder?: string;
  /** Used to identify the "primary" column (shown in duplicate badge) */
  isPrimary?: boolean;
}

// ── Import Source ───────────────────────────────────────────

export type ImportSourceId =
  | 'csv'
  | 'excel'
  | 'ocr'
  | 'text'
  | 'vcf'
  | 'google-sheets'
  | 'phone-guide';

export interface ImportSourceDef {
  id: ImportSourceId;
  label: string;
  description: string;
  icon: LucideIcon;
  /** File accept string for file inputs */
  accept?: string;
  /** Whether this source uses a file upload */
  isFileUpload: boolean;
  /** Whether this source uses a text area */
  isTextInput: boolean;
  /** Whether this source uses a URL input */
  isUrlInput: boolean;
  /** Whether this source is informational only (like phone-guide) */
  isGuide: boolean;
  /** Whether the file should be sent as FormData (not JSON) */
  useFormData?: boolean;
  /** Whether to read file as base64 (for OCR) */
  readAsBase64?: boolean;
  /** Limit description to show */
  limitDescription: string;
  /** Processing message shown during step 2 */
  processingMessage: string;
  /** Placeholder for text input */
  textPlaceholder?: string;
  /** Placeholder for URL input */
  urlPlaceholder?: string;
  /** Whether this source supports camera capture */
  captureCamera?: boolean;
}

// ── API Endpoints ───────────────────────────────────────────

export interface ImportEndpoints {
  csv: string;
  excel: string;
  ocr: string;
  text: string;
  save: string;
  /** Template download URL (GET request) */
  template?: string;
  /** Contact-specific endpoints */
  vcf?: string;
  googleSheets?: string;
  undo?: string;
}

// ── Import Result ───────────────────────────────────────────

export interface ImportRowError {
  row: number;
  identifier: string;
  reason: string;
}

export interface ImportResult {
  imported: number;
  updated: number;
  duplicates: number;
  failed: number;
  errors?: ImportRowError[];
}

// ── Feature Flags ───────────────────────────────────────────

export interface ImportFeatures {
  /** Show tag input for grouping imported items */
  tags: boolean;
  /** Enable undo after import */
  undo: boolean;
  /** Show "update existing" toggle for duplicates */
  updateExisting: boolean;
  /** Show item type selector (products only) */
  itemTypeSelector: boolean;
  /** Show template download button */
  templateDownload: boolean;
  /** Show import limits summary */
  showLimits: boolean;
  /** Show preview mode before final import */
  previewMode: boolean;
}

// ── Wizard Step ─────────────────────────────────────────────

export type WizardStep = 1 | 2 | 3 | 4;

export const STEP_LABELS = ['Choose Source', 'Processing', 'Review & Edit', 'Import'] as const;

// ── Main Configuration ──────────────────────────────────────

export interface ImportConfig<T extends BaseImportItem> {
  /** Data type identifier */
  dataType: 'contacts' | 'products' | 'inventory';
  /** Title shown in the wizard header */
  title: string;
  /** Description shown below the title */
  description: string;
  /** Icon component for the header */
  icon: LucideIcon;
  /** Session limit info text */
  sessionLimitInfo: string;
  /** Column definitions for the review table */
  columns: ColumnDef<T>[];
  /** Available import sources for this data type */
  sources: ImportSourceId[];
  /** API endpoints */
  endpoints: ImportEndpoints;
  /** Key in the API response that contains the parsed items array */
  responseKey: string;
  /** Feature flags */
  features: ImportFeatures;
  /** Check for duplicates against existing data */
  checkDuplicates: (items: T[], accountId: string) => Promise<{ isDuplicate: boolean; reason?: string }[]>;
  /** Transform items for the save API call */
  buildSavePayload: (
    newItems: T[],
    updateItems: T[],
    options: { tagName?: string; itemType?: ItemType },
  ) => Record<string, unknown>;
  /** Parse the save API response into ImportResult */
  parseSaveResponse: (response: Record<string, unknown>) => ImportResult;
  /** Get the identifier string for a row (used in error messages) */
  getRowIdentifier: (item: T) => string;
  /** Validate a single item (return error message or null) */
  validateItem?: (item: T) => string | null;
}

// ── Wizard Props ────────────────────────────────────────────

export interface UnifiedImportWizardProps<T extends BaseImportItem> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImported: () => void;
  config: ImportConfig<T>;
}
