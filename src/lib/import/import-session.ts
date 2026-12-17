// ============================================================
// Import Session Manager
//
// Manages import sessions stored in the import_sessions table.
// States: collecting → previewing → confirmed → cancelled → expired
// Uses supabase admin client (service role) like the webhook does.
//
// Supports three entity types: contacts, products, inventory.
// ============================================================

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { ExtractedContact } from '@/lib/import/ocr-processor';
import type { ParsedProduct } from '@/lib/import/product-ocr-processor';
import type { ParsedInventoryItem } from '@/lib/import/inventory-ocr-processor';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';

// ── Admin Client (singleton, same pattern as webhook) ───────

let _adminClient: SupabaseClient | null = null;
function supabaseAdmin(): SupabaseClient {
  if (!_adminClient) {
    _adminClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );
  }
  return _adminClient;
}

// ── Types ────────────────────────────────────────────────────

export type ImportEntityType = 'contacts' | 'products' | 'inventory';

export type ImportSessionStatus =
  | 'collecting'
  | 'previewing'
  | 'confirmed'
  | 'cancelled'
  | 'expired';

export interface ImportSession {
  id: string;
  account_id: string;
  conversation_id: string | null;
  contact_id: string | null;
  channel: string;
  status: ImportSessionStatus;
  entity_type: ImportEntityType;
  collected_contacts: ExtractedContact[];
  collected_products: ParsedProduct[];
  collected_inventory: ParsedInventoryItem[];
  validation_summary: ValidationSummary | null;
  source_types: string[];
  created_at: string;
  updated_at: string;
  expires_at: string;
}

export interface ValidationSummary {
  total: number;
  valid: number;
  duplicates: number;
  invalid: number;
  byConfidence: {
    high: number;   // >= 0.8
    medium: number; // >= 0.5
    low: number;    // < 0.5
  };
}

// ── Session Functions ───────────────────────────────────────

/**
 * Find an active (non-expired, non-cancelled, non-confirmed) import session
 * for the given account and conversation.
 */
export async function getActiveSession(
  accountId: string,
  conversationId: string
): Promise<ImportSession | null> {
  const { data, error } = await supabaseAdmin()
    .from('import_sessions')
    .select('*')
    .eq('account_id', accountId)
    .eq('conversation_id', conversationId)
    .in('status', ['collecting', 'previewing'])
    .gt('expires_at', new Date().toISOString())
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error('[import-session] getActiveSession error:', error);
    return null;
  }

  // Ensure defaults for backward compatibility
  if (data) {
    data.entity_type = data.entity_type || 'contacts';
    data.collected_products = data.collected_products || [];
    data.collected_inventory = data.collected_inventory || [];
    data.collected_contacts = data.collected_contacts || [];
  }

  return data as ImportSession | null;
}

/**
 * Create a new import session.
 */
export async function createSession(
  accountId: string,
  conversationId: string,
  contactId: string,
  channel: string = 'whatsapp',
  entityType: ImportEntityType = 'contacts'
): Promise<ImportSession | null> {
  const { data, error } = await supabaseAdmin()
    .from('import_sessions')
    .insert({
      account_id: accountId,
      conversation_id: conversationId,
      contact_id: contactId,
      channel,
      status: 'collecting',
      entity_type: entityType,
      collected_contacts: [],
      collected_products: [],
      collected_inventory: [],
      source_types: [],
    })
    .select()
    .single();

  if (error) {
    console.error('[import-session] createSession error:', error);
    return null;
  }

  return data as ImportSession;
}

// ── Helper: get session max for entity type ─────────────────

function getMaxPerSession(entityType: ImportEntityType): number {
  switch (entityType) {
    case 'products': return IMPORT_LIMITS.session.maxProductsPerSession;
    case 'inventory': return IMPORT_LIMITS.session.maxInventoryPerSession;
    default: return IMPORT_LIMITS.session.maxContactsPerSession;
  }
}

function getEntityLabel(entityType: ImportEntityType): string {
  switch (entityType) {
    case 'products': return 'products';
    case 'inventory': return 'stock entries';
    default: return 'contacts';
  }
}

