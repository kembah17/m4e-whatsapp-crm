import { sendTransactionalEmail } from '@/lib/email/brevo-api'
import { decrypt } from '@/lib/whatsapp/encryption'
import { supabaseAdmin } from './admin-client'
import { logEmailActivity } from '@/lib/email/activity-logger'
import { buildClientBrandedHtml, BRANDED_WRAPPER_MARKER } from '@/lib/email/branded-wrapper'

// ------------------------------------------------------------
// Automation-side Brevo email sender.
//
// Mirrors the pattern in meta-send.ts but for email via Brevo.
// No message persistence to the messages table — email is a
// separate channel, not part of the WhatsApp inbox.
// ------------------------------------------------------------

export interface EngineSendEmailArgs {
  /** Account-level tenancy key. */
  accountId: string
  /** Original author of the automation — audit only. */
  userId: string
  /** Contact to send to — email looked up from contacts table. */
  contactId: string
  /** Email subject line. */
  subject: string
  /** HTML body content. */
  htmlContent: string
  /** Optional plain-text fallback. */
  textContent?: string
}

export async function engineSendEmail(
  args: EngineSendEmailArgs,
): Promise<{ messageId: string }> {
  const db = supabaseAdmin()

  // Look up contact’s email, scoped by account_id
  const { data: contact, error: contactErr } = await db
    .from('contacts')
    .select('id, email, name')
    .eq('id', args.contactId)
    .eq('account_id', args.accountId)
    .maybeSingle()

  if (contactErr || !contact) {
    throw new Error('contact not found for this account')
  }
  if (!contact.email?.trim()) {
    throw new Error(`contact ${args.contactId} has no email address`)
  }

  // Look up email_config for this account
  const { data: config, error: configErr } = await db
    .from('email_config')
    .select('*')
    .eq('account_id', args.accountId)
    .single()

  if (configErr || !config) {
    throw new Error('Email (Brevo) not configured for this account')
  }

  if (config.status !== 'connected') {
    throw new Error('Email config is disconnected — verify API key in Settings')
  }

  // Decrypt the stored API key (same encryption as WhatsApp tokens)
  const apiKey = decrypt(config.api_key)

  // Look up account business_email for reply-to and CC
  const { data: account } = await db
    .from('accounts')
    .select('business_email, logo_url, name')
    .eq('id', args.accountId)
    .maybeSingle()

  const bizEmail = account?.business_email?.trim() || undefined

  // Inject logo into template or wrap with branded HTML
  let finalHtml = args.htmlContent
  const logoUrl = account?.logo_url || null
  const businessName = account?.name || config.sender_name

  if (finalHtml.includes(BRANDED_WRAPPER_MARKER)) {
    // Template already has branded wrapper — just inject logo variable
    const logoHtml = logoUrl
      ? `<img src="${logoUrl}" alt="${businessName}" style="max-height: 48px; max-width: 200px; display: block; margin: 0 auto 8px;" />`
      : ''
    finalHtml = finalHtml.replace(/\{\{business_logo_html\}\}/g, logoHtml)
  } else {
    // No branded wrapper — wrap the content
    finalHtml = buildClientBrandedHtml({
      innerHtml: finalHtml,
      businessName,
      logoUrl,
    })
  }

  const { messageId } = await sendTransactionalEmail({
    apiKey,
    senderName: config.sender_name,
    senderEmail: config.sender_email,
    toEmail: contact.email,
    toName: contact.name ?? undefined,
    subject: args.subject,
    htmlContent: finalHtml,
    textContent: args.textContent,
    // Use business_email as reply-to so customer replies go to the client
    ...(bizEmail ? { replyTo: { email: bizEmail } } : {}),
    // CC the business_email so the client sees campaign emails (skip if same as recipient)
    ...(bizEmail && bizEmail.toLowerCase() !== contact.email.toLowerCase()
      ? { cc: [{ email: bizEmail }] }
      : {}),
  })

  // Log email activity (never let logging break sending)
  try {
    await logEmailActivity({
      accountId: args.accountId,
      contactId: args.contactId,
      brevoMessageId: messageId,
      recipientEmail: contact.email,
      recipientName: contact.name ?? undefined,
      subject: args.subject,
      source: 'automation',
    })
  } catch (_) {
    // Silently ignore logging failures
  }

  return { messageId }
}
