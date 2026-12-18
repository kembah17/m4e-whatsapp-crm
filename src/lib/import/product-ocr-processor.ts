// ============================================================
// Product OCR Processor
//
// Extracts products from images (OCR via OpenRouter vision) and
// from pasted text content. Returns a unified ProductOCRResult.
// ============================================================

import { trackAIUsage, extractTokensFromResponse } from '@/lib/ai/usage-tracker';
import { buildCorrectionHints } from '@/lib/import/correction-tracker';
import { handleOcrContinuation } from '@/lib/import/ocr-continuation';

// ── Interfaces ──────────────────────────────────────────────

export interface ParsedProduct {
  name: string;
  price: number;
  category?: string;
  description?: string;
  sku?: string;
  image_url?: string;
  cost?: number;
  unit_of_measure?: string;
  tags?: string[];
  confidence: number; // 0–1
  warnings: string[];
}

export interface ProductOCRResult {
  products: ParsedProduct[];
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

/** Parse a Nigerian price string into a number. Handles ₦2,500 / N2,500 / 2500 / 2,500.00 */
export function parseNigerianPrice(raw: string): { price: number; valid: boolean } {
  if (!raw || !raw.trim()) return { price: 0, valid: false };
  // Strip currency symbols and whitespace
  let cleaned = raw.trim()
    .replace(/[₦N]\s*/gi, '')
    .replace(/naira/gi, '')
    .replace(/NGN/gi, '')
    .replace(/,/g, '')
    .trim();

  // Handle ranges like "2500-3000" — take the first value
  if (cleaned.includes('-')) {
    cleaned = cleaned.split('-')[0].trim();
  }

  const parsed = parseFloat(cleaned);
  if (isNaN(parsed) || parsed < 0) return { price: 0, valid: false };
  return { price: parsed, valid: true };
}

// ── Image OCR via OpenRouter Vision ─────────────────────────

export async function processImageForProducts(
  input: ProcessImageInput
): Promise<ProductOCRResult> {
  const { imageBase64, mimeType, accountId } = input;
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const model = 'google/gemini-3.5-flash';
  const dataUrl = `data:${mimeType};base64,${imageBase64}`;

  // Phase 4: Fetch correction hints from past user edits
  const correctionHints = await buildCorrectionHints(accountId, 'products');

  const systemPrompt = `You are a product extraction specialist for Nigerian businesses. Analyse the image and extract every product you can find.

Return ONLY valid JSON (no markdown fences) in this exact format:
{
  "products": [
    {
      "name": "Product name",
      "price": "Price as written (e.g. 2500, ₦2,500, N3000)",
      "category": "Category if visible or empty string",
      "description": "Description if visible or empty string",
      "sku": "SKU/code if visible or empty string",
      "cost": "Cost price if visible or empty string",
      "unit_of_measure": "Unit (pieces, kg, litres, plates, etc.) or empty string",
      "tags": "Comma-separated tags if applicable or empty string"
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

TABLE & LAYOUT HANDLING FOR PRODUCTS:
- If the image contains a price list table: identify columns (Product, Price, Qty, etc.) first, then extract row by row
- For menu layouts: detect sections/categories, then extract items within each section preserving price alignment
- For catalog grids: process each product cell as a unit, extracting name and price together
- For multi-column price lists (2-3 columns side by side): process each column independently left-to-right
- For receipt formats: extract each line item preserving item-quantity-price alignment on the same row
- For handwritten price lists: use spacing and alignment to determine which price belongs to which product

Rules:
- Extract ALL products visible in the image
- Keep prices exactly as written (we normalise later)
- If a field is not visible, use an empty string
- For price lists, menus, catalogs, receipts, handwritten lists — extract everything
- For receipts, each line item is a product
- rawText should be a brief 1-line description of the image content
- Nigerian Naira prices may appear as ₦, N, NGN, or just numbers`;

  const body = {
    model,
    messages: [
      { role: 'system', content: systemPrompt + (correctionHints ? `\nIMPORTANT - Apply these correction patterns from past imports:\n${correctionHints}` : '') },
      {
        role: 'user',
        content: [
          { type: 'text', text: 'Extract all products from this image.' },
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
      'X-Title': 'M4E CRM Product OCR Import',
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
    feature: 'product_ocr_import',
    model,
    inputTokens: tokens.inputTokens,
    outputTokens: tokens.outputTokens,
    metadata: { source: 'product_image_ocr', mimeType },
  });

  // Parse AI response with continuation support
  const responseContent = data.choices?.[0]?.message?.content || '';

  const continuationResult = await handleOcrContinuation({
    apiKey,
    model,
    imageDataUrl: dataUrl,
    firstResponseContent: responseContent,
    arrayKey: 'products',
    itemType: 'product',
    accountId,
    trackingFeature: 'product_ocr_import',
    trackingMetadata: { source: 'product_image_ocr', mimeType },
  });

  if (continuationResult.mergedItems.length === 0 && continuationResult.warnings.length > 0) {
    return {
      products: [],
      rawText: continuationResult.rawText || responseContent,
      confidence: 0.2,
      warnings: continuationResult.warnings,
    };
  }

  const parsed = {
    products: continuationResult.mergedItems,
    rawText: continuationResult.rawText,
  };

  const warnings: string[] = [...continuationResult.warnings];
  const products: ParsedProduct[] = [];

  for (const raw of parsed.products || []) {
    const product: ParsedProduct = {
      name: (raw.name || '').trim(),
      price: 0,
      confidence: 0.5,
      warnings: [],
    };

    // Parse price
    if (raw.price) {
      const { price, valid } = parseNigerianPrice(raw.price);
      product.price = price;
      if (!valid) {
        product.warnings.push(`Price "${raw.price}" could not be parsed`);
        product.confidence = Math.max(0.3, product.confidence - 0.1);
      } else {
        product.confidence = Math.min(1, product.confidence + 0.2);
      }
    } else {
      product.warnings.push('No price found');
      product.confidence = Math.max(0.3, product.confidence - 0.1);
    }

    // Optional fields
    if (raw.category) product.category = raw.category.trim();
    if (raw.description) product.description = raw.description.trim();
    if (raw.sku) product.sku = raw.sku.trim();
    if (raw.unit_of_measure) product.unit_of_measure = raw.unit_of_measure.trim();

    // Parse cost
    if (raw.cost) {
      const { price: costVal, valid } = parseNigerianPrice(raw.cost);
      if (valid) product.cost = costVal;
    }

    // Parse tags
    if (raw.tags) {
      product.tags = raw.tags.split(/[,;|]/).map((t: string) => t.trim()).filter(Boolean);
    }

    // Boost confidence for more fields
    if (product.name) product.confidence = Math.min(1, product.confidence + 0.1);
    if (product.category) product.confidence = Math.min(1, product.confidence + 0.05);
    if (product.sku) product.confidence = Math.min(1, product.confidence + 0.05);

    // Must have a name
    if (!product.name) {
      product.warnings.push('No product name found — product may be incomplete');
      product.confidence = 0.2;
    }

    products.push(product);
  }

  if (products.length === 0) {
    warnings.push('No products could be extracted from the image');
  }

  const avgConfidence =
    products.length > 0
      ? products.reduce((s, c) => s + c.confidence, 0) / products.length
      : 0;

  // Enforce limit (50 products per image)
  const ocrLimit = 50;
  if (products.length > ocrLimit) {
    warnings.push(
      `Limit reached: only the first ${ocrLimit} products were imported from this image. ` +
      `The image contained ${products.length} products.`
    );
    products.splice(ocrLimit);
  }

  return {
    products,
    rawText: parsed.rawText || content,
    confidence: Math.round(avgConfidence * 100) / 100,
    warnings,
  };
}

// ── Text Parsing for Products ───────────────────────────────

export async function processTextForProducts(
  content: string,
  accountId: string
): Promise<ProductOCRResult> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) {
    return { products: [], rawText: content, confidence: 0, warnings: ['No content to parse'] };
  }

  // Use AI to parse unstructured text into products
  const model = 'google/gemini-3.5-flash';

    // Phase 4: Fetch correction hints
  const textCorrectionHints = await buildCorrectionHints(accountId, 'products');

  const systemPrompt = `You are a product extraction specialist for Nigerian businesses. Parse the text and extract every product you can find.

Return ONLY valid JSON (no markdown fences) in this exact format:
{
  "products": [
    {
      "name": "Product name",
      "price": "Price as written or empty string",
      "category": "Category if apparent or empty string",
      "description": "Description if available or empty string",
      "sku": "SKU/code if visible or empty string",
      "unit_of_measure": "Unit if mentioned or empty string",
      "tags": "Comma-separated tags or empty string"
    }
  ]
}

Rules:
- Extract ALL products from the text
- Handle various formats: WhatsApp messages, notes, lists, tables
- Nigerian Naira prices may appear as ₦, N, NGN, or just numbers
- If text contains "per plate", "per kg", etc., capture as unit_of_measure
- Keep prices exactly as written`;

  const body = {
    model,
    messages: [
      { role: 'system', content: systemPrompt + (textCorrectionHints ? `\nIMPORTANT - Apply these correction patterns from past imports:\n${textCorrectionHints}` : '') },
      { role: 'user', content: `Extract all products from this text:\n\n${content}` },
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
      'X-Title': 'M4E CRM Product Text Import',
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
    feature: 'product_text_import',
    model,
    inputTokens: tokens.inputTokens,
    outputTokens: tokens.outputTokens,
    metadata: { source: 'product_text_paste' },
  });

  const responseContent = data.choices?.[0]?.message?.content || '';
  let parsed: { products: Array<Record<string, string>> };

  try {
    const cleaned = responseContent.replace(/^```(?:json)?\n?/m, '').replace(/\n?```$/m, '').trim();
    parsed = JSON.parse(cleaned);
  } catch {
    return {
      products: [],
      rawText: content,
      confidence: 0.2,
      warnings: ['Could not parse products from text. Try a clearer format.'],
    };
  }

  const warnings: string[] = [];
  const products: ParsedProduct[] = [];

  for (const raw of parsed.products || []) {
    const product: ParsedProduct = {
      name: (raw.name || '').trim(),
      price: 0,
      confidence: 0.6,
      warnings: [],
    };

    if (raw.price) {
      const { price, valid } = parseNigerianPrice(raw.price);
      product.price = price;
      if (!valid) {
        product.warnings.push(`Price "${raw.price}" could not be parsed`);
        product.confidence -= 0.1;
      } else {
        product.confidence = Math.min(1, product.confidence + 0.2);
      }
    }

    if (raw.category) product.category = raw.category.trim();
    if (raw.description) product.description = raw.description.trim();
    if (raw.sku) product.sku = raw.sku.trim();
    if (raw.unit_of_measure) product.unit_of_measure = raw.unit_of_measure.trim();
    if (raw.tags) {
      product.tags = raw.tags.split(/[,;|]/).map((t: string) => t.trim()).filter(Boolean);
    }

    if (product.name) product.confidence = Math.min(1, product.confidence + 0.1);

    if (!product.name) {
      product.warnings.push('No product name found');
      product.confidence = 0.2;
    }

    products.push(product);
  }

  if (products.length === 0) {
    warnings.push('No products could be extracted from the text');
  }

  // Enforce limit
  const textLimit = 200;
  if (products.length > textLimit) {
    warnings.push(
      `Limit reached: only the first ${textLimit} products were imported. ` +
      `Your text contained ${products.length} products.`
    );
    products.splice(textLimit);
  }

  const avgConfidence =
    products.length > 0
      ? products.reduce((s, c) => s + c.confidence, 0) / products.length
      : 0;

  return {
    products,
    rawText: content,
    confidence: Math.round(avgConfidence * 100) / 100,
    warnings,
  };
}