// ── Add Items (generic helper) ──────────────────────────────

interface AddItemsResult {
  total: number;
  warning?: string;
  truncated?: boolean;
}

async function addItemsGeneric<T>(
  sessionId: string,
  items: T[],
  sourceType: string,
  columnName: string,
  entityType: ImportEntityType
): Promise<AddItemsResult | null> {
  const { data: session, error: fetchErr } = await supabaseAdmin()
    .from('import_sessions')
    .select(`${columnName}, source_types`)
    .eq('id', sessionId)
    .single();

  if (fetchErr || !session) {
    console.error(`[import-session] addItems(${columnName}) fetch error:`, fetchErr);
    return null;
  }

  const existing: T[] = (session as Record<string, unknown>)[columnName] as T[] || [];
  const maxPerSession = getMaxPerSession(entityType);
  const label = getEntityLabel(entityType);
  const currentCount = existing.length;
  let warning: string | undefined;
  let truncated = false;

  // Enforce session limit
  if (currentCount >= maxPerSession) {
    return {
      total: currentCount,
      warning: `Session limit reached (${maxPerSession.toLocaleString()} ${label}). ` +
        `Confirm the current batch, then start a new import session for more.`,
      truncated: true,
    };
  }

  let itemsToAdd = items;
  const remaining = maxPerSession - currentCount;
  if (items.length > remaining) {
    itemsToAdd = items.slice(0, remaining);
    warning = `Session limit: only ${remaining.toLocaleString()} of ${items.length.toLocaleString()} ${label} were added. ` +
      `Session now has ${maxPerSession.toLocaleString()} ${label} (maximum). ` +
      `Confirm this batch, then start a new session for the rest.`;
    truncated = true;
  }

  const merged = [...existing, ...itemsToAdd];
  const sources: string[] = session.source_types || [];
  if (!sources.includes(sourceType)) {
    sources.push(sourceType);
  }

  const { error: updateErr } = await supabaseAdmin()
    .from('import_sessions')
    .update({
      [columnName]: merged,
      source_types: sources,
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId);

  if (updateErr) {
    console.error(`[import-session] addItems(${columnName}) update error:`, updateErr);
    return null;
  }

  return { total: merged.length, warning, truncated };
}

/**
 * Append contacts to an existing session.
 */
export async function addContacts(
  sessionId: string,
  contacts: ExtractedContact[],
  sourceType: string
): Promise<AddItemsResult | null> {
  return addItemsGeneric(sessionId, contacts, sourceType, 'collected_contacts', 'contacts');
}

/**
 * Append products to an existing session.
 */
export async function addProducts(
  sessionId: string,
  products: ParsedProduct[],
  sourceType: string
): Promise<AddItemsResult | null> {
  return addItemsGeneric(sessionId, products, sourceType, 'collected_products', 'products');
}

/**
 * Append inventory items to an existing session.
 */
export async function addInventory(
  sessionId: string,
  items: ParsedInventoryItem[],
  sourceType: string
): Promise<AddItemsResult | null> {
  return addItemsGeneric(sessionId, items, sourceType, 'collected_inventory', 'inventory');
}

// ── Preview Generation ──────────────────────────────────────

/**
 * Generate a validation summary for the session.
 * Routes to the correct preview logic based on entity_type.
 */
export async function generatePreview(
  sessionId: string
): Promise<ValidationSummary | null> {
  const { data: session, error } = await supabaseAdmin()
    .from('import_sessions')
    .select('entity_type, collected_contacts, collected_products, collected_inventory')
    .eq('id', sessionId)
    .single();

  if (error || !session) {
    console.error('[import-session] generatePreview error:', error);
    return null;
  }

  const entityType: ImportEntityType = session.entity_type || 'contacts';
  let summary: ValidationSummary;

  switch (entityType) {
    case 'products':
      summary = generateProductPreview(session.collected_products || []);
      break;
    case 'inventory':
      summary = generateInventoryPreview(session.collected_inventory || []);
      break;
    default:
      summary = generateContactPreview(session.collected_contacts || []);
      break;
  }

  // Update session with summary and move to previewing
  await supabaseAdmin()
    .from('import_sessions')
    .update({
      validation_summary: summary,
      status: 'previewing',
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId);

  return summary;
}

function generateContactPreview(contacts: ExtractedContact[]): ValidationSummary {
  const phoneSet = new Set<string>();
  let duplicates = 0;
  let valid = 0;
  let invalid = 0;
  let high = 0;
  let medium = 0;
  let low = 0;

  for (const c of contacts) {
    if (c.confidence >= 0.8) high++;
    else if (c.confidence >= 0.5) medium++;
    else low++;

    if (!c.phone && !c.email) {
      invalid++;
      continue;
    }

    if (c.phone) {
      if (phoneSet.has(c.phone)) {
        duplicates++;
        continue;
      }
      phoneSet.add(c.phone);
    }

    valid++;
  }

  return {
    total: contacts.length,
    valid,
    duplicates,
    invalid,
    byConfidence: { high, medium, low },
  };
}

function generateProductPreview(products: ParsedProduct[]): ValidationSummary {
  const nameSet = new Set<string>();
  let duplicates = 0;
  let valid = 0;
  let invalid = 0;
  let high = 0;
  let medium = 0;
  let low = 0;

  for (const p of products) {
    if (p.confidence >= 0.8) high++;
    else if (p.confidence >= 0.5) medium++;
    else low++;

    // A product needs at least a name to be valid
    if (!p.name || !p.name.trim()) {
      invalid++;
      continue;
    }

    // Check duplicates by normalized name + SKU
    const key = (p.sku || p.name).toLowerCase().trim();
    if (nameSet.has(key)) {
      duplicates++;
      continue;
    }
    nameSet.add(key);

    valid++;
  }

  return {
    total: products.length,
    valid,
    duplicates,
    invalid,
    byConfidence: { high, medium, low },
  };
}

function generateInventoryPreview(items: ParsedInventoryItem[]): ValidationSummary {
  const keySet = new Set<string>();
  let duplicates = 0;
  let valid = 0;
  let invalid = 0;
  let high = 0;
  let medium = 0;
  let low = 0;

  for (const item of items) {
    if (item.confidence >= 0.8) high++;
    else if (item.confidence >= 0.5) medium++;
    else low++;

    // An inventory entry needs product_identifier and quantity
    if (!item.product_identifier || !item.product_identifier.trim() || item.quantity == null) {
      invalid++;
      continue;
    }

    // Check duplicates by product + location
    const key = `${item.product_identifier.toLowerCase().trim()}|${(item.location_name || '').toLowerCase().trim()}`;
    if (keySet.has(key)) {
      duplicates++;
      continue;
    }
    keySet.add(key);

    valid++;
  }

  return {
    total: items.length,
    valid,
    duplicates,
    invalid,
    byConfidence: { high, medium, low },
  };
}

/**
 * Mark session as confirmed.
 */
export async function confirmSession(
  sessionId: string
): Promise<boolean> {
  const { error } = await supabaseAdmin()
    .from('import_sessions')
    .update({
      status: 'confirmed',
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId);

  if (error) {
    console.error('[import-session] confirmSession error:', error);
    return false;
  }
  return true;
}

/**
 * Mark session as cancelled.
 */
export async function cancelSession(
  sessionId: string
): Promise<boolean> {
  const { error } = await supabaseAdmin()
    .from('import_sessions')
    .update({
      status: 'cancelled',
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId);

  if (error) {
    console.error('[import-session] cancelSession error:', error);
    return false;
  }
  return true;
}

/**
 * Expire all stale sessions past their expires_at.
 */
export async function expireStale(): Promise<number> {
  const { data, error } = await supabaseAdmin()
    .from('import_sessions')
    .update({
      status: 'expired',
      updated_at: new Date().toISOString(),
    })
    .in('status', ['collecting', 'previewing'])
    .lt('expires_at', new Date().toISOString())
    .select('id');

  if (error) {
    console.error('[import-session] expireStale error:', error);
    return 0;
  }

  return data?.length || 0;
}
