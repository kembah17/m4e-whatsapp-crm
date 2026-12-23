'use client';

import { useCallback, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Camera,
  FileSpreadsheet,
  FileText,
  Globe,
  Loader2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Upload,
  Trash2,
  Pencil,
  Sparkles,
  UserPlus,
  Smartphone,
} from 'lucide-react';
import type { ExtractedContact } from '@/lib/import/ocr-processor';
import type { Tag } from '@/types';
import { IMPORT_LIMITS_SUMMARY } from '@/lib/import/import-limits';

// ── Types ───────────────────────────────────────────────────

type ImportSource = 'csv' | 'ocr' | 'text' | 'vcf' | 'excel' | 'google' | 'phone-guide';
type WizardStep = 1 | 2 | 3 | 4;

interface ReviewContact extends ExtractedContact {
  selected: boolean;
  isDuplicate: boolean;
  editing: boolean;
}

interface ImportRowError {
  row: number;
  identifier: string;
  reason: string;
}

interface ImportResult {
  imported: number;
  updated: number;
  duplicates: number;
  failed: number;
  errors?: ImportRowError[];
}

interface ImportWizardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImported: () => void;
}

// ── Confidence Dot ──────────────────────────────────────────

function ConfidenceDot({ value }: { value: number }) {
  const color =
    value >= 0.8
      ? 'bg-emerald-500'
      : value >= 0.5
        ? 'bg-amber-500'
        : 'bg-red-500';
  const label =
    value >= 0.8 ? 'High' : value >= 0.5 ? 'Medium' : 'Low';
  return (
    <span className="inline-flex items-center gap-1.5" title={`Confidence: ${Math.round(value * 100)}%`}>
      <span className={`inline-block h-2 w-2 rounded-full ${color}`} />
      <span className="text-xs text-muted-foreground">{label}</span>
    </span>
  );
}

// ── Source Cards ────────────────────────────────────────────

const SOURCES: {
  id: ImportSource;
  label: string;
  description: string;
  icon: typeof FileSpreadsheet;
  disabled?: boolean;
}[] = [
  {
    id: 'csv',
    label: 'CSV / Excel',
    description: 'Upload a CSV or Excel file with contacts',
    icon: FileSpreadsheet,
  },
  {
    id: 'ocr',
    label: 'Photo / Camera',
    description: 'Snap a photo of a business card, list, or spreadsheet',
    icon: Camera,
  },
  {
    id: 'text',
    label: 'Paste Text',
    description: 'Paste contact data from any source',
    icon: FileText,
  },
  {
    id: 'vcf',
    label: 'vCard (.vcf)',
    description: 'Import contacts from a vCard file',
    icon: UserPlus,
  },
  {
    id: 'excel',
    label: 'Excel (.xlsx)',
    description: 'Import from an Excel spreadsheet',
    icon: FileSpreadsheet,
  },
  {
    id: 'google',
    label: 'Google Sheets',
    description: 'Import from a Google Sheets URL',
    icon: Globe,
  },
  {
    id: 'phone-guide',
    label: 'Phone Export Guide',
    description: 'Step-by-step guide to export contacts from your phone',
    icon: Smartphone,
  },
];

// ── Main Component ──────────────────────────────────────────

