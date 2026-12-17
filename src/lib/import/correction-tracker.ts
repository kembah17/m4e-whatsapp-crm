// ============================================================
// Correction Feedback Loop (G10)
//
// Tracks user corrections to OCR/AI extraction results and
// generates prompt enhancement hints for future accuracy.
// ============================================================

import { createClient } from '@/lib/supabase/server';

// ── Types ────────────────────────────────────────────────────

export type CorrectionEntityType = 'contacts' | 'products' | 'inventory';

export interface CorrectionRecord {
  entity_type: CorrectionEntityType;
  field_name: string;
  original_value: string | null;
  corrected_value: string | null;
  source_type?: string;
  document_type?: string;
}

export interface CorrectionPattern {
  field_name: string;
  pattern: string;
  frequency: number;
}

// ── Track corrections ───────────────────────────────────────

/**
 * Compare original items vs corrected items and save diffs.
 * Fire-and-forget — caller should not await this.
 */
export async function trackCorrections(
  accountId: string,
  entityType: CorrectionEntityType,
  originalItems: Record<string, unknown>[],
  correctedItems: Record<string, unknown>[],
  sourceType?: string,
  documentType?: string,
): Promise<number> {
  const corrections: CorrectionRecord[] = [];

  const len = Math.min(originalItems.length, correctedItems.length);
  for (let i = 0; i < len; i++) {
    const orig = originalItems[i];
    const corrected = correctedItems[i];

    for (const key of Object.keys(corrected)) {
      // Skip metadata fields
      if (['confidence', 'warnings', 'isDuplicate', 'selected', 'editing', 'originalIndex'].includes(key)) continue;

      const origVal = orig[key];
      const corrVal = corrected[key];

      // Compare as strings for simplicity
      const origStr = origVal == null ? '' : String(origVal);
      const corrStr = corrVal == null ? '' : String(corrVal);

      if (origStr !== corrStr && (origStr !== '' || corrStr !== '')) {
        corrections.push({
          entity_type: entityType,
          field_name: key,
          original_value: origStr || null,
          corrected_value: corrStr || null,
          source_type: sourceType,
          document_type: documentType,
        });
      }
    }
  }

  if (corrections.length === 0) return 0;

  try {
    const supabase = await createClient();
    const rows = corrections.map(c => ({
      account_id: accountId,
      ...c,
    }));

    const { error } = await supabase
      .from('import_corrections')
      .insert(rows);

    if (error) {
      console.error('[correction-tracker] insert error:', error);
      return 0;
    }

    return corrections.length;
  } catch (err) {
    console.error('[correction-tracker] error:', err);
    return 0;
  }
}

// ── Get common correction patterns ──────────────────────────

/**
 * Returns frequent correction patterns for an account.
 * E.g. "users often change 'Qty' field values", "phone numbers are frequently corrected"
 */
export async function getCommonCorrections(
  accountId: string,
  entityType: CorrectionEntityType,
  limit: number = 20,
): Promise<CorrectionPattern[]> {
  try {
    const supabase = await createClient();

    // Get recent corrections grouped by field
    const { data, error } = await supabase
      .from('import_corrections')
      .select('field_name, original_value, corrected_value')
      .eq('account_id', accountId)
      .eq('entity_type', entityType)
      .order('created_at', { ascending: false })
      .limit(200);

    if (error || !data || data.length === 0) return [];

    // Group by field_name and find patterns
    const fieldGroups = new Map<string, { originals: string[]; corrected: string[] }>();
    for (const row of data) {
      const group = fieldGroups.get(row.field_name) || { originals: [], corrected: [] };
      if (row.original_value) group.originals.push(row.original_value);
      if (row.corrected_value) group.corrected.push(row.corrected_value);
      fieldGroups.set(row.field_name, group);
    }

    const patterns: CorrectionPattern[] = [];
    for (const [fieldName, group] of fieldGroups) {
      const frequency = group.originals.length;
      if (frequency < 2) continue; // Need at least 2 corrections to form a pattern

      // Detect common correction types
      let pattern = '';
      if (fieldName === 'phone') {
        pattern = `Phone numbers are frequently corrected (${frequency} times). Common: format changes, missing digits.`;
      } else if (fieldName === 'name') {
        pattern = `Names are frequently corrected (${frequency} times). Common: capitalisation, spelling, splitting first/last.`;
      } else if (fieldName === 'price' || fieldName === 'cost' || fieldName === 'unit_cost') {
        pattern = `${fieldName} values are frequently corrected (${frequency} times). Ensure accurate number extraction.`;
      } else if (fieldName === 'quantity' || fieldName === 'qty') {
        pattern = `Quantity values are frequently corrected (${frequency} times). Double-check number extraction.`;
      } else {
        // Show example corrections
        const examples = group.originals.slice(0, 3).map((o, i) => `"${o}" → "${group.corrected[i] || ''}"`);
        pattern = `${fieldName} corrected ${frequency} times. Examples: ${examples.join(', ')}`;
      }

      patterns.push({ field_name: fieldName, pattern, frequency });
    }

    // Sort by frequency descending
    patterns.sort((a, b) => b.frequency - a.frequency);
    return patterns.slice(0, limit);
  } catch (err) {
    console.error('[correction-tracker] getCommonCorrections error:', err);
    return [];
  }
}

// ── Build correction hints for OCR prompts ──────────────────

/**
 * Generates a prompt enhancement string from past corrections.
 * Append this to the OCR system prompt for improved accuracy.
 */
export async function buildCorrectionHints(
  accountId: string,
  entityType: CorrectionEntityType,
): Promise<string> {
  const patterns = await getCommonCorrections(accountId, entityType, 10);
  if (patterns.length === 0) return '';

  const hints = patterns.map(p => `- ${p.pattern}`).join('\n');

  return `\n\nBased on past corrections for this account, pay extra attention to:\n${hints}\nPlease be especially careful with these fields to reduce errors.`;
}
