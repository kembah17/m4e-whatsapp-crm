import { supabaseAdmin } from '@/lib/automations/admin-client'

export type EmailSource = 'automation' | 'campaign' | 'broadcast' | 'notification' | 'welcome' | 'login' | 'disconnect' | 'invoice' | 'manual'
export type EmailStatus = 'sent' | 'delivered' | 'opened' | 'clicked' | 'bounced' | 'error' | 'spam'

export interface LogEmailParams {
  accountId: string
  contactId?: string | null
  brevoMessageId?: string
  recipientEmail: string
  recipientName?: string
  subject: string
  source: EmailSource
  status?: EmailStatus
  errorMessage?: string
}

export async function logEmailActivity(params: LogEmailParams): Promise<string | null> {
  try {
    const db = supabaseAdmin()
    const { data, error } = await db
      .from('email_activity')
      .insert({
        account_id: params.accountId,
        contact_id: params.contactId || null,
        brevo_message_id: params.brevoMessageId || null,
        recipient_email: params.recipientEmail,
        recipient_name: params.recipientName || null,
        subject: params.subject,
        source: params.source,
        status: params.status || 'sent',
        error_message: params.errorMessage || null,
      })
      .select('id')
      .single()

    if (error) {
      console.error('[email-activity] Failed to log:', error.message)
      return null
    }
    return data?.id || null
  } catch (err) {
    // Never let logging failure break email sending
    console.error('[email-activity] Unexpected error:', err)
    return null
  }
}

export async function updateEmailStatus(
  brevoMessageId: string,
  status: EmailStatus,
  timestamp?: string,
): Promise<void> {
  try {
    const db = supabaseAdmin()
    const updates: Record<string, unknown> = {
      status,
      updated_at: new Date().toISOString(),
    }

    // Set specific timestamp fields
    const ts = timestamp || new Date().toISOString()
    if (status === 'delivered') updates.delivered_at = ts
    if (status === 'opened') updates.opened_at = ts
    if (status === 'clicked') updates.clicked_at = ts
    if (status === 'bounced') updates.bounced_at = ts

    await db
      .from('email_activity')
      .update(updates)
      .eq('brevo_message_id', brevoMessageId)
  } catch (err) {
    console.error('[email-activity] Failed to update status:', err)
  }
}
