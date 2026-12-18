// ============================================================
// OCR Continuation Strategy
//
// Detects truncated AI responses and performs a second pass
// to extract remaining items. Reusable across all OCR processors.
// ============================================================

import { trackAIUsage, extractTokensFromResponse } from '@/lib/ai/usage-tracker';

interface ContinuationConfig {
  apiKey: string;
  model: string;
  /** The original image as a data URL (for vision calls) */
  imageDataUrl: string;
  /** The raw content string from the first AI response */
  firstResponseContent: string;
  /** The array key in the JSON (e.g. 'contacts', 'products', 'items') */
  arrayKey: string;
  /** Description of what we're extracting (for the continuation prompt) */
  itemType: string;
  /** Account ID for usage tracking */
  accountId: string;
  /** Feature name for usage tracking */
  trackingFeature: string;
  /** Metadata for usage tracking */
  trackingMetadata: Record<string, string>;
}

interface ContinuationResult {
  /** The merged raw items from both passes */
  mergedItems: Array<Record<string, string>>;
  /** The raw text / description from the first pass */
  rawText: string;
  /** Whether continuation was triggered */
  continued: boolean;
  /** Warnings generated during continuation */
  warnings: string[];
}

/**
 * Clean markdown fences from AI response content.
 */
function cleanJsonResponse(content: string): string {
  return content.replace(/^```(?:json)?\n?/m, '').replace(/\n?```$/m, '').trim();
}

/**
 * Detect if a JSON response appears truncated.
 * Returns true if the response seems cut off.
 */
export function isResponseTruncated(content: string): boolean {
  const cleaned = cleanJsonResponse(content);

  // Try to parse — if it parses fine, it's not truncated
  try {
    JSON.parse(cleaned);
    return false;
  } catch {
    // JSON parse failed — check if it looks like truncated JSON
    // (has opening braces/brackets but missing closing ones)
    const openBraces = (cleaned.match(/\{/g) || []).length;
    const closeBraces = (cleaned.match(/\}/g) || []).length;
    const openBrackets = (cleaned.match(/\[/g) || []).length;
    const closeBrackets = (cleaned.match(/\]/g) || []).length;

    if (openBraces > closeBraces || openBrackets > closeBrackets) {
      return true;
    }

    // Also check if it ends mid-object or mid-string
    if (cleaned.endsWith(',') || cleaned.endsWith('"') || cleaned.endsWith(':')) {
      return true;
    }

    return true; // If JSON fails to parse, assume truncation
  }
}

/**
 * Attempt to salvage items from a truncated JSON response.
 * Tries to fix the JSON by closing open brackets/braces.
 */
