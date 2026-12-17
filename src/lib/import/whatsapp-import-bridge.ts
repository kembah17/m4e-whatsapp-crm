// ============================================================
// WhatsApp Import Bridge
//
// Main orchestrator for importing contacts, products, and
// inventory via WhatsApp. Routes incoming messages to
// appropriate parsers, manages import sessions, and handles
// the confirmation flow.
// ============================================================

import { sendTextMessage } from '@/lib/whatsapp/meta-api';
import { getMediaUrl, downloadMedia } from '@/lib/whatsapp/meta-api';
import type { ExtractedContact } from '@/lib/import/ocr-processor';
import { processSpreadsheetText, processImageForContacts, normalizeNigerianPhone } from '@/lib/import/ocr-processor';
import { parseContactCards, type WhatsAppContactCard } from '@/lib/import/contact-card-parser';
import { processDocument } from '@/lib/import/document-processor';
import type { ParsedProduct } from '@/lib/import/product-ocr-processor';
import { processImageForProducts, processTextForProducts } from '@/lib/import/product-ocr-processor';
import type { ParsedInventoryItem } from '@/lib/import/inventory-ocr-processor';
import { processImageForInventory, processTextForInventory } from '@/lib/import/inventory-ocr-processor';
import { parseProductExcel } from '@/lib/import/product-excel-parser';
import { parseInventoryExcel } from '@/lib/import/inventory-excel-parser';
import {
  getActiveSession,
  createSession,
  addContacts,
  addProducts,
  addInventory,
  generatePreview,
  confirmSession,
  cancelSession,
  type ImportSession,
  type ImportEntityType,
  type ValidationSummary,
} from '@/lib/import/import-session';
import { createClient } from '@supabase/supabase-js';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';

// ── Admin Client (singleton) ────────────────────────────────

let _adminClient: ReturnType<typeof createClient> | null = null;
function supabaseAdmin() {
  if (!_adminClient) {
    _adminClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );
  }
  return _adminClient;
}

// ── Types ────────────────────────────────────────────────────

interface WhatsAppMessage {
  id: string;
  from: string;
  timestamp: string;
  type: string;
  text?: { body: string };
  image?: { id: string; mime_type: string; caption?: string };
  document?: { id: string; mime_type: string; filename?: string; caption?: string };
  audio?: { id: string; mime_type: string };
  contacts?: WhatsAppContactCard[];
  [key: string]: unknown;
}

export interface HandleImportParams {
  accountId: string;
  conversationId: string;
  contactId: string;
  message: WhatsAppMessage;
  accessToken: string;
  phoneNumberId: string;
  senderPhone: string;
}

// ── Import Trigger Detection ────────────────────────────────

const CONTACT_IMPORT_KEYWORDS = [
  'import',
  'import contacts',
  'add contacts',
  'upload contacts',
  'bulk import',
  'import list',
];

const PRODUCT_IMPORT_KEYWORDS = [
  'import products',
  'add products',
  'upload products',
  'price list',
  'product list',
  'menu',
  'catalog',
  'catalogue',
  'import menu',
  'upload menu',
  'add menu',
];

const INVENTORY_IMPORT_KEYWORDS = [
  'import stock',
  'import inventory',
  'add stock',
  'stock update',
  'stock count',
  'upload stock',
  'inventory update',
  'warehouse update',
];

function matchesKeywords(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase().trim();
  return keywords.some((kw) => lower === kw || lower.startsWith(kw + ' '));
}

/** Detect if text triggers a contact import. */
export function isImportTrigger(text: string): boolean {
  return matchesKeywords(text, CONTACT_IMPORT_KEYWORDS);
}

/** Detect if text triggers a product import. */
export function isProductImportTrigger(text: string): boolean {
  return matchesKeywords(text, PRODUCT_IMPORT_KEYWORDS);
}

/** Detect if text triggers an inventory import. */
export function isInventoryImportTrigger(text: string): boolean {
  return matchesKeywords(text, INVENTORY_IMPORT_KEYWORDS);
}

/** Detect any import trigger and return the entity type. */
function detectImportTrigger(text: string): ImportEntityType | null {
  // Check product/inventory first (more specific) before contacts (generic "import")
  if (isProductImportTrigger(text)) return 'products';
  if (isInventoryImportTrigger(text)) return 'inventory';
  if (isImportTrigger(text)) return 'contacts';
  return null;
}

// ── Confirmation Commands ───────────────────────────────────

const CONFIRM_COMMANDS = ['yes', 'confirm', 'ok', 'proceed', 'go', 'save', 'done'];
const CANCEL_COMMANDS = ['no', 'cancel', 'stop', 'abort', 'exit', 'quit'];
const ADD_MORE_COMMANDS = ['more', 'add more', 'continue', 'another'];

function isConfirmCommand(text: string): boolean {
  return CONFIRM_COMMANDS.includes(text.toLowerCase().trim());
}

function isCancelCommand(text: string): boolean {
  return CANCEL_COMMANDS.includes(text.toLowerCase().trim());
}

function isAddMoreCommand(text: string): boolean {
  return ADD_MORE_COMMANDS.some((cmd) => text.toLowerCase().trim().startsWith(cmd));
}

