/**
 * Centralised M4E platform email sender.
 *
 * Used for ALL platform-level emails (welcome, alerts, login notifications,
 * disconnect alerts). These are sent FROM M4E's verified Brevo sender,
 * not from client accounts.
 *
 * For client-to-customer emails, use brevo-send.ts (automation engine)
 * which uses per-account email_config.
 */

import { sendTransactionalEmail } from '@/lib/email/brevo-api'
import { logEmailActivity, type EmailSource } from '@/lib/email/activity-logger'
import { buildBrandedHtml } from '@/lib/email/branded-wrapper'

// M4E's verified Brevo sender
const PLATFORM_SENDER_NAME = 'Marketing4Effect'
const PLATFORM_SENDER_EMAIL = 'info@marketing4effect.com'

export interface PlatformEmailParams {
  toEmail: string
  toName?: string
  subject: string
  /** The inner HTML content (will be wrapped in branded template) */
  bodyHtml: string
  /** Plain text fallback */
  bodyText?: string
  /** For activity logging */
  source: EmailSource
  /** Account ID for activity logging (null for system-level emails like login notifications) */
  accountId?: string | null
  /** Contact ID if sending to a known contact */
  contactId?: string | null
  /** Optional logo URL to show in email header */
  logoUrl?: string | null
  /** Business name to show in header (defaults to 'Marketing4Effect') */
  businessName?: string
  /** Reply-to address */
  replyTo?: string
}

export interface PlatformEmailResult {
  success: boolean
  messageId?: string
  error?: string
}

export async function sendPlatformEmail(params: PlatformEmailParams): Promise<PlatformEmailResult> {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) {
    const error = 'BREVO_API_KEY not configured'
    console.error(`[platform-email] ${error}`)
    return { success: false, error }
  }

  const brandedHtml = buildBrandedHtml({
    innerHtml: params.bodyHtml,
    businessName: params.businessName || PLATFORM_SENDER_NAME,
    logoUrl: params.logoUrl || null,
  })

  try {
    const result = await sendTransactionalEmail({
      apiKey,
      senderName: PLATFORM_SENDER_NAME,
      senderEmail: PLATFORM_SENDER_EMAIL,
      toEmail: params.toEmail,
      toName: params.toName,
      subject: params.subject,
      htmlContent: brandedHtml,
      textContent: params.bodyText,
      ...(params.replyTo ? { replyTo: { email: params.replyTo } } : {}),
    })

    // Log activity (never let logging break sending)
    if (params.accountId) {
      try {
        await logEmailActivity({
          accountId: params.accountId,
          contactId: params.contactId || null,
          brevoMessageId: result.messageId,
          recipientEmail: params.toEmail,
          recipientName: params.toName,
          subject: params.subject,
          source: params.source,
        })
      } catch (_) { /* silent */ }
    }

    return { success: true, messageId: result.messageId }
  } catch (err) {
    const error = err instanceof Error ? err.message : 'Unknown email error'
    console.error(`[platform-email] Failed to send to ${params.toEmail}:`, error)

    // Log the failure too
    if (params.accountId) {
      try {
        await logEmailActivity({
          accountId: params.accountId,
          contactId: params.contactId || null,
          recipientEmail: params.toEmail,
          recipientName: params.toName,
          subject: params.subject,
          source: params.source,
          status: 'error',
          errorMessage: error,
        })
      } catch (_) { /* silent */ }
    }

    return { success: false, error }
  }
}