export function ImportWizard({ open, onOpenChange, onImported }: ImportWizardProps) {
  const { accountId } = useAuth();
  const supabase = createClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const vcfInputRef = useRef<HTMLInputElement>(null);
  const excelInputRef = useRef<HTMLInputElement>(null);

  // Wizard state
  const [step, setStep] = useState<WizardStep>(1);
  const [source, setSource] = useState<ImportSource | null>(null);
  const [processing, setProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState('');

  // Data state
  const [contacts, setContacts] = useState<ReviewContact[]>([]);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [pastedText, setPastedText] = useState('');
  const [googleSheetsUrl, setGoogleSheetsUrl] = useState('');
  const [tagName, setTagName] = useState('');
  const [existingTags, setExistingTags] = useState<Tag[]>([]);

  // Import state
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [updateExisting, setUpdateExisting] = useState(false);

  // Undo & error display state
  const [showErrors, setShowErrors] = useState(false);
  const [undoAvailable, setUndoAvailable] = useState(false);
  const [undoTag, setUndoTag] = useState<string | null>(null);
  const [undoing, setUndoing] = useState(false);
  const [undoResult, setUndoResult] = useState<string | null>(null);

  // ── Reset ─────────────────────────────────────────────────

  const reset = useCallback(() => {
    setStep(1);
    setSource(null);
    setProcessing(false);
    setProcessingMessage('');
    setContacts([]);
    setWarnings([]);
    setPastedText('');
    setGoogleSheetsUrl('');
    setTagName('');
    setImporting(false);
    setImportProgress(0);
    setImportResult(null);
    setPreviewMode(false);
    setUndoAvailable(false);
    setUndoTag(null);
    setUndoing(false);
    setUndoResult(null);
    setUpdateExisting(false);
  }, []);

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!next) reset();
      onOpenChange(next);
    },
    [onOpenChange, reset],
  );

  // ── Fetch existing tags ───────────────────────────────────

  const loadTags = useCallback(async () => {
    const { data } = await supabase.from('tags').select('*').order('name');
    if (data) setExistingTags(data);
  }, [supabase]);

  // ── Check duplicates against existing contacts ────────────

  const checkDuplicates = useCallback(
    async (extracted: ExtractedContact[]): Promise<ReviewContact[]> => {
      // Fetch all existing phone numbers for this account
      const { data: existing } = await supabase
        .from('contacts')
        .select('phone, phone_normalized')
        .not('phone', 'is', null);

      const existingPhones = new Set(
        (existing || []).map((c) =>
          (c.phone_normalized || c.phone || '').replace(/\D/g, ''),
        ),
      );

      return extracted.map((c) => {
        const normalized = c.phone.replace(/\D/g, '');
        const isDuplicate = normalized.length > 0 && existingPhones.has(normalized);
        return {
          ...c,
          selected: !isDuplicate,
          isDuplicate,
          editing: false,
        };
      });
    },
    [supabase],
  );

  // ── Process CSV ───────────────────────────────────────────

  const processCSV = useCallback(
    async (content: string) => {
      setProcessing(true);
      setProcessingMessage('Parsing CSV data…');
      setStep(2);

      try {
        const res = await fetch('/api/contacts/import/csv', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content }),
        });

        if (!res.ok) throw new Error('Failed to parse CSV');

        const data = await res.json();
        const reviewed = await checkDuplicates(data.contacts || []);
        const csvWarnings = [...(data.warnings || [])];
        if (data.warning) csvWarnings.push(data.warning);
        setContacts(reviewed);
        setWarnings(csvWarnings);
        if (data.truncated) {
          toast.warning(`File truncated: only ${data.total?.toLocaleString()} contacts imported`);
        }
        await loadTags();
        setStep(3);
      } catch (err) {
        toast.error('Failed to parse CSV', {
          description: err instanceof Error ? err.message : 'Unknown error',
        });
        setStep(1);
      } finally {
        setProcessing(false);
      }
    },
    [checkDuplicates, loadTags],
  );

  // ── Process Image (OCR) ───────────────────────────────────

  const processImage = useCallback(
    async (file: File) => {
      setProcessing(true);
      setProcessingMessage('Analysing image with AI…');
      setStep(2);

      try {
        // Convert to base64
        const buffer = await file.arrayBuffer();
        const base64 = btoa(
          new Uint8Array(buffer).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            '',
          ),
        );

        const res = await fetch('/api/contacts/import/ocr', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: base64,
            mimeType: file.type,
          }),
        });

        if (!res.ok) throw new Error('OCR processing failed');

        const data = await res.json();
        const reviewed = await checkDuplicates(data.contacts || []);
        setContacts(reviewed);
        setWarnings(data.warnings || []);
        await loadTags();
        setStep(3);
      } catch (err) {
        toast.error('OCR processing failed', {
          description: err instanceof Error ? err.message : 'Unknown error',
        });
        setStep(1);
      } finally {
        setProcessing(false);
      }
    },
    [checkDuplicates, loadTags],
  );

  // ── Process Text ──────────────────────────────────────────

  const processText = useCallback(
    async (text: string) => {
      if (!text.trim()) {
        toast.error('Please paste some text first');
        return;
      }
      setProcessing(true);
      setProcessingMessage('Extracting contacts from text…');
      setStep(2);

      try {
        const res = await fetch('/api/contacts/import/csv', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: text }),
        });

        if (!res.ok) throw new Error('Text parsing failed');

        const data = await res.json();
        const reviewed = await checkDuplicates(data.contacts || []);
        setContacts(reviewed);
        setWarnings(data.warnings || []);
        await loadTags();
        setStep(3);
      } catch (err) {
        toast.error('Text parsing failed', {
          description: err instanceof Error ? err.message : 'Unknown error',
        });
        setStep(1);
      } finally {
        setProcessing(false);
      }
    },
    [checkDuplicates, loadTags],
  );

  // ── Bulk Import ───────────────────────────────────────────

  const runImport = useCallback(async () => {
    const newContacts = contacts.filter((c) => c.selected && !c.isDuplicate);
    const duplicatesToUpdate = updateExisting
      ? contacts.filter((c) => c.isDuplicate && c.selected)
      : [];
    if (newContacts.length === 0 && duplicatesToUpdate.length === 0) {
      toast.error('No contacts selected for import');
      return;
    }

    setImporting(true);
    setStep(4);
    setImportProgress(10);

    try {
      const payload = newContacts.map((c) => ({
        name: c.name,
        phone: c.phone,
        email: c.email,
        address: c.address,
        notes: c.notes,
      }));

      const updatePayload = duplicatesToUpdate.map((c) => ({
        name: c.name,
        phone: c.phone,
        email: c.email,
        address: c.address,
        notes: c.notes,
      }));

      setImportProgress(30);

      const res = await fetch('/api/contacts/import/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contacts: payload,
          updateContacts: updateExisting ? updatePayload : undefined,
          tagName: tagName.trim() || undefined,
        }),
      });

      setImportProgress(80);

      if (!res.ok) throw new Error('Bulk import failed');

      const result: ImportResult = await res.json();
      setImportResult(result);
      setImportProgress(100);

      const parts: string[] = [];
      if (result.updated > 0) parts.push(`${result.updated} updated`);
      if (result.duplicates > 0) parts.push(`${result.duplicates} skipped`);
      // Enable undo for 5 minutes
      const importTag = `import-${new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')}`;
      setUndoTag(importTag);
      setUndoAvailable(true);
      setTimeout(() => setUndoAvailable(false), 5 * 60 * 1000);

      toast.success(`Imported ${result.imported} new contacts`, {
        description: parts.length > 0 ? parts.join(', ') : undefined,
      });

      onImported();
    } catch (err) {
      toast.error('Import failed', {
        description: err instanceof Error ? err.message : 'Unknown error',
      });
      setImportProgress(0);
    } finally {
      setImporting(false);
    }
  }, [contacts, tagName, updateExisting, onImported]);

  // ── File handlers ─────────────────────────────────────────

  const handleCSVFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          processCSV(reader.result);
        }
      };
      reader.readAsText(file);
    },
    [processCSV],
  );

  const handleImageFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      processImage(file);
    },
    [processImage],
  );

  // ── Process VCF ───────────────────────────────────────────

  const processVCF = useCallback(
    async (file: File) => {
      setProcessing(true);
      setProcessingMessage('Parsing vCard file…');
      setStep(2);

      try {
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('/api/contacts/import/vcf', {
          method: 'POST',
          body: formData,
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'VCF processing failed');
        }

        const data = await res.json();
        const reviewed = await checkDuplicates(data.contacts || []);
        setContacts(reviewed);
        setWarnings(data.warning ? [data.warning] : []);
        if (data.truncated) {
          toast.warning(`File truncated: ${data.originalCount?.toLocaleString()} contacts found, ${data.total?.toLocaleString()} imported`);
        }
        await loadTags();
        setStep(3);
      } catch (err) {
        toast.error('VCF processing failed', {
          description: err instanceof Error ? err.message : 'Unknown error',
        });
        setStep(1);
      } finally {
        setProcessing(false);
      }
    },
    [checkDuplicates, loadTags],
  );

  // ── Process Excel ─────────────────────────────────────────

  const processExcel = useCallback(
    async (file: File) => {
      setProcessing(true);
      setProcessingMessage('Parsing Excel spreadsheet…');
      setStep(2);

      try {
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('/api/contacts/import/excel', {
          method: 'POST',
          body: formData,
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Excel processing failed');
        }

        const data = await res.json();
        const reviewed = await checkDuplicates(data.contacts || []);
        const allWarnings = [...(data.warnings || [])];
        if (data.warning) allWarnings.push(data.warning);
        setContacts(reviewed);
        setWarnings(allWarnings);
        if (data.truncated) {
          toast.warning(`File truncated: ${data.originalCount?.toLocaleString()} contacts found, ${data.total?.toLocaleString()} imported`);
        }
        await loadTags();
        setStep(3);
      } catch (err) {
        toast.error('Excel processing failed', {
          description: err instanceof Error ? err.message : 'Unknown error',
        });
        setStep(1);
      } finally {
        setProcessing(false);
      }
    },
    [checkDuplicates, loadTags],
  );

  // ── Process Google Sheets ─────────────────────────────────

  const processGoogleSheets = useCallback(
    async (url: string) => {
      if (!url.trim()) {
        toast.error('Please enter a Google Sheets URL');
        return;
      }
      setProcessing(true);
      setProcessingMessage('Fetching Google Sheets data…');
      setStep(2);

      try {
        const res = await fetch('/api/contacts/import/google-sheets', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url }),
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Google Sheets import failed');
        }

        const data = await res.json();
        const reviewed = await checkDuplicates(data.contacts || []);
        setContacts(reviewed);
        setWarnings(data.warning ? [data.warning] : (data.warnings || []));
        if (data.truncated) {
          toast.warning(`Sheet truncated: ${data.originalCount?.toLocaleString()} rows found, ${data.total?.toLocaleString()} imported`);
        }
        await loadTags();
        setStep(3);
      } catch (err) {
        toast.error('Google Sheets import failed', {
          description: err instanceof Error ? err.message : 'Unknown error',
        });
        setStep(1);
      } finally {
        setProcessing(false);
      }
    },
    [checkDuplicates, loadTags],
  );

  // ── File handlers (VCF & Excel) ───────────────────────────

  const handleVCFFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      processVCF(file);
    },
    [processVCF],
  );

  const handleExcelFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      processExcel(file);
    },
    [processExcel],
  );

  // ── Contact editing helpers ───────────────────────────────

  const toggleSelect = (idx: number) => {
    setContacts((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, selected: !c.selected } : c)),
    );
  };

  const toggleEdit = (idx: number) => {
    setContacts((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, editing: !c.editing } : c)),
    );
  };

  const updateField = (idx: number, field: keyof ExtractedContact, value: string) => {
    setContacts((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, [field]: value } : c)),
    );
  };

  const removeContact = (idx: number) => {
    setContacts((prev) => prev.filter((_, i) => i !== idx));
  };

  const selectAll = () => {
    setContacts((prev) => prev.map((c) => ({ ...c, selected: updateExisting ? true : !c.isDuplicate })));
  };

  const deselectAll = () => {
    setContacts((prev) => prev.map((c) => ({ ...c, selected: false })));
  };

  // ── Counts ────────────────────────────────────────────────

  const selectedCount = contacts.filter((c) => c.selected && !c.isDuplicate).length;
  const updateCount = updateExisting ? contacts.filter((c) => c.isDuplicate && c.selected).length : 0;
  const duplicateCount = contacts.filter((c) => c.isDuplicate).length;
  const totalCount = contacts.length;

  // ── Step Labels ───────────────────────────────────────────

  const stepLabels = ['Choose Source', 'Processing', 'Review & Edit', 'Import'];

  // ── Render ────────────────────────────────────────────────

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent side="right" className="sm:max-w-2xl w-full flex flex-col h-full overflow-hidden">
        <SheetHeader className="flex-shrink-0 px-6 pt-6">
          <SheetTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" />
            Smart Import
          </SheetTitle>
          <SheetDescription>
            Import contacts from photos, spreadsheets, or text — powered by AI.
          </SheetDescription>
        </SheetHeader>

        {/* Step indicator - fixed in header area */}
        <div className="flex-shrink-0 px-6 pb-2">
          <div className="flex items-center gap-2 py-2">
            {stepLabels.map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                    step > i + 1
                      ? 'bg-emerald-500/20 text-emerald-500'
                      : step === i + 1
                        ? 'bg-amber-500/20 text-amber-500 ring-2 ring-amber-500/30'
                        : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step > i + 1 ? <CheckCircle className="h-4 w-4" /> : i + 1}
                </div>
                <span
                  className={`text-xs ${
                    step === i + 1 ? 'text-foreground font-semibold' : 'text-muted-foreground'
                  }`}
                >
                  {label}
                </span>
                {i < 3 && (
                  <div className="h-px w-4 bg-border sm:w-8" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
        {/* ── Step 1: Choose Source ─────────────────────────── */}
        {step === 1 && (
          <div className="space-y-4">
            {/* Session limit info */}
            <div className="rounded-lg border border-border/50 bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
              ℹ️ Each import session supports up to <strong className="text-foreground">10,000 contacts</strong>. You can run up to 10 sessions per day.
            </div>
            {/* Source selection */}
            {!source && (
              <div className="grid grid-cols-2 gap-3">
                {SOURCES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    disabled={s.disabled}
                    onClick={() => setSource(s.id)}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-colors ${
                      s.disabled
                        ? 'cursor-not-allowed border-border/50 opacity-50'
                        : 'border-border hover:border-amber-500/50 hover:bg-amber-500/5'
                    }`}
                  >
                    <s.icon className="h-8 w-8 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">{s.label}</span>
                    <span className="text-xs text-muted-foreground">{s.description}</span>
                    {s.disabled && (
                      <Badge variant="secondary" className="text-[10px]">
                        Coming Soon
                      </Badge>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* CSV upload */}
            {source === 'csv' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSource(null)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-3 w-3" /> Back
                </button>
                <div
                  className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border p-8 hover:border-amber-500/50 cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-10 w-10 text-muted-foreground" />
                  <p className="text-sm text-foreground">Click to upload CSV file</p>
                  <p className="text-xs text-muted-foreground">
                    Supports .csv, .tsv, and .txt files
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    📊 Maximum: 10,000 contacts per file
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.tsv,.txt"
                  className="hidden"
                  onChange={handleCSVFile}
                />
              </div>
            )}

            {/* OCR / Photo upload */}
            {source === 'ocr' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSource(null)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-3 w-3" /> Back
                </button>
                <div
                  className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border p-8 hover:border-amber-500/50 cursor-pointer"
                  onClick={() => imageInputRef.current?.click()}
                >
                  <Camera className="h-10 w-10 text-muted-foreground" />
                  <p className="text-sm text-foreground">Upload or take a photo</p>
                  <p className="text-xs text-muted-foreground">
                    Business cards, handwritten lists, printed spreadsheets
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    📸 Maximum: 50 contacts per photo
                  </p>
                </div>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={handleImageFile}
                />
              </div>
            )}

            {/* Text paste */}
            {source === 'text' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSource(null)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-3 w-3" /> Back
                </button>
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder={`Paste contacts here…\n\nExamples:\nJohn Doe, 08012345678, john@email.com\nJane Smith\t09087654321\tjane@email.com\n\nOr just a list of phone numbers:\n08012345678\n09087654321`}
                  className="h-40 w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/30"
                />
                <p className="text-xs text-muted-foreground">
                  ✍ Maximum: 200 contacts per paste
                </p>
                <Button
                  onClick={() => processText(pastedText)}
                  disabled={!pastedText.trim()}
                  className="w-full"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Extract Contacts
                </Button>
              </div>
            )}

            {/* VCF upload */}
            {source === 'vcf' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSource(null)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-3 w-3" /> Back
                </button>
                <div
                  className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border p-8 hover:border-amber-500/50 cursor-pointer"
                  onClick={() => vcfInputRef.current?.click()}
                >
                  <UserPlus className="h-10 w-10 text-muted-foreground" />
                  <p className="text-sm text-foreground">Click to upload vCard file</p>
                  <p className="text-xs text-muted-foreground">
                    Supports .vcf files exported from phones, Google Contacts, Outlook, etc.
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    📇 Maximum: 5,000 contacts per file
                  </p>
                </div>
                <input
                  ref={vcfInputRef}
                  type="file"
                  accept=".vcf,text/vcard,text/x-vcard"
                  className="hidden"
                  onChange={handleVCFFile}
                />
              </div>
            )}

            {/* Excel upload */}
            {source === 'excel' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSource(null)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-3 w-3" /> Back
                </button>
                <div
                  className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border p-8 hover:border-amber-500/50 cursor-pointer"
                  onClick={() => excelInputRef.current?.click()}
                >
                  <FileSpreadsheet className="h-10 w-10 text-muted-foreground" />
                  <p className="text-sm text-foreground">Click to upload Excel file</p>
                  <p className="text-xs text-muted-foreground">
                    Supports .xlsx and .xls spreadsheets
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    📊 Maximum: 10,000 contacts per file
                  </p>
                </div>
                <input
                  ref={excelInputRef}
                  type="file"
                  accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                  className="hidden"
                  onChange={handleExcelFile}
                />
              </div>
            )}

            {/* Google Sheets */}
            {source === 'google' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSource(null)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-3 w-3" /> Back
                </button>
                <div className="space-y-2">
                  <p className="text-sm text-foreground font-medium">Google Sheets URL</p>
                  <p className="text-xs text-muted-foreground">
                    Make sure the sheet is shared publicly (Anyone with the link can view).
                    The first row should contain headers like Name, Phone, Email.
                  </p>
                  <Input
                    value={googleSheetsUrl}
                    onChange={(e) => setGoogleSheetsUrl(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/..."
                    className="text-sm"
                  />
                  <p className="text-xs text-muted-foreground">
                    🌐 Maximum: 10,000 rows per sheet
                  </p>
                  <Button
                    onClick={() => processGoogleSheets(googleSheetsUrl)}
                    disabled={!googleSheetsUrl.trim()}
                    className="w-full"
                  >
                    <Globe className="mr-2 h-4 w-4" />
                    Import from Google Sheets
                  </Button>
                </div>
              </div>
            )}

            {/* Phone Export Guide */}
            {source === 'phone-guide' && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSource(null)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-3 w-3" /> Back
                </button>
                <div className="space-y-4">
                  <p className="text-sm font-medium text-foreground">Export contacts from your phone</p>

                  <div className="rounded-lg border border-border p-4 space-y-2">
                    <p className="text-sm font-medium text-foreground">📱 iPhone</p>
                    <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Open <strong>Settings</strong> → <strong>Contacts</strong></li>
                      <li>Tap <strong>Export vCard</strong> (or use iCloud.com → Contacts → Export)</li>
                      <li>Share the .vcf file → Save to Files</li>
                      <li>Come back here and upload using <strong>vCard (.vcf)</strong> option</li>
                    </ol>
                  </div>

                  <div className="rounded-lg border border-border p-4 space-y-2">
                    <p className="text-sm font-medium text-foreground">🤖 Android</p>
                    <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Open <strong>Contacts</strong> app</li>
                      <li>Tap <strong>Menu (⋮)</strong> → <strong>Settings</strong> → <strong>Export</strong></li>
                      <li>Save as .vcf file to your phone</li>
                      <li>Come back here and upload using <strong>vCard (.vcf)</strong> option</li>
                    </ol>
                  </div>

                  <div className="rounded-lg border border-border p-4 space-y-2">
                    <p className="text-sm font-medium text-foreground">💬 WhatsApp</p>
                    <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Open any WhatsApp chat</li>
                      <li>Tap the <strong>📎 Attach</strong> button → <strong>Contact</strong></li>
                      <li>Select the contacts you want to share</li>
                      <li>Send them to your BGE WhatsApp number</li>
                      <li>The system will automatically detect and import them!</li>
                    </ol>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => setSource('vcf')}
                    className="w-full"
                  >
                    <UserPlus className="mr-2 h-4 w-4" />
                    I have a .vcf file — upload it now
                  </Button>
                </div>
              </div>
            )}
            {/* Import Limits Summary */}
            {!source && (
              <details className="mt-2 text-xs text-muted-foreground">
                <summary className="cursor-pointer font-medium hover:text-foreground">
                  📋 View All Import Limits
                </summary>
                <div className="mt-2 max-h-48 overflow-auto rounded-lg border border-border">
                  <table className="w-full text-left">
                    <thead className="sticky top-0 bg-background">
                      <tr className="border-b border-border">
                        <th className="px-2 py-1.5 font-medium">Method</th>
                        <th className="px-2 py-1.5 font-medium">Limit</th>
                        <th className="px-2 py-1.5 font-medium">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {IMPORT_LIMITS_SUMMARY.map((row) => (
                        <tr key={row.method} className="border-b border-border/50">
                          <td className="px-2 py-1">{row.method}</td>
                          <td className="px-2 py-1 font-mono">{row.limit}</td>
                          <td className="px-2 py-1">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-1.5 text-muted-foreground">
                  💡 You can run up to 10 import sessions per day (up to 100,000 contacts daily).
                </p>
              </details>
            )}
          </div>
        )}

        {/* ── Step 2: Processing ────────────────────────────── */}
        {step === 2 && processing && (
          <div className="flex flex-col items-center gap-4 py-12">
            <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
            <p className="text-sm text-foreground">{processingMessage}</p>
            <p className="text-xs text-muted-foreground">
              This may take a few seconds…
            </p>
          </div>
        )}

        {/* ── Step 3: Review & Edit ────────────────────────── */}
        {step === 3 && (
          <div className="space-y-4">
            {/* Warnings */}
            {warnings.length > 0 && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
                {warnings.map((w, i) => (
                  <p key={i} className="flex items-start gap-2 text-xs text-amber-500">
                    <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
                    {w}
                  </p>
                ))}
              </div>
            )}

            {/* Summary bar */}
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary">{totalCount} found</Badge>
              <Badge variant="secondary" className="text-emerald-500">
                {selectedCount} selected
              </Badge>
              {duplicateCount > 0 && (
                <Badge variant="secondary" className={updateExisting ? 'text-blue-500' : 'text-amber-500'}>
                  {duplicateCount} {updateExisting ? 'to update' : 'duplicates'}
                </Badge>
              )}
              <div className="ml-auto flex gap-2">
                <Button variant="ghost" size="sm" onClick={selectAll}>
                  Select all
                </Button>
                <Button variant="ghost" size="sm" onClick={deselectAll}>
                  Deselect all
                </Button>
              </div>
            </div>

            {/* Update existing contacts toggle */}
            {duplicateCount > 0 && (
              <label className="flex items-center gap-3 rounded-lg border border-border/50 bg-muted/30 px-3 py-2.5 cursor-pointer hover:bg-muted/50 transition-colors">
                <input
                  type="checkbox"
                  checked={updateExisting}
                  onChange={(e) => {
                    setUpdateExisting(e.target.checked);
                    // When toggling on, select all duplicates; when off, deselect them
                    setContacts((prev) =>
                      prev.map((c) =>
                        c.isDuplicate ? { ...c, selected: e.target.checked } : c,
                      ),
                    );
                  }}
                  className="h-4 w-4 rounded border-border text-amber-500 focus:ring-amber-500/30"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">Update existing contacts</p>
                  <p className="text-xs text-muted-foreground">
                    Merge new data into {duplicateCount} existing contact{duplicateCount !== 1 ? 's' : ''} instead of skipping them
                  </p>
                </div>
              </label>
            )}

            {/* Contacts table */}
            <div className="max-h-64 overflow-auto rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-8" />
                    <TableHead>Name</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead className="w-20">Confidence</TableHead>
                    <TableHead className="w-16" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contacts.map((c, idx) => (
                    <TableRow
                      key={idx}
                      className={c.isDuplicate && !updateExisting ? 'opacity-50' : ''}
                    >
                      <TableCell>
                        <input
                          type="checkbox"
                          checked={c.selected}
                          disabled={c.isDuplicate && !updateExisting}
                          onChange={() => toggleSelect(idx)}
                          className="h-4 w-4 rounded border-border"
                        />
                      </TableCell>
                      <TableCell>
                        {c.editing ? (
                          <Input
                            value={c.name}
                            onChange={(e) => updateField(idx, 'name', e.target.value)}
                            className="h-7 text-xs"
                          />
                        ) : (
                          <span className="text-sm">{c.name || '—'}</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {c.editing ? (
                          <Input
                            value={c.phone}
                            onChange={(e) => updateField(idx, 'phone', e.target.value)}
                            className="h-7 font-mono text-xs"
                          />
                        ) : (
                          <span className="font-mono text-xs">
                            {c.phone || '—'}
                            {c.isDuplicate && (
                              <Badge variant="secondary" className={`ml-1 text-[10px] ${updateExisting && c.selected ? 'text-blue-500' : 'text-amber-500'}`}>
                                {updateExisting && c.selected ? 'Will update' : 'Duplicate'}
                              </Badge>
                            )}
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {c.editing ? (
                          <Input
                            value={c.email}
                            onChange={(e) => updateField(idx, 'email', e.target.value)}
                            className="h-7 text-xs"
                          />
                        ) : (
                          <span className="text-xs">{c.email || '—'}</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <ConfidenceDot value={c.confidence} />
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => toggleEdit(idx)}
                            className="rounded p-1 text-muted-foreground hover:text-foreground"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeContact(idx)}
                            className="rounded p-1 text-muted-foreground hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {contacts.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-sm text-muted-foreground">
                        No contacts extracted. Try a different source.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Tag input */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground">
                Tag imported contacts (optional)
              </label>
              <Input
                value={tagName}
                onChange={(e) => setTagName(e.target.value)}
                placeholder="e.g. trade-show-2026, referral-list"
                className="h-8 text-sm"
              />
              {existingTags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {existingTags.slice(0, 10).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTagName(t.name)}
                      className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground hover:border-amber-500/50 hover:text-foreground"
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Step 4: Import ────────────────────────────────── */}
        {/* ── Import Preview ─────────────────────────────── */}
        {step === 3 && previewMode && (
          <div className="space-y-4">
            <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
              <h3 className="text-sm font-semibold text-blue-400 mb-2">Import Preview</h3>
              <p className="text-xs text-muted-foreground mb-3">
                Ready to import {contacts.filter(c => c.selected).length} contacts. Review the first rows below:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 px-3 text-left text-muted-foreground">#</th>
                      <th className="py-2 px-3 text-left text-muted-foreground">Name</th>
                      <th className="py-2 px-3 text-left text-muted-foreground">Phone</th>
                      <th className="py-2 px-3 text-left text-muted-foreground">Email</th>
                      <th className="py-2 px-3 text-left text-muted-foreground">Tags</th>
                      <th className="py-2 px-3 text-left text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.filter(c => c.selected).slice(0, 10).map((c, i) => (
                      <tr key={i} className="border-b border-border/50">
                        <td className="py-2 px-3 text-muted-foreground">{i + 1}</td>
                        <td className="py-2 px-3">{c.name || <span className="text-muted-foreground italic">No name</span>}</td>
                        <td className="py-2 px-3">
                          {c.phone ? (
                            <span>{c.phone}</span>
                          ) : (
                            <span className="text-amber-500">Missing phone</span>
                          )}
                        </td>
                        <td className="py-2 px-3">{c.email || <span className="text-muted-foreground">—</span>}</td>
                        <td className="py-2 px-3">{c.tags?.join(', ') || <span className="text-muted-foreground">—</span>}</td>
                        <td className="py-2 px-3">
                          {!c.phone ? (
                            <span className="inline-flex items-center gap-1 text-amber-500">
                              <AlertTriangle className="h-3 w-3" /> No phone
                            </span>
                          ) : c.existingId ? (
                            <span className="text-blue-400">Will update</span>
                          ) : (
                            <span className="text-emerald-400">New</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {contacts.filter(c => c.selected).length > 10 && (
                <p className="text-xs text-muted-foreground mt-2">
                  ...and {contacts.filter(c => c.selected).length - 10} more contacts
                </p>
              )}
            </div>
          </div>
        )}

                {step === 4 && (
          <div className="space-y-4 py-4">
            {!importResult ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
                <p className="text-sm text-foreground">Importing contacts…</p>
                <Progress value={importProgress} className="w-full" />
                <p className="text-xs text-muted-foreground">
                  {importProgress}% complete
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <CheckCircle className="h-12 w-12 text-emerald-500" />
                <p className="text-lg font-medium text-foreground">Import Complete</p>
                <div className={`grid gap-4 text-center ${importResult.updated > 0 ? 'grid-cols-4' : 'grid-cols-3'}`}>
                  <div>
                    <p className="text-2xl font-bold text-emerald-500">
                      {importResult.imported}
                    </p>
                    <p className="text-xs text-muted-foreground">New</p>
                  </div>
                  {importResult.updated > 0 && (
                    <div>
                      <p className="text-2xl font-bold text-blue-500">
                        {importResult.updated}
                      </p>
                      <p className="text-xs text-muted-foreground">Updated</p>
                    </div>
                  )}
                  <div>
                    <p className="text-2xl font-bold text-amber-500">
                      {importResult.duplicates}
                    </p>
                    <p className="text-xs text-muted-foreground">Skipped</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-red-500">
                      {importResult.failed}
                    </p>
                    <p className="text-xs text-muted-foreground">Failed</p>
                  </div>
                </div>

                {/* Error details section */}
                {importResult.failed > 0 && importResult.errors && importResult.errors.length > 0 && (
                  <div className="mt-4 w-full max-w-md">
                    <button
                      onClick={() => setShowErrors(!showErrors)}
                      className="inline-flex items-center gap-1.5 text-sm text-destructive hover:underline"
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {showErrors ? 'Hide' : 'Show'} {importResult.errors.length} error{importResult.errors.length !== 1 ? 's' : ''}
                    </button>
                    {showErrors && (
                      <div className="mt-2 max-h-48 overflow-auto rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-16 text-xs">Row</TableHead>
                              <TableHead className="text-xs">Contact</TableHead>
                              <TableHead className="text-xs">Error</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {importResult.errors.map((e, i) => (
                              <TableRow key={i}>
                                <TableCell className="text-xs font-mono">{e.row}</TableCell>
                                <TableCell className="text-xs">{e.identifier}</TableCell>
                                <TableCell className="text-xs text-destructive">{e.reason}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        </div>

        {/* Sticky footer - always visible */}
        <div className="flex-shrink-0 border-t border-border bg-popover px-6 py-4">
          <div className="flex items-center justify-between gap-2">
            {step === 1 && (
              <>
                <Button variant="outline" onClick={() => handleOpenChange(false)}>
                  Cancel
                </Button>
                <div />
              </>
            )}
            {step === 2 && (
              <>
                <Button
                  variant="outline"
                  disabled={processing}
                  onClick={() => {
                    setStep(1);
                    setSource(null);
                    setProcessing(false);
                  }}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                {processing && (
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {processingMessage}
                  </span>
                )}
              </>
            )}
          {step === 3 && (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  setStep(1);
                  setSource(null);
                  setContacts([]);
                }}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              {!previewMode ? (
                <Button
                  onClick={() => setPreviewMode(true)}
                  disabled={selectedCount === 0 || importing}
                >
                  <ArrowRight className="mr-2 h-4 w-4" />
                  Preview Import
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setPreviewMode(false)}
                  >
                    Back to Review
                  </Button>
                  <Button
                    onClick={runImport}
                    disabled={selectedCount === 0 || importing}
                  >
                    {importing ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="mr-2 h-4 w-4" />
                    )}
                    Import All {selectedCount + updateCount} Contact{(selectedCount + updateCount) !== 1 ? 's' : ''}
                  </Button>
                </>
              )}
            </>
          )}
          {step === 4 && importResult && (
            <div className="flex items-center gap-2">
              {undoAvailable && !undoResult && (
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={undoing}
                  onClick={async () => {
                    if (!undoTag) return;
                    if (!confirm('Are you sure you want to undo this import? This will delete all contacts that were just imported.')) return;
                    setUndoing(true);
                    try {
                      const res = await fetch('/api/contacts/import/undo', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ tagName: undoTag }),
                      });
                      const data = await res.json();
                      if (res.ok) {
                        setUndoResult(`${data.undone} contacts removed`);
                        setUndoAvailable(false);
                        toast.success(data.message);
                        onImported();
                      } else {
                        toast.error(data.error || 'Undo failed');
                      }
                    } catch {
                      toast.error('Undo request failed');
                    } finally {
                      setUndoing(false);
                    }
                  }}
                >
                  {undoing ? 'Undoing...' : 'Undo Import'}
                </Button>
              )}
              {undoResult && (
                <span className="text-xs text-muted-foreground">{undoResult}</span>
              )}
              <Button onClick={() => handleOpenChange(false)}>
                Done
              </Button>
            </div>
          )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