// ── Reply Helper ────────────────────────────────────────────

async function reply(
  phoneNumberId: string,
  accessToken: string,
  to: string,
  text: string
): Promise<void> {
  try {
    await sendTextMessage({ phoneNumberId, accessToken, to, text });
  } catch (err) {
    console.error('[import-bridge] reply error:', err);
  }
}

// ── Entity Labels ───────────────────────────────────────────

function entityLabel(type: ImportEntityType, plural = true): string {
  switch (type) {
    case 'products': return plural ? 'products' : 'product';
    case 'inventory': return plural ? 'stock entries' : 'stock entry';
    default: return plural ? 'contacts' : 'contact';
  }
}

// ── Welcome Messages ────────────────────────────────────────

function getWelcomeMessage(entityType: ImportEntityType): string {
  switch (entityType) {
    case 'products':
      return (
        `\u{1F4E5} *Product Import Mode Active!*\n\n` +
        `Send me your products in any format:\n` +
        `\u{1F4F8} Photo of price list/menu (up to 50 products)\n` +
        `\u{1F4CE} Excel/CSV file (up to 500 products)\n` +
        `\u{270D} Type product names & prices (up to 200 per message)\n\n` +
        `You can send multiple messages. I\u2019ll collect them all.\n` +
        `When done, I\u2019ll show a preview for you to confirm.\n\n` +
        `Type *DONE* when finished or *CANCEL* to stop.`
      );
    case 'inventory':
      return (
        `\u{1F4E5} *Stock Import Mode Active!*\n\n` +
        `Send me your stock data in any format:\n` +
        `\u{1F4F8} Photo of stock sheet (up to 100 entries)\n` +
        `\u{1F4CE} Excel/CSV file (up to 2,000 entries)\n` +
        `\u{270D} Type stock levels (up to 500 per message)\n\n` +
        `You can send multiple messages. I\u2019ll collect them all.\n` +
        `When done, I\u2019ll show a preview for you to confirm.\n\n` +
        `Type *DONE* when finished or *CANCEL* to stop.`
      );
    default:
      return (
        `\u{1F4E5} *Import Mode Active!*\n\n` +
        `Send me your contacts in any format:\n` +
        `\u{1F464} Contact cards (up to 20 per message)\n` +
        `\u{1F4CE} VCF file (up to 5,000 contacts)\n` +
        `\u{1F4CA} Excel/CSV file (up to 10,000 contacts)\n` +
        `\u{1F4F8} Photo of a list (up to 50 contacts)\n` +
        `\u{270D} Type names & numbers (up to 100 per message)\n\n` +
        `You can send multiple messages. I\u2019ll collect them all.\n` +
        `When done, I\u2019ll show a preview for you to confirm.\n\n` +
        `Type *DONE* when finished or *CANCEL* to stop.`
      );
  }
}

// ── Bulk Import: Contacts ───────────────────────────────────

async function bulkImportContacts(
  session: ImportSession,
  accountId: string
): Promise<{ imported: number; skipped: number; errors: string[] }> {
  const contacts: ExtractedContact[] = session.collected_contacts || [];
  let imported = 0;
  let skipped = 0;
  const errors: string[] = [];
  const phoneSet = new Set<string>();

  for (const c of contacts) {
    try {
      if (!c.phone && !c.email) {
        skipped++;
        continue;
      }

      if (c.phone && phoneSet.has(c.phone)) {
        skipped++;
        continue;
      }
      if (c.phone) phoneSet.add(c.phone);

      if (c.phone) {
        const { data: existing } = await supabaseAdmin()
          .from('contacts')
          .select('id')
          .eq('account_id', accountId)
          .eq('phone', c.phone)
          .maybeSingle();

        if (existing) {
          skipped++;
          continue;
        }
      }

      const { error: insertErr } = await supabaseAdmin()
        .from('contacts')
        .insert({
          account_id: accountId,
          name: c.name || 'Imported Contact',
          phone: c.phone || null,
          email: c.email || null,
          address: c.address || null,
          notes: c.notes || null,
          status: 'active',
          tags: ['imported', `import-${new Date().toISOString().slice(0, 10)}`],
        });

      if (insertErr) {
        errors.push(`Failed to import ${c.name || c.phone}: ${insertErr.message}`);
      } else {
        imported++;
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`Error importing ${c.name || c.phone}: ${msg}`);
    }
  }

  return { imported, skipped, errors };
}

// ── Bulk Import: Products ───────────────────────────────────