function salvageTruncatedJson(
  content: string,
  arrayKey: string
): { items: Array<Record<string, string>>; rawText: string } | null {
  const cleaned = cleanJsonResponse(content);

  // Strategy: try progressively more aggressive fixes
  const fixes = [
    // Fix 1: Just close the array and object
    cleaned + ']}',
    // Fix 2: Remove trailing comma, close array and object
    cleaned.replace(/,\s*$/, '') + ']}',
    // Fix 3: Remove incomplete last item, close array and object
    cleaned.replace(/,\s*\{[^}]*$/, '') + ']}',
    // Fix 4: Remove incomplete last item (no comma), close
    cleaned.replace(/\{[^}]*$/, '') + ']}',
    // Fix 5: More aggressive — find last complete item
    cleaned.replace(/,?\s*\{(?:(?!\{).)*$/, '') + ']}',
  ];

  for (const attempt of fixes) {
    try {
      const parsed = JSON.parse(attempt);
      if (parsed[arrayKey] && Array.isArray(parsed[arrayKey])) {
        return {
          items: parsed[arrayKey],
          rawText: parsed.rawText || '',
        };
      }
    } catch {
      continue;
    }
  }

  return null;
}

/**
 * Get a description of the last extracted item for the continuation prompt.
 */
function describeLastItem(item: Record<string, string>, itemType: string): string {
  const parts: string[] = [];
  // Use common identifier fields
  for (const key of ['name', 'product_identifier', 'phone', 'sku']) {
    if (item[key]) {
      parts.push(`${key}: "${item[key]}"`);
    }
  }
  return parts.length > 0
    ? `The last ${itemType} extracted was: ${parts.join(', ')}`
    : `The extraction stopped partway through the ${itemType} list`;
}

/**
 * Perform a continuation call to extract remaining items from the same image.
 */
async function performContinuationCall(
  config: ContinuationConfig,
  lastItemDescription: string,
  extractedCount: number
): Promise<Array<Record<string, string>>> {
  const continuationPrompt = `The previous extraction was truncated after ${extractedCount} ${config.itemType}s. ${lastItemDescription}. Continue extracting the REMAINING ${config.itemType}s from the same image that were NOT yet extracted. Return ONLY the remaining items in this JSON format:
{"${config.arrayKey}": [{...}]}

Do NOT repeat any ${config.itemType}s that were already extracted. Start from where the previous extraction stopped.`;

  const body = {
    model: config.model,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: continuationPrompt },
          { type: 'image_url', image_url: { url: config.imageDataUrl } },
        ],
      },
    ],
    temperature: 0.1,
    max_tokens: 16384,
  };

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://crm.marketing4effect.com',
      'X-Title': 'M4E CRM OCR Continuation',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    // Don't throw — continuation failure shouldn't break the import
    return [];
  }

  const data = await res.json();

  // Track continuation AI usage
  const tokens = extractTokensFromResponse(data);
  trackAIUsage({
    accountId: config.accountId,
    feature: config.trackingFeature,
    model: config.model,
    inputTokens: tokens.inputTokens,
    outputTokens: tokens.outputTokens,
    metadata: { ...config.trackingMetadata, pass: 'continuation' },
  });

  const content = data.choices?.[0]?.message?.content || '';
  try {
    const cleaned = cleanJsonResponse(content);
    const parsed = JSON.parse(cleaned);
    if (parsed[config.arrayKey] && Array.isArray(parsed[config.arrayKey])) {
      return parsed[config.arrayKey];
    }
  } catch {
    // Try salvaging the continuation response too
    const salvaged = salvageTruncatedJson(content, config.arrayKey);
    if (salvaged) {
      return salvaged.items;
    }
  }

  return [];
}

/**
 * Main entry point: handle potential truncation in an OCR response.
 *
 * Call this after the first AI response. It will:
 * 1. Try to parse the response normally
 * 2. If truncated, salvage what it can from the first response
 * 3. Make a continuation call to get remaining items
 * 4. Return merged results
 */
export async function handleOcrContinuation(
  config: ContinuationConfig
): Promise<ContinuationResult> {
  const content = config.firstResponseContent;
  const warnings: string[] = [];

  // First, try normal parsing
  const cleaned = cleanJsonResponse(content);
  try {
    const parsed = JSON.parse(cleaned);
    if (parsed[config.arrayKey] && Array.isArray(parsed[config.arrayKey])) {
      return {
        mergedItems: parsed[config.arrayKey],
        rawText: parsed.rawText || '',
        continued: false,
        warnings: [],
      };
    }
  } catch {
    // Fall through to truncation handling
  }

  // Response appears truncated — try to salvage
  if (!isResponseTruncated(content)) {
    // Not truncated, just invalid JSON
    return {
      mergedItems: [],
      rawText: content,
      continued: false,
      warnings: ['AI response was not valid JSON. Raw text returned for manual review.'],
    };
  }

  warnings.push('First AI response was truncated — attempting continuation extraction.');

  // Salvage items from truncated first response
  const salvaged = salvageTruncatedJson(content, config.arrayKey);
  const firstPassItems = salvaged?.items || [];
  const rawText = salvaged?.rawText || '';

  if (firstPassItems.length === 0) {
    warnings.push('Could not salvage any items from truncated response.');
    return {
      mergedItems: [],
      rawText: content,
      continued: true,
      warnings,
    };
  }

  warnings.push(`Salvaged ${firstPassItems.length} ${config.itemType}(s) from truncated response.`);

  // Perform continuation call
  const lastItem = firstPassItems[firstPassItems.length - 1];
  const lastItemDesc = describeLastItem(lastItem, config.itemType);

  const continuationItems = await performContinuationCall(
    config,
    lastItemDesc,
    firstPassItems.length
  );

  if (continuationItems.length > 0) {
    warnings.push(`Continuation extracted ${continuationItems.length} additional ${config.itemType}(s).`);
  } else {
    warnings.push('Continuation call did not return additional items.');
  }

  return {
    mergedItems: [...firstPassItems, ...continuationItems],
    rawText,
    continued: true,
    warnings,
  };
}
