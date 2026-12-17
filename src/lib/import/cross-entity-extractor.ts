// ============================================================
// Cross-Entity Extractor (G8)
//
// When a document contains multiple data types (e.g. invoices,
// receipts), extract contacts, products, AND inventory from
// the same document in a single AI call.
// ============================================================

import { trackAIUsage, extractTokensFromResponse } from '@/lib/ai/usage-tracker';
import type { ExtractedContact } from '@/lib/import/ocr-processor';
import type { ParsedProduct } from '@/lib/import/product-ocr-processor';
import type { ParsedInventoryItem } from '@/lib/import/inventory-ocr-processor';

// ── Types ────────────────────────────────────────────────────

export interface CrossEntityResult {
  contacts: ExtractedContact[];
  products: ParsedProduct[];
  inventory: ParsedInventoryItem[];
  documentType: string;
  rawText: string;
  confidence: number;
  warnings: string[];
}

// ── Main extractor ──────────────────────────────────────────

export async function extractAllEntities(opts: {
  imageBase64: string;
  mimeType: string;
  accountId: string;
}): Promise<CrossEntityResult> {
  const { imageBase64, mimeType, accountId } = opts;
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const model = 'google/gemini-3.5-flash';
  const dataUrl = `data:${mimeType};base64,${imageBase64}`;

  const systemPrompt = `You are a comprehensive business document extraction specialist for Nigerian businesses.
Analyse the image and extract ALL types of business data present.

Return ONLY valid JSON (no markdown fences) in this exact format:
{
  "documentType": "invoice|receipt|mixed|contacts|products|inventory",
  "contacts": [
    {
      "name": "Full Name or empty string",
      "phone": "Phone number as written or empty string",
      "email": "Email or empty string",
      "address": "Address or empty string",
      "notes": "Role, company, relationship (e.g. 'Supplier', 'Customer') or empty string"
    }
  ],
  "products": [
    {
      "name": "Product name",
      "price": 0,
      "category": "Category or empty string",
      "description": "Description or empty string",
      "sku": "SKU/code or empty string",
      "unit_of_measure": "Unit or empty string",
      "tags": []
    }
  ],
  "inventory": [
    {
      "product_identifier": "Product name or SKU as written",
      "sku": "SKU/code or empty string",
      "location_name": "Location/warehouse or 'Main'",
      "quantity": 0,
      "unit_cost": 0,
      "reorder_point": 0,
      "notes": "Batch, expiry, condition notes or empty string"
    }
  ],
  "rawText": "All readable text from the document"
}

EXTRACTION RULES:
- For INVOICES: extract the customer/vendor as a contact, line items as products, quantities as inventory
- For RECEIPTS: extract the business/customer as contacts, purchased items as products with prices
- For mixed documents: extract everything you can identify
- Prices should be numbers (strip currency symbols). Nigerian Naira (₦/N/NGN) → just the number
- Phone numbers: keep exactly as written (we normalise later)
- If a section has no data, return an empty array []
- For inventory: if quantity is visible, extract it; if not, skip inventory
- contacts.notes should indicate the relationship (Customer, Supplier, Vendor, etc.)
- products.tags can include source info like ["from-invoice", "imported"]`;

  const body = {
    model,
    messages: [
      { role: 'system' as const, content: systemPrompt },
      {
        role: 'user' as const,
        content: [
          { type: 'text' as const, text: 'Extract all contacts, products, and inventory data from this document.' },
          { type: 'image_url' as const, image_url: { url: dataUrl } },
        ],
      },
    ],
    temperature: 0.1,
    max_tokens: 8192,
  };

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://crm.marketing4effect.com',
      'X-Title': 'M4E CRM Cross-Entity Extractor',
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
    feature: 'cross_entity_extraction',
    model,
    inputTokens: tokens.inputTokens,
    outputTokens: tokens.outputTokens,
    metadata: { source: 'cross_entity', mimeType },
  }).catch(() => { /* non-blocking */ });

  const raw = data?.choices?.[0]?.message?.content || '';
  const cleaned = raw.replace(/```(?:json)?\s*/g, '').replace(/```/g, '').trim();

  try {
    const parsed = JSON.parse(cleaned);
    const warnings: string[] = [];

    // Normalise contacts
    const contacts: ExtractedContact[] = (parsed.contacts || []).map(
      (c: Record<string, unknown>) => ({
        name: String(c.name || ''),
        phone: String(c.phone || ''),
        email: String(c.email || ''),
        address: String(c.address || ''),
        notes: String(c.notes || ''),
        confidence: 0.75,
        warnings: [] as string[],
      }),
    );

    // Normalise products
    const products: ParsedProduct[] = (parsed.products || []).map(
      (p: Record<string, unknown>) => ({
        name: String(p.name || ''),
        price: Number(p.price) || 0,
        category: p.category ? String(p.category) : undefined,
        description: p.description ? String(p.description) : undefined,
        sku: p.sku ? String(p.sku) : undefined,
        unit_of_measure: p.unit_of_measure ? String(p.unit_of_measure) : undefined,
        tags: Array.isArray(p.tags) ? p.tags.map(String) : [],
        confidence: 0.75,
        warnings: [] as string[],
      }),
    );

    // Normalise inventory
    const inventory: ParsedInventoryItem[] = (parsed.inventory || []).map(
      (inv: Record<string, unknown>) => ({
        product_identifier: String(inv.product_identifier || ''),
        
        location_name: String(inv.location_name || 'Main'),
        quantity: Number(inv.quantity) || 0,
        unit_of_measure: inv.unit_of_measure ? String(inv.unit_of_measure) : undefined,
        reorder_point: inv.reorder_point ? Number(inv.reorder_point) : null,
        notes: inv.notes ? String(inv.notes) : undefined,
        confidence: 0.7,
        warnings: [] as string[],
      }),
    );

    if (contacts.length === 0 && products.length === 0 && inventory.length === 0) {
      warnings.push('No data could be extracted from this document.');
    }

    return {
      contacts,
      products,
      inventory,
      documentType: String(parsed.documentType || 'unknown'),
      rawText: String(parsed.rawText || ''),
      confidence: 0.75,
      warnings,
    };
  } catch {
    return {
      contacts: [],
      products: [],
      inventory: [],
      documentType: 'unknown',
      rawText: raw,
      confidence: 0.2,
      warnings: [`Failed to parse AI response: ${raw.slice(0, 200)}`],
    };
  }
}