async function bulkImportProducts(
  session: ImportSession,
  accountId: string
): Promise<{ imported: number; skipped: number; errors: string[] }> {
  const products: ParsedProduct[] = session.collected_products || [];
  let imported = 0;
  let skipped = 0;
  const errors: string[] = [];
  const nameSet = new Set<string>();

  for (const p of products) {
    try {
      // Skip products without a name
      if (!p.name || !p.name.trim()) {
        skipped++;
        continue;
      }

      // Skip duplicates within this batch
      const key = (p.sku || p.name).toLowerCase().trim();
      if (nameSet.has(key)) {
        skipped++;
        continue;
      }
      nameSet.add(key);

      // Check if product already exists in DB by name or SKU
      let existingQuery = supabaseAdmin()
        .from('products')
        .select('id')
        .eq('account_id', accountId);

      if (p.sku) {
        // Check by SKU first (more specific)
        existingQuery = existingQuery.eq('sku', p.sku);
      } else {
        // Fall back to name match (case-insensitive via ilike)
        existingQuery = existingQuery.ilike('name', p.name.trim());
      }

      const { data: existing } = await existingQuery.maybeSingle();
      if (existing) {
        skipped++;
        continue;
      }

      // Insert new product
      const { error: insertErr } = await supabaseAdmin()
        .from('products')
        .insert({
          account_id: accountId,
          name: p.name.trim(),
          price: p.price || 0,
          category: p.category || null,
          description: p.description || null,
          sku: p.sku || null,
          cost: p.cost || null,
          unit_of_measure: p.unit_of_measure || null,
          image_url: p.image_url || null,
          tags: p.tags || ['imported', `import-${new Date().toISOString().slice(0, 10)}`],
          status: 'active',
        });

      if (insertErr) {
        errors.push(`Failed to import "${p.name}": ${insertErr.message}`);
      } else {
        imported++;
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`Error importing "${p.name}": ${msg}`);
    }
  }

  return { imported, skipped, errors };
}

// ── Bulk Import: Inventory ──────────────────────────────────

