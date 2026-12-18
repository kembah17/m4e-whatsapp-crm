// ============================================================
// Inventory OCR Processor
//
// Extracts inventory/stock data from images (OCR via OpenRouter
// vision) and from pasted text content. Handles handwritten
// tally marks, abbreviated product names, stock sheets,
// warehouse records, and Nigerian business record-keeping.
// ============================================================

import { trackAIUsage, extractTokensFromResponse } from '@/lib/ai/usage-tracker';
import { buildCorrectionHints } from '@/lib/import/correction-tracker';
import { handleOcrContinuation } from '@/lib/import/ocr-continuation';

// ── Interfaces ──────────────────────────────────────────────

export interface ParsedInventoryItem {
  product_identifier: string; // product name or SKU as written
  location_name: string;      // warehouse/store name if visible
  quantity: number;
  reorder_point: number | null;
  unit_of_measure?: string;
  notes?: string;
  confidence: number; // 0–1
  warnings: string[];
}

export interface InventoryOCRResult {
  items: ParsedInventoryItem[];
  rawText: string;
  confidence: number; // overall 0–1
  warnings: string[];
}

interface ProcessImageInput {
  imageBase64: string;
  mimeType: string;
  accountId: string;
}

// ── Helpers ─────────────────────────────────────────────────

/**
 * Parse a quantity string into a number.
 * Handles: plain numbers, "50 pcs", "50 units", "50pcs",
 * tally marks (|||| = 4), and comma-separated thousands.
 */
export function parseQuantity(raw: string): { quantity: number; valid: boolean } {
  if (!raw || !raw.trim()) return { quantity: 0, valid: false };

  let cleaned = raw.trim();

  // Handle tally marks (| or I characters)
  if (/^[|I]+$/.test(cleaned)) {
    return { quantity: cleaned.length, valid: true };
  }

  // Strip unit suffixes
  cleaned = cleaned
    .replace(/\s*(pcs|pieces|units|bags|cartons|crates|boxes|packs|rolls|kg|litres|liters|plates|bottles|cans|tins|sachets|dozen|doz)\s*$/i, '')
    .replace(/,/g, '')
    .trim();

  const parsed = parseFloat(cleaned);
  if (isNaN(parsed) || parsed < 0) return { quantity: 0, valid: false };
  return { quantity: Math.round(parsed), valid: true };
}

// ── Image OCR via OpenRouter Vision ─────────────────────────

