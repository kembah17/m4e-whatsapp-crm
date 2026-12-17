// ============================================================
// Document Auto-Classifier (G7)
//
// Analyzes uploaded files BEFORE processing to determine what
// data type(s) they contain. Uses AI vision for images/PDFs
// and programmatic analysis for CSV/Excel/text.
// ============================================================

import { trackAIUsage, extractTokensFromResponse } from '@/lib/ai/usage-tracker';

// ── Types ────────────────────────────────────────────────────

export type ClassifiableEntityType = 'contacts' | 'products' | 'inventory';

export type DocumentClassification =
  | ClassifiableEntityType
  | 'invoice'
  | 'receipt'
  | 'unknown';

export interface ClassificationResult {
  primaryType: DocumentClassification;
  secondaryTypes: ClassifiableEntityType[];
  confidence: number; // 0–1
  reasoning: string;
}

// ── Header-based classification (CSV/Excel) ─────────────────

const CONTACT_HEADERS = new Set([
  'name', 'full name', 'first name', 'last name', 'firstname', 'lastname',
  'phone', 'phone number', 'mobile', 'telephone', 'tel', 'cell',
  'email', 'email address', 'e-mail',
  'address', 'city', 'state', 'country',
  'company', 'organization', 'organisation',
  'whatsapp', 'wa number',
]);

const PRODUCT_HEADERS = new Set([
  'product', 'product name', 'item', 'item name',
  'price', 'unit price', 'selling price', 'cost price', 'cost',
  'sku', 'barcode', 'upc',
  'category', 'brand', 'manufacturer',
  'description', 'product description',
  'image', 'image url', 'photo',
  'unit', 'unit of measure', 'uom',
]);

const INVENTORY_HEADERS = new Set([
  'quantity', 'qty', 'stock', 'stock level', 'stock quantity',
  'location', 'warehouse', 'store', 'branch',
  'reorder', 'reorder point', 'reorder level',
  'min stock', 'max stock', 'minimum', 'maximum',
  'batch', 'lot', 'lot number', 'batch number',
  'expiry', 'expiry date', 'expiration',
]);

function scoreHeaders(headers: string[], targetSet: Set<string>): number {
  if (headers.length === 0) return 0;
  const normalised = headers.map(h => h.toLowerCase().trim());
  const matches = normalised.filter(h => targetSet.has(h)).length;
  return matches / Math.max(headers.length, 1);
}

export function classifyByHeaders(headers: string[]): ClassificationResult {
  const contactScore = scoreHeaders(headers, CONTACT_HEADERS);
  const productScore = scoreHeaders(headers, PRODUCT_HEADERS);
  const inventoryScore = scoreHeaders(headers, INVENTORY_HEADERS);

  const scores: { type: ClassifiableEntityType; score: number }[] = [
    { type: 'contacts', score: contactScore },
    { type: 'products', score: productScore },
    { type: 'inventory', score: inventoryScore },
  ];

  scores.sort((a, b) => b.score - a.score);

  const best = scores[0];
  const secondaryTypes = scores
    .slice(1)
    .filter(s => s.score > 0.15)
    .map(s => s.type);

  if (best.score < 0.1) {
    return {
      primaryType: 'unknown',
      secondaryTypes: [],
      confidence: 0.3,
      reasoning: `No recognisable headers found. Headers: ${headers.slice(0, 8).join(', ')}`,
    };
  }

  return {
    primaryType: best.type,
    secondaryTypes,
    confidence: Math.min(best.score * 1.5, 0.95),
    reasoning: `Header analysis: ${best.type} (${(best.score * 100).toFixed(0)}% match). Headers: ${headers.slice(0, 8).join(', ')}`,
  };
}

// ── Text content classification ─────────────────────────────

export function classifyByTextContent(text: string): ClassificationResult {
  const lower = text.toLowerCase();

  // Try to detect if first line looks like headers
  const firstLine = text.split('\n')[0] || '';
  const possibleHeaders = firstLine.split(/[,\t|;]/).map(h => h.trim()).filter(Boolean);
  if (possibleHeaders.length >= 2) {
    const headerResult = classifyByHeaders(possibleHeaders);
    if (headerResult.primaryType !== 'unknown') {
      return headerResult;
    }
  }

  // Keyword frequency analysis
  const contactKeywords = ['phone', 'email', 'name', 'address', 'mobile', 'whatsapp', 'contact'];
  const productKeywords = ['price', 'product', 'sku', 'category', 'brand', 'naira', '₦', 'cost'];
  const inventoryKeywords = ['stock', 'quantity', 'qty', 'warehouse', 'location', 'reorder', 'batch'];

  const countKeywords = (keywords: string[]) =>
    keywords.reduce((sum, kw) => sum + (lower.split(kw).length - 1), 0);

  const contactCount = countKeywords(contactKeywords);
  const productCount = countKeywords(productKeywords);
  const inventoryCount = countKeywords(inventoryKeywords);
  const total = contactCount + productCount + inventoryCount;

  if (total === 0) {
    return {
      primaryType: 'unknown',
      secondaryTypes: [],
      confidence: 0.2,
      reasoning: 'No recognisable keywords found in text content.',
    };
  }

  const scores: { type: ClassifiableEntityType; count: number }[] = [
    { type: 'contacts', count: contactCount },
    { type: 'products', count: productCount },
    { type: 'inventory', count: inventoryCount },
  ];
  scores.sort((a, b) => b.count - a.count);

  const best = scores[0];
  const secondaryTypes = scores
    .slice(1)
    .filter(s => s.count > 0 && s.count / total > 0.2)
    .map(s => s.type);

  return {
    primaryType: best.type,
    secondaryTypes,
    confidence: Math.min((best.count / total) * 0.9, 0.85),
    reasoning: `Keyword analysis: contacts=${contactCount}, products=${productCount}, inventory=${inventoryCount}`,
  };
}