async function bulkImportInventory(
  session: ImportSession,
  accountId: string
): Promise<{ imported: number; skipped: number; errors: string[] }> {
  const items: ParsedInventoryItem[] = session.collected_inventory || [];
  let imported = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const item of items) {
    try {
      // Skip entries without product identifier or quantity
      if (!item.product_identifier || !item.product_identifier.trim() || item.quantity == null) {
        skipped++;
        continue;
      }

      // Match product by name or SKU
      const { data: product } = await supabaseAdmin()
        .from('products')
        .select('id')
        .eq('account_id', accountId)
        .or(`name.ilike.${item.product_identifier.trim()},sku.eq.${item.product_identifier.trim()}`)
        .maybeSingle();

      if (!product) {
        errors.push(`Product not found: "${item.product_identifier}". Import the product first.`);
        skipped++;
        continue;
      }

      // Match or create location
      let locationId: string | null = null;
      if (item.location_name && item.location_name.trim()) {
        const locName = item.location_name.trim();
        const { data: existingLoc } = await supabaseAdmin()
          .from('locations')
          .select('id')
          .eq('account_id', accountId)
          .ilike('name', locName)
          .maybeSingle();

        if (existingLoc) {
          locationId = existingLoc.id;
        } else {
          // Create the location
          const { data: newLoc, error: locErr } = await supabaseAdmin()
            .from('locations')
            .insert({
              account_id: accountId,
              name: locName,
              type: 'warehouse',
            })
            .select('id')
            .single();

          if (locErr) {
            errors.push(`Failed to create location "${locName}": ${locErr.message}`);
          } else if (newLoc) {
            locationId = newLoc.id;
          }
        }
      }

      // Check for existing inventory level for this product+location
      let invQuery = supabaseAdmin()
        .from('inventory_levels')
        .select('id')
        .eq('account_id', accountId)
        .eq('product_id', product.id);

      if (locationId) {
        invQuery = invQuery.eq('location_id', locationId);
      } else {
        invQuery = invQuery.is('location_id', null);
      }

      const { data: existingInv } = await invQuery.maybeSingle();

      if (existingInv) {
        // Update existing inventory level
        const { error: updateErr } = await supabaseAdmin()
          .from('inventory_levels')
          .update({
            quantity: item.quantity,
            reorder_point: item.reorder_point ?? undefined,
            unit_of_measure: item.unit_of_measure || undefined,
            notes: item.notes || undefined,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existingInv.id);

        if (updateErr) {
          errors.push(`Failed to update stock for "${item.product_identifier}": ${updateErr.message}`);
        } else {
          imported++;
        }
      } else {
        // Insert new inventory level
        const { error: insertErr } = await supabaseAdmin()
          .from('inventory_levels')
          .insert({
            account_id: accountId,
            product_id: product.id,
            location_id: locationId,
            quantity: item.quantity,
            reorder_point: item.reorder_point ?? null,
            unit_of_measure: item.unit_of_measure || null,
            notes: item.notes || null,
          });

        if (insertErr) {
          errors.push(`Failed to import stock for "${item.product_identifier}": ${insertErr.message}`);
        } else {
          imported++;
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`Error importing stock for "${item.product_identifier}": ${msg}`);
    }
  }

  return { imported, skipped, errors };
}

// ── Bulk Import Router ──────────────────────────────────────

async function bulkImport(
  session: ImportSession,
  accountId: string
): Promise<{ imported: number; skipped: number; errors: string[] }> {
  switch (session.entity_type) {
    case 'products': return bulkImportProducts(session, accountId);
    case 'inventory': return bulkImportInventory(session, accountId);
    default: return bulkImportContacts(session, accountId);
  }
}

// ── Format Preview Message ──────────────────────────────────

function formatPreview(summary: ValidationSummary, entityType: ImportEntityType): string {
  const label = entityLabel(entityType);
  const labelSingular = entityLabel(entityType, false);

  switch (entityType) {
    case 'products': {
      const lines = [
        `\u{1F4CB} *Product Import Preview*`,
        ``,
        `Total products: ${summary.total}`,
        `\u{2705} Valid (has name + price): ${summary.valid}`,
        `\u{1F501} Duplicates: ${summary.duplicates}`,
        `\u{274C} Invalid (missing name): ${summary.invalid}`,
        ``,
        `Confidence:`,
        `  \u{1F7E2} High: ${summary.byConfidence.high}`,
        `  \u{1F7E1} Medium: ${summary.byConfidence.medium}`,
        `  \u{1F534} Low: ${summary.byConfidence.low}`,
        ``,
        `Reply *YES* to import ${summary.valid} products`,
        `Reply *MORE* to add more products`,
        `Reply *CANCEL* to discard`,
      ];
      return lines.join('\n');
    }
    case 'inventory': {
      const lines = [
        `\u{1F4CB} *Stock Import Preview*`,
        ``,
        `Total entries: ${summary.total}`,
        `\u{2705} Valid (has product + quantity): ${summary.valid}`,
        `\u{1F501} Duplicates: ${summary.duplicates}`,
        `\u{274C} Invalid (missing data): ${summary.invalid}`,
        ``,
        `Confidence:`,
        `  \u{1F7E2} High: ${summary.byConfidence.high}`,
        `  \u{1F7E1} Medium: ${summary.byConfidence.medium}`,
        `  \u{1F534} Low: ${summary.byConfidence.low}`,
        ``,
        `\u{26A0} Products must exist before stock can be imported.`,
        `Unmatched products will be skipped.`,
        ``,
        `Reply *YES* to import ${summary.valid} stock entries`,
        `Reply *MORE* to add more stock data`,
        `Reply *CANCEL* to discard`,
      ];
      return lines.join('\n');
    }
    default: {
      const lines = [
        `\u{1F4CB} *Import Preview*`,
        ``,
        `Total contacts: ${summary.total}`,
        `\u{2705} Valid: ${summary.valid}`,
        `\u{1F501} Duplicates: ${summary.duplicates}`,
        `\u{274C} Invalid: ${summary.invalid}`,
        ``,
        `Confidence:`,
        `  \u{1F7E2} High: ${summary.byConfidence.high}`,
        `  \u{1F7E1} Medium: ${summary.byConfidence.medium}`,
        `  \u{1F534} Low: ${summary.byConfidence.low}`,
        ``,
        `Reply *YES* to import ${summary.valid} contacts`,
        `Reply *MORE* to add more contacts`,
        `Reply *CANCEL* to discard`,
      ];
      return lines.join('\n');
    }
  }
}

// ── Collected Item Count Helper ─────────────────────────────

function getCollectedCount(session: ImportSession): number {
  switch (session.entity_type) {
    case 'products': return (session.collected_products || []).length;
    case 'inventory': return (session.collected_inventory || []).length;
    default: return (session.collected_contacts || []).length;
  }
}

// ── MIME Type Sets ──────────────────────────────────────────

const CSV_TYPES = new Set([
  'text/csv',
  'text/tab-separated-values',
  'text/plain',
  'text/tsv',
]);

const EXCEL_TYPES = new Set([
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'application/x-excel',
  'application/x-msexcel',
]);

// ── Main Handler ────────────────────────────────────────────

export async function handleImportMessage(params: HandleImportParams): Promise<void> {
  const {
    accountId,
    conversationId,
    contactId,
    message,
    accessToken,
    phoneNumberId,
    senderPhone,
  } = params;

  const send = (text: string) => reply(phoneNumberId, accessToken, senderPhone, text);

  try {
    // Get or create session
    let session = await getActiveSession(accountId, conversationId);
    const entityType: ImportEntityType = session?.entity_type || 'contacts';

    // ── Handle text commands for existing sessions ──────────
    if (session && message.type === 'text' && message.text?.body) {
      const text = message.text.body.trim();

      // Confirmation flow
      if (session.status === 'previewing') {
        if (isConfirmCommand(text)) {
          await confirmSession(session.id);
          const label = entityLabel(session.entity_type);
          await send(`\u{23F3} Importing ${label}... Please wait.`);

          const result = await bulkImport(session, accountId);

          const lines = [
            `\u{2705} *Import Complete!*`,
            ``,
            `Imported: ${result.imported}`,
            `Skipped: ${result.skipped}`,
          ];
          if (result.errors.length > 0) {
            lines.push(`Errors: ${result.errors.length}`);
            lines.push(``);
            for (const e of result.errors.slice(0, 3)) {
              lines.push(`\u{26A0} ${e}`);
            }
          }
          await send(lines.join('\n'));
          return;
        }

        if (isCancelCommand(text)) {
          await cancelSession(session.id);
          const label = entityLabel(session.entity_type);
          await send(`\u{274C} Import cancelled. All collected ${label} have been discarded.`);
          return;
        }

        if (isAddMoreCommand(text)) {
          await supabaseAdmin()
            .from('import_sessions')
            .update({ status: 'collecting', updated_at: new Date().toISOString() })
            .eq('id', session.id);
          const label = entityLabel(session.entity_type);
          await send(`\u{1F4E5} Send more ${label} \u2014 photos, files, or text.`);
          return;
        }
      }

      // Check for DONE command during collecting
      if (session.status === 'collecting' && text.toLowerCase() === 'done') {
        const count = getCollectedCount(session);
        const label = entityLabel(session.entity_type);
        if (count === 0) {
          await send(`\u{26A0} No ${label} collected yet. Send ${label} first, then type *DONE*.`);
          return;
        }
        const summary = await generatePreview(session.id);
        if (summary) {
          await send(formatPreview(summary, session.entity_type));
        } else {
          await send('\u{26A0} Error generating preview. Please try again.');
        }
        return;
      }

      // Check for cancel during collecting
      if (session.status === 'collecting' && isCancelCommand(text)) {
        await cancelSession(session.id);
        await send('\u{274C} Import cancelled.');
        return;
      }
    }

    // ── Create new session if this is a trigger ─────────────
    if (!session) {
      if (message.type === 'text' && message.text?.body) {
        const triggerType = detectImportTrigger(message.text.body);
        if (triggerType) {
          session = await createSession(accountId, conversationId, contactId, 'whatsapp', triggerType);
          if (!session) {
            await send('\u{26A0} Could not start import session. Please try again.');
            return;
          }
          await send(getWelcomeMessage(triggerType));
          return;
        }
      }

      // Contact cards without an active session — auto-create contacts session
      if (message.type === 'contacts' && message.contacts) {
        session = await createSession(accountId, conversationId, contactId, 'whatsapp', 'contacts');
        if (!session) {
          await send('\u{26A0} Could not start import session. Please try again.');
          return;
        }
        await send('\u{1F4E5} *Import Mode Active* \u2014 Processing contact cards...');
        // Fall through to contact processing below
      }

      if (!session) return;
    }

    // ── Route by message type ───────────────────────────────

    // Contact cards (only valid for contact sessions)
    if (message.type === 'contacts' && message.contacts) {
      if (session.entity_type !== 'contacts') {
        await send(`\u{26A0} Contact cards can only be used in contact import mode. You\u2019re currently importing ${entityLabel(session.entity_type)}.`);
        return;
      }
      const contacts = parseContactCards(message.contacts);
      if (contacts.length === 0) {
        await send('\u{26A0} No valid contacts found in the shared contact cards.');
        return;
      }
      const result = await addContacts(session.id, contacts, 'contact-card');
      let msg = `\u{2705} Extracted ${contacts.length} contact(s) from card(s).\n` +
        `Total collected: ${result?.total || contacts.length}`;
      if (result?.warning) {
        msg += `\n\u{26A0} ${result.warning}`;
      }
      msg += `\n\nSend more or type *DONE* to preview.`;
      await send(msg);
      return;
    }

    // Document (Excel, CSV, vCard, PDF)
    if (message.type === 'document' && message.document) {
      const { id: mediaId, mime_type: mimeType, filename } = message.document;
      const label = entityLabel(session.entity_type);
      await send(`\u{1F4CE} Processing ${filename || 'document'} for ${label}...`);

      try {
        const { url } = await getMediaUrl({ mediaId, accessToken });
        const { buffer, contentType } = await downloadMedia({ downloadUrl: url, accessToken });
        const effectiveMime = (contentType || mimeType).toLowerCase().trim();

        // Route document processing based on entity type
        if (session.entity_type === 'products') {
          await processProductDocument(session, buffer, effectiveMime, filename || 'document', accountId, send);
        } else if (session.entity_type === 'inventory') {
          await processInventoryDocument(session, buffer, effectiveMime, filename || 'document', accountId, send);
        } else {
          await processContactDocument(session, buffer, effectiveMime, mimeType, filename || 'document', accountId, send);
        }
      } catch (err) {
        console.error('[import-bridge] document processing error:', err);
        await send('\u{26A0} Error processing document. Please try a different format.');
      }
      return;
    }

    // Image (OCR)
    if (message.type === 'image' && message.image) {
      const { id: mediaId, mime_type: mimeType } = message.image;
      const label = entityLabel(session.entity_type);
      await send(`\u{1F50D} Scanning image for ${label}...`);

      try {
        const { url } = await getMediaUrl({ mediaId, accessToken });
        const { buffer } = await downloadMedia({ downloadUrl: url, accessToken });
        const base64 = buffer.toString('base64');

        if (session.entity_type === 'products') {
          const ocrResult = await processImageForProducts({ imageBase64: base64, mimeType, accountId });
          if (ocrResult.products.length === 0) {
            await send('\u{26A0} No products found in this image. Try a clearer photo of a price list or menu.');
            return;
          }
          const result = await addProducts(session.id, ocrResult.products, 'image-ocr');
          let msg = `\u{2705} Extracted ${ocrResult.products.length} product(s) from image.\n` +
            `Total collected: ${result?.total || ocrResult.products.length}`;
          if (ocrResult.warnings.length > 0) {
            msg += `\n\u{26A0} ${ocrResult.warnings[0]}`;
          }
          if (result?.warning) {
            msg += `\n\u{26A0} ${result.warning}`;
          }
          msg += `\n\nSend more or type *DONE* to preview.`;
          await send(msg);
        } else if (session.entity_type === 'inventory') {
          const ocrResult = await processImageForInventory({ imageBase64: base64, mimeType, accountId });
          if (ocrResult.items.length === 0) {
            await send('\u{26A0} No stock data found in this image. Try a clearer photo of a stock sheet.');
            return;
          }
          const result = await addInventory(session.id, ocrResult.items, 'image-ocr');
          let msg = `\u{2705} Extracted ${ocrResult.items.length} stock entry/entries from image.\n` +
            `Total collected: ${result?.total || ocrResult.items.length}`;
          if (ocrResult.warnings.length > 0) {
            msg += `\n\u{26A0} ${ocrResult.warnings[0]}`;
          }
          if (result?.warning) {
            msg += `\n\u{26A0} ${result.warning}`;
          }
          msg += `\n\nSend more or type *DONE* to preview.`;
          await send(msg);
        } else {
          // Contacts
          const dataUrl = `data:${mimeType};base64,${base64}`;
          const contacts = await processImageForContacts(dataUrl, accountId);
          if (contacts.length === 0) {
            await send('\u{26A0} No contacts found in this image. Try a clearer photo.');
            return;
          }
          const result = await addContacts(session.id, contacts, 'image-ocr');
          let msg = `\u{2705} Extracted ${contacts.length} contact(s) from image.\n` +
            `Total collected: ${result?.total || contacts.length}`;
          if (result?.warning) {
            msg += `\n\u{26A0} ${result.warning}`;
          }
          msg += `\n\nSend more or type *DONE* to preview.`;
          await send(msg);
        }
      } catch (err) {
        console.error('[import-bridge] image OCR error:', err);
        await send('\u{26A0} Error scanning image. Please try again with a clearer photo.');
      }
      return;
    }

    // Text (try to parse based on entity type)
    if (message.type === 'text' && message.text?.body) {
      const text = message.text.body.trim();

      // Skip if it's a command we already handled
      if (detectImportTrigger(text) || isConfirmCommand(text) || isCancelCommand(text) ||
          isAddMoreCommand(text) || text.toLowerCase() === 'done') {
        return;
      }

      if (session.entity_type === 'products') {
        await processProductText(session, text, accountId, send);
      } else if (session.entity_type === 'inventory') {
        await processInventoryText(session, text, accountId, send);
      } else {
        await processContactText(session, text, accountId, send);
      }
      return;
    }

    // Unsupported message type in import mode
    const label = entityLabel(session.entity_type);
    await send(
      `\u{26A0} This message type is not supported for ${label} import.\n` +
      'Send photos, documents, or text.'
    );
  } catch (err) {
    console.error('[import-bridge] handleImportMessage error:', err);
    throw err;
  }
}

// ── Document Processing by Entity Type ──────────────────────

async function processProductDocument(
  session: ImportSession,
  buffer: Buffer,
  mimeType: string,
  filename: string,
  accountId: string,
  send: (text: string) => Promise<void>
): Promise<void> {
  // Excel files
  if (EXCEL_TYPES.has(mimeType)) {
    const result = parseProductExcel(buffer);
    if (result.products.length === 0) {
      const msg = result.warnings.length > 0
        ? `\u{26A0} No products found. ${result.warnings[0]}`
        : '\u{26A0} No products could be extracted from this file.';
      await send(msg);
      return;
    }
    const addResult = await addProducts(session.id, result.products, `document:${mimeType}`);
    let msg = `\u{2705} Extracted ${result.products.length} product(s) from ${filename}.\n` +
      `Total collected: ${addResult?.total || result.products.length}`;
    if (result.truncated) {
      msg += `\n\u{26A0} File had ${result.originalCount} products, truncated to limit.`;
    }
    if (addResult?.warning) {
      msg += `\n\u{26A0} ${addResult.warning}`;
    }
    msg += `\n\nSend more or type *DONE* to preview.`;
    await send(msg);
    return;
  }

  // CSV/TSV/plain text files — parse as text via AI
  if (CSV_TYPES.has(mimeType)) {
    const textContent = buffer.toString('utf-8');
    const ocrResult = await processTextForProducts(textContent, accountId);
    if (ocrResult.products.length === 0) {
      await send('\u{26A0} No products could be extracted from this file.');
      return;
    }
    // Enforce limit
    const limit = IMPORT_LIMITS.whatsappProducts.csvFile.perFile;
    if (ocrResult.products.length > limit) {
      ocrResult.products.splice(limit);
    }
    const addResult = await addProducts(session.id, ocrResult.products, `document:${mimeType}`);
    let msg = `\u{2705} Extracted ${ocrResult.products.length} product(s) from ${filename}.\n` +
      `Total collected: ${addResult?.total || ocrResult.products.length}`;
    if (addResult?.warning) {
      msg += `\n\u{26A0} ${addResult.warning}`;
    }
    msg += `\n\nSend more or type *DONE* to preview.`;
    await send(msg);
    return;
  }

  // PDF / Images — OCR
  if (mimeType === 'application/pdf' || mimeType.startsWith('image/')) {
    const base64 = buffer.toString('base64');
    const ocrResult = await processImageForProducts({ imageBase64: base64, mimeType, accountId });
    if (ocrResult.products.length === 0) {
      await send('\u{26A0} No products found in this document.');
      return;
    }
    const addResult = await addProducts(session.id, ocrResult.products, `document:${mimeType}`);
    let msg = `\u{2705} Extracted ${ocrResult.products.length} product(s) from ${filename}.\n` +
      `Total collected: ${addResult?.total || ocrResult.products.length}`;
    if (addResult?.warning) {
      msg += `\n\u{26A0} ${addResult.warning}`;
    }
    msg += `\n\nSend more or type *DONE* to preview.`;
    await send(msg);
    return;
  }

  await send(`\u{26A0} Unsupported file type for product import: ${mimeType}. Try Excel, CSV, or a photo.`);
}

async function processInventoryDocument(
  session: ImportSession,
  buffer: Buffer,
  mimeType: string,
  filename: string,
  accountId: string,
  send: (text: string) => Promise<void>
): Promise<void> {
  // Excel files
  if (EXCEL_TYPES.has(mimeType)) {
    const result = parseInventoryExcel(buffer);
    if (result.items.length === 0) {
      const msg = result.warnings.length > 0
        ? `\u{26A0} No stock data found. ${result.warnings[0]}`
        : '\u{26A0} No stock data could be extracted from this file.';
      await send(msg);
      return;
    }
    const addResult = await addInventory(session.id, result.items, `document:${mimeType}`);
    let msg = `\u{2705} Extracted ${result.items.length} stock entry/entries from ${filename}.\n` +
      `Total collected: ${addResult?.total || result.items.length}`;
    if (result.truncated) {
      msg += `\n\u{26A0} File had ${result.originalCount} entries, truncated to limit.`;
    }
    if (addResult?.warning) {
      msg += `\n\u{26A0} ${addResult.warning}`;
    }
    msg += `\n\nSend more or type *DONE* to preview.`;
    await send(msg);
    return;
  }

  // CSV/TSV/plain text files — parse as text via AI
  if (CSV_TYPES.has(mimeType)) {
    const textContent = buffer.toString('utf-8');
    const ocrResult = await processTextForInventory(textContent, accountId);
    if (ocrResult.items.length === 0) {
      await send('\u{26A0} No stock data could be extracted from this file.');
      return;
    }
    const limit = IMPORT_LIMITS.whatsappInventory.csvFile.perFile;
    if (ocrResult.items.length > limit) {
      ocrResult.items.splice(limit);
    }
    const addResult = await addInventory(session.id, ocrResult.items, `document:${mimeType}`);
    let msg = `\u{2705} Extracted ${ocrResult.items.length} stock entry/entries from ${filename}.\n` +
      `Total collected: ${addResult?.total || ocrResult.items.length}`;
    if (addResult?.warning) {
      msg += `\n\u{26A0} ${addResult.warning}`;
    }
    msg += `\n\nSend more or type *DONE* to preview.`;
    await send(msg);
    return;
  }

  // PDF / Images — OCR
  if (mimeType === 'application/pdf' || mimeType.startsWith('image/')) {
    const base64 = buffer.toString('base64');
    const ocrResult = await processImageForInventory({ imageBase64: base64, mimeType, accountId });
    if (ocrResult.items.length === 0) {
      await send('\u{26A0} No stock data found in this document.');
      return;
    }
    const addResult = await addInventory(session.id, ocrResult.items, `document:${mimeType}`);
    let msg = `\u{2705} Extracted ${ocrResult.items.length} stock entry/entries from ${filename}.\n` +
      `Total collected: ${addResult?.total || ocrResult.items.length}`;
    if (addResult?.warning) {
      msg += `\n\u{26A0} ${addResult.warning}`;
    }
    msg += `\n\nSend more or type *DONE* to preview.`;
    await send(msg);
    return;
  }

  await send(`\u{26A0} Unsupported file type for stock import: ${mimeType}. Try Excel, CSV, or a photo.`);
}

async function processContactDocument(
  session: ImportSession,
  buffer: Buffer,
  effectiveMime: string,
  originalMime: string,
  filename: string,
  accountId: string,
  send: (text: string) => Promise<void>
): Promise<void> {
  const { contacts, warnings } = await processDocument(buffer, effectiveMime, accountId);

  if (contacts.length === 0) {
    const msg = warnings.length > 0
      ? `\u{26A0} No contacts found. ${warnings[0]}`
      : '\u{26A0} No contacts could be extracted from this document.';
    await send(msg);
    return;
  }

  const result = await addContacts(session.id, contacts, `document:${originalMime}`);
  let msg = `\u{2705} Extracted ${contacts.length} contact(s) from ${filename}.\n` +
    `Total collected: ${result?.total || contacts.length}`;
  if (result?.warning) {
    msg += `\n\u{26A0} ${result.warning}`;
  } else if (warnings.length > 0) {
    msg += `\n\u{26A0} ${warnings[0]}`;
  }
  msg += `\n\nSend more or type *DONE* to preview.`;
  await send(msg);
}

// ── Text Processing by Entity Type ──────────────────────────

async function processProductText(
  session: ImportSession,
  text: string,
  accountId: string,
  send: (text: string) => Promise<void>
): Promise<void> {
  try {
    const ocrResult = await processTextForProducts(text, accountId);
    if (ocrResult.products.length === 0) {
      await send(
        '\u{26A0} Could not extract products from that text.\n' +
        'Try sending:\n' +
        '\u{2022} Photos of price lists or menus\n' +
        '\u{2022} Excel/CSV files\n' +
        '\u{2022} Text like: "Jollof Rice - N2,500"'
      );
      return;
    }

    // Enforce text message limit
    const textLimit = IMPORT_LIMITS.whatsappProducts.textMessage.perMessage;
    if (ocrResult.products.length > textLimit) {
      ocrResult.products.splice(textLimit);
    }

    const result = await addProducts(session.id, ocrResult.products, 'text-paste');
    let msg = `\u{2705} Extracted ${ocrResult.products.length} product(s) from text.\n` +
      `Total collected: ${result?.total || ocrResult.products.length}`;
    if (result?.warning) {
      msg += `\n\u{26A0} ${result.warning}`;
    }
    msg += `\n\nSend more or type *DONE* to preview.`;
    await send(msg);
  } catch (err) {
    console.error('[import-bridge] product text processing error:', err);
    await send('\u{26A0} Error processing text. Please try again.');
  }
}

async function processInventoryText(
  session: ImportSession,
  text: string,
  accountId: string,
  send: (text: string) => Promise<void>
): Promise<void> {
  try {
    const ocrResult = await processTextForInventory(text, accountId);
    if (ocrResult.items.length === 0) {
      await send(
        '\u{26A0} Could not extract stock data from that text.\n' +
        'Try sending:\n' +
        '\u{2022} Photos of stock sheets\n' +
        '\u{2022} Excel/CSV files\n' +
        '\u{2022} Text like: "Rice - 50 bags, Beans - 30 bags"'
      );
      return;
    }

    // Enforce text message limit
    const textLimit = IMPORT_LIMITS.whatsappInventory.textMessage.perMessage;
    if (ocrResult.items.length > textLimit) {
      ocrResult.items.splice(textLimit);
    }

    const result = await addInventory(session.id, ocrResult.items, 'text-paste');
    let msg = `\u{2705} Extracted ${ocrResult.items.length} stock entry/entries from text.\n` +
      `Total collected: ${result?.total || ocrResult.items.length}`;
    if (result?.warning) {
      msg += `\n\u{26A0} ${result.warning}`;
    }
    msg += `\n\nSend more or type *DONE* to preview.`;
    await send(msg);
  } catch (err) {
    console.error('[import-bridge] inventory text processing error:', err);
    await send('\u{26A0} Error processing text. Please try again.');
  }
}

async function processContactText(
  session: ImportSession,
  text: string,
  accountId: string,
  send: (text: string) => Promise<void>
): Promise<void> {
  // Try to parse as contact data
  const contacts = processSpreadsheetText(text);
  if (contacts.length === 0) {
    // Check if it looks like it might contain phone numbers
    const phoneRegex = /(?:\+?234|0)[789]0?\d{7,8}/g;
    const phones = text.match(phoneRegex);
    if (phones && phones.length > 0) {
      const extracted: ExtractedContact[] = phones.map((p) => {
        const { phone, valid } = normalizeNigerianPhone(p);
        return {
          name: '',
          phone,
          email: '',
          address: '',
          notes: '',
          confidence: valid ? 0.6 : 0.3,
          warnings: valid ? [] : [`Phone "${p}" may not be valid`],
        };
      });
      // Enforce text message limit
      const textLimit = IMPORT_LIMITS.whatsapp.textMessage.perMessage;
      if (extracted.length > textLimit) {
        extracted.splice(textLimit);
      }
      const result = await addContacts(session.id, extracted, 'text-phones');
      let phonesMsg = `\u{2705} Found ${extracted.length} phone number(s).\n` +
        `Total collected: ${result?.total || extracted.length}`;
      if (result?.warning) {
        phonesMsg += `\n\u{26A0} ${result.warning}`;
      }
      phonesMsg += `\n\nSend more or type *DONE* to preview.`;
      await send(phonesMsg);
    } else {
      await send(
        '\u{26A0} Could not extract contacts from that text.\n' +
        'Try sending:\n' +
        '\u{2022} Contact cards\n' +
        '\u{2022} Photos of contact lists\n' +
        '\u{2022} Excel/CSV files\n' +
        '\u{2022} Text with phone numbers'
      );
    }
    return;
  }

  const result = await addContacts(session.id, contacts, 'text-paste');
  let pasteMsg = `\u{2705} Extracted ${contacts.length} contact(s) from text.\n` +
    `Total collected: ${result?.total || contacts.length}`;
  if (result?.warning) {
    pasteMsg += `\n\u{26A0} ${result.warning}`;
  }
  pasteMsg += `\n\nSend more or type *DONE* to preview.`;
  await send(pasteMsg);
}