export async function processImageForInventory(
  input: ProcessImageInput
): Promise<InventoryOCRResult> {
  const { imageBase64, mimeType, accountId } = input;
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const model = 'google/gemini-3.5-flash';
  const dataUrl = `data:${mimeType};base64,${imageBase64}`;

  // Phase 4: Fetch correction hints from past user edits
  const correctionHints = await buildCorrectionHints(accountId, 'inventory');

  const systemPrompt = `You are an inventory/stock data extraction specialist for Nigerian businesses. Analyse the image and extract every stock/inventory entry you can find.

You will see photos of:
- Handwritten stock sheets in exercise books
- Tally books with marks (|||| = 4, IIII = 4, HH = tally groups of 5)
- Warehouse inventory lists
- Printed stock reports
- Receipts showing quantities
- WhatsApp screenshots of stock updates
- Any record of products and their quantities

Return ONLY valid JSON (no markdown fences) in this exact format:
{
  "items": [
    {
      "product_identifier": "Product name or SKU as written (even if abbreviated or misspelled)",
      "location_name": "Warehouse/store/branch name if visible, or empty string",
      "quantity": "Quantity as a number (convert tally marks to numbers)",
      "reorder_point": "Minimum stock level if visible, or empty string",
      "unit_of_measure": "Unit (pieces, kg, cartons, bags, etc.) or empty string",
      "notes": "Any extra info like expiry date, condition, batch number, or empty string"
    }
  ],
  "rawText": "Brief 1-line description of what the image shows"
}

LAYOUT DETECTION:
- First, determine the document layout: single-column list, multi-column table, grid, or free-form
- If tabular: identify column headers first, then extract data row by row maintaining alignment
- If multi-column: process left-to-right, top-to-bottom
- If handwritten with drawn lines: use the lines as column/row separators
- Pay special attention to alignment — ensure data from the same row stays together

TABLE & LAYOUT HANDLING FOR INVENTORY:
- If the image contains a stock sheet table: identify columns (Product, Qty, Location, Reorder, etc.) first, then extract row by row
- For tally mark columns next to product names: count each tally group (||||| with strikethrough = 5, |||| = 4, etc.) and sum them
- Detect header rows and apply column mapping — headers may be handwritten, abbreviated, or in Pidgin English
- For exercise book layouts with hand-drawn lines/columns: use the drawn lines as column and row separators
- For multi-page stock counts: if a location header appears at the top, apply it to all items below until a new location appears
- For stock cards with IN/OUT columns: extract the current balance or the most recent entry

Rules:
- Extract ALL stock entries visible in the image
- Keep product names exactly as written — even if abbreviated (e.g., "Jol Rice", "Chkn", "Grndnt Oil")
- Convert tally marks to numbers: |||| = 4, IIII = 4, ||||| with a line through = 5
- If quantity is unclear, give your best estimate
- For handwritten numbers, be very careful — Nigerian handwriting may mix styles
- If a location/warehouse name is visible at the top of the page, apply it to all items
- rawText should be a brief 1-line description of the image content
- Handle Pidgin English and local language product names as-is`;

  const body = {
    model,
    messages: [
      { role: 'system', content: systemPrompt + (correctionHints ? `\nIMPORTANT - Apply these correction patterns from past imports:\n${correctionHints}` : '') },
      {
        role: 'user',
        content: [
          { type: 'text', text: 'Extract all inventory/stock entries from this image.' },
          { type: 'image_url', image_url: { url: dataUrl } },
        ],
      },
    ],
    temperature: 0.1,
    max_tokens: 16384,
  };

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://crm.marketing4effect.com',
      'X-Title': 'M4E CRM Inventory OCR Import',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenRouter API error ${res.status}: ${errText}`);
  }

  const data = await res.json();

  // Track AI usage (fire-and-forget)
  const tokens = extractTokensFromResponse(data);
  trackAIUsage({
    accountId,
    feature: 'inventory_ocr_import',
    model,
    inputTokens: tokens.inputTokens,
    outputTokens: tokens.outputTokens,
    metadata: { source: 'inventory_image_ocr', mimeType },
  });

  // Parse AI response with continuation support
  const responseContent = data.choices?.[0]?.message?.content || '';

  const continuationResult = await handleOcrContinuation({
    apiKey,
    model,
    imageDataUrl: dataUrl,
    firstResponseContent: responseContent,
    arrayKey: 'items',
    itemType: 'inventory item',
    accountId,
    trackingFeature: 'inventory_ocr_import',
    trackingMetadata: { source: 'inventory_image_ocr', mimeType },
  });

  if (continuationResult.mergedItems.length === 0 && continuationResult.warnings.length > 0) {
    return {
      items: [],
      rawText: continuationResult.rawText || responseContent,
      confidence: 0.2,
      warnings: continuationResult.warnings,
    };
  }

  const parsed = {
    items: continuationResult.mergedItems,
    rawText: continuationResult.rawText,
  };

  const warnings: string[] = [...continuationResult.warnings];
  const items: ParsedInventoryItem[] = [];

  for (const raw of parsed.items || []) {
    const item: ParsedInventoryItem = {
      product_identifier: (raw.product_identifier || '').trim(),
      location_name: (raw.location_name || '').trim(),
      quantity: 0,
      reorder_point: null,
      confidence: 0.5,
      warnings: [],
    };

    // Parse quantity
    if (raw.quantity) {
      const { quantity, valid } = parseQuantity(String(raw.quantity));
      item.quantity = quantity;
      if (!valid) {
        item.warnings.push(`Quantity "${raw.quantity}" could not be parsed`);
        item.confidence = Math.max(0.2, item.confidence - 0.15);
      } else {
        item.confidence = Math.min(1, item.confidence + 0.2);
      }
    } else {
      item.warnings.push('No quantity found');
      item.confidence = Math.max(0.2, item.confidence - 0.15);
    }

    // Parse reorder point
    if (raw.reorder_point) {
      const { quantity: rp, valid } = parseQuantity(String(raw.reorder_point));
      if (valid) item.reorder_point = rp;
    }

    // Optional fields
    if (raw.unit_of_measure) item.unit_of_measure = raw.unit_of_measure.trim();
    if (raw.notes) item.notes = raw.notes.trim();

    // Confidence boosts
    if (item.product_identifier) item.confidence = Math.min(1, item.confidence + 0.1);
    if (item.location_name) item.confidence = Math.min(1, item.confidence + 0.05);
    if (item.unit_of_measure) item.confidence = Math.min(1, item.confidence + 0.05);

    // Must have a product identifier
    if (!item.product_identifier) {
      item.warnings.push('No product name/SKU found — item may be incomplete');
      item.confidence = 0.2;
    }

    items.push(item);
  }

  if (items.length === 0) {
    warnings.push('No inventory entries could be extracted from the image');
  }

  const avgConfidence =
    items.length > 0
      ? items.reduce((s, c) => s + c.confidence, 0) / items.length
      : 0;

  // Enforce limit (100 items per image)
  const ocrLimit = 100;
  if (items.length > ocrLimit) {
    warnings.push(
      `Limit reached: only the first ${ocrLimit} stock entries were imported from this image. ` +
        `The image contained ${items.length} entries.`
    );
    items.splice(ocrLimit);
  }

  return {
    items,
    rawText: parsed.rawText || content,
    confidence: Math.round(avgConfidence * 100) / 100,
    warnings,
  };
}

// ── Text Parsing for Inventory ──────────────────────────────

export async function processTextForInventory(
  content: string,
  accountId: string
): Promise<InventoryOCRResult> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const lines = content.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) {
    return { items: [], rawText: content, confidence: 0, warnings: ['No content to parse'] };
  }

  const model = 'google/gemini-3.5-flash';

    // Phase 4: Fetch correction hints
  const textCorrectionHints = await buildCorrectionHints(accountId, 'inventory');

  const systemPrompt = `You are an inventory/stock data extraction specialist for Nigerian businesses. Parse the text and extract every stock/inventory entry you can find.

Return ONLY valid JSON (no markdown fences) in this exact format:
{
  "items": [
    {
      "product_identifier": "Product name or SKU as written",
      "location_name": "Warehouse/store name if mentioned, or empty string",
      "quantity": "Quantity as a number",
      "reorder_point": "Minimum stock if mentioned, or empty string",
      "unit_of_measure": "Unit if mentioned, or empty string",
      "notes": "Any extra info or empty string"
    }
  ]
}

Rules:
- Extract ALL stock entries from the text
- Handle various formats: WhatsApp messages, notes, lists, tables, informal text
- Handle abbreviated product names (e.g., "Jol Rice" = Jollof Rice, "Chkn" = Chicken)
- Handle informal quantity formats: "50 pcs", "50 bags", "plenty", "low", "finished"
- For "plenty" or "high" use 999, for "low" use 5, for "finished" or "out" use 0
- Handle Pidgin English and local language names as-is
- If a location is mentioned at the start, apply it to subsequent items
- Keep product identifiers exactly as written`;

  const body = {
    model,
    messages: [
      { role: 'system', content: systemPrompt + (textCorrectionHints ? `\nIMPORTANT - Apply these correction patterns from past imports:\n${textCorrectionHints}` : '') },
      { role: 'user', content: `Extract all inventory/stock entries from this text:\n\n${content}` },
    ],
    temperature: 0.1,
    max_tokens: 16384,
  };

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://crm.marketing4effect.com',
      'X-Title': 'M4E CRM Inventory Text Import',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenRouter API error ${res.status}: ${errText}`);
  }

  const data = await res.json();

  // Track AI usage
  const tokens = extractTokensFromResponse(data);
  trackAIUsage({
    accountId,
    feature: 'inventory_text_import',
    model,
    inputTokens: tokens.inputTokens,
    outputTokens: tokens.outputTokens,
    metadata: { source: 'inventory_text_paste' },
  });

  const responseContent = data.choices?.[0]?.message?.content || '';
  let parsed: { items: Array<Record<string, string>> };

  try {
    const cleaned = responseContent.replace(/^```(?:json)?\n?/m, '').replace(/\n?```$/m, '').trim();
    parsed = JSON.parse(cleaned);
  } catch {
    return {
      items: [],
      rawText: content,
      confidence: 0.2,
      warnings: ['Could not parse inventory data from text. Try a clearer format.'],
    };
  }

  const warnings: string[] = [];
  const items: ParsedInventoryItem[] = [];

  for (const raw of parsed.items || []) {
    const item: ParsedInventoryItem = {
      product_identifier: (raw.product_identifier || '').trim(),
      location_name: (raw.location_name || '').trim(),
      quantity: 0,
      reorder_point: null,
      confidence: 0.6,
      warnings: [],
    };

    if (raw.quantity) {
      const { quantity, valid } = parseQuantity(String(raw.quantity));
      item.quantity = quantity;
      if (!valid) {
        item.warnings.push(`Quantity "${raw.quantity}" could not be parsed`);
        item.confidence -= 0.1;
      } else {
        item.confidence = Math.min(1, item.confidence + 0.2);
      }
    }

    if (raw.reorder_point) {
      const { quantity: rp, valid } = parseQuantity(String(raw.reorder_point));
      if (valid) item.reorder_point = rp;
    }

    if (raw.unit_of_measure) item.unit_of_measure = raw.unit_of_measure.trim();
    if (raw.notes) item.notes = raw.notes.trim();

    if (item.product_identifier) item.confidence = Math.min(1, item.confidence + 0.1);

    if (!item.product_identifier) {
      item.warnings.push('No product name/SKU found');
      item.confidence = 0.2;
    }

    items.push(item);
  }

  if (items.length === 0) {
    warnings.push('No inventory entries could be extracted from the text');
  }

  // Enforce limit
  const textLimit = 500;
  if (items.length > textLimit) {
    warnings.push(
      `Limit reached: only the first ${textLimit} stock entries were imported. ` +
        `Your text contained ${items.length} entries.`
    );
    items.splice(textLimit);
  }

  const avgConfidence =
    items.length > 0
      ? items.reduce((s, c) => s + c.confidence, 0) / items.length
      : 0;

  return {
    items,
    rawText: content,
    confidence: Math.round(avgConfidence * 100) / 100,
    warnings,
  };
}