// ── AI Vision classification (images/PDFs) ──────────────────

export async function classifyByVision(
  imageBase64: string,
  mimeType: string,
  accountId: string,
): Promise<ClassificationResult> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const model = 'google/gemini-3.5-flash';
  const dataUrl = `data:${mimeType};base64,${imageBase64}`;

  const systemPrompt = `You are a document classification specialist. Analyse the image and determine what type of business data it contains.

Classify the document into ONE primary type:
- "contacts" — customer lists, phone directories, business cards, address books
- "products" — product catalogs, price lists, menus, product sheets
- "inventory" — stock lists, warehouse reports, inventory counts
- "invoice" — invoices containing both customer info AND product/item details
- "receipt" — receipts containing both customer info AND purchased items
- "unknown" — cannot determine the data type

Also identify any secondary data types present.

Return ONLY valid JSON (no markdown fences):
{
  "primaryType": "contacts|products|inventory|invoice|receipt|unknown",
  "secondaryTypes": ["contacts", "products"],
  "confidence": 0.85,
  "reasoning": "Brief explanation of why this classification was chosen"
}

Rules:
- "invoice" and "receipt" are mixed types containing multiple entity types
- secondaryTypes should list the extractable entity types (contacts, products, inventory)
- confidence should be 0-1 reflecting how certain you are
- For invoices: secondaryTypes typically includes ["contacts", "products"]
- For receipts: secondaryTypes typically includes ["contacts", "products"]`;

  const body = {
    model,
    messages: [
      { role: 'system' as const, content: systemPrompt },
      {
        role: 'user' as const,
        content: [
          { type: 'text' as const, text: 'Classify this document. What type of business data does it contain?' },
          { type: 'image_url' as const, image_url: { url: dataUrl } },
        ],
      },
    ],
    temperature: 0.1,
    max_tokens: 512,
  };

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://crm.marketing4effect.com',
      'X-Title': 'M4E CRM Document Classifier',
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
    feature: 'document_classification',
    model,
    inputTokens: tokens.inputTokens,
    outputTokens: tokens.outputTokens,
    metadata: { source: 'vision_classify', mimeType },
  }).catch(() => { /* non-blocking */ });

  const raw = data?.choices?.[0]?.message?.content || '';
  const cleaned = raw.replace(/```(?:json)?\s*/g, '').replace(/```/g, '').trim();

  try {
    const parsed = JSON.parse(cleaned) as ClassificationResult;
    return {
      primaryType: parsed.primaryType || 'unknown',
      secondaryTypes: Array.isArray(parsed.secondaryTypes) ? parsed.secondaryTypes : [],
      confidence: typeof parsed.confidence === 'number' ? parsed.confidence : 0.5,
      reasoning: parsed.reasoning || 'AI classification completed.',
    };
  } catch {
    return {
      primaryType: 'unknown',
      secondaryTypes: [],
      confidence: 0.3,
      reasoning: `AI returned unparseable response: ${raw.slice(0, 200)}`,
    };
  }
}

// ── Main classifier entry point ─────────────────────────────

export async function classifyDocument(opts: {
  imageBase64?: string;
  mimeType?: string;
  text?: string;
  headers?: string[];
  accountId: string;
}): Promise<ClassificationResult> {
  const { imageBase64, mimeType, text, headers, accountId } = opts;

  // Priority 1: explicit headers
  if (headers && headers.length > 0) {
    return classifyByHeaders(headers);
  }

  // Priority 2: text content
  if (text) {
    return classifyByTextContent(text);
  }

  // Priority 3: image/PDF via AI vision
  if (imageBase64 && mimeType) {
    return classifyByVision(imageBase64, mimeType, accountId);
  }

  return {
    primaryType: 'unknown',
    secondaryTypes: [],
    confidence: 0,
    reasoning: 'No input provided for classification.',
  };
}
