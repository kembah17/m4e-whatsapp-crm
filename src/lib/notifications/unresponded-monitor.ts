/**
 * Unresponded Message Monitor
 *
 * Checks for conversations with unread messages older than a threshold
 * and sends email notifications to the account owner. Tracks which
 * conversations have already been notified to avoid spam.
 */

import { supabaseAdmin } from '@/lib/ai/admin-client'
import { sendPlatformEmail } from '@/lib/email/platform-email'

/** Conversations notified in this process lifetime (avoids duplicate emails). */
const notifiedConversations = new Set<string>()

/** Threshold in minutes before a conversation is considered "unresponded". */
const UNRESPONDED_THRESHOLD_MINUTES = 30

export interface UnrespondedCheckResult {
  checked: number
  notified: number
  skipped: number
  errors: number
}

interface UnrespondedConversation {
  id: string
  contact_id: string
  account_id: string
  unread_count: number
  last_message_at: string
  last_message_text: string | null
  contact: {
    name: string | null
    phone: string | null
  } | null
}

/**
 * Check all accounts for unresponded conversations and notify owners.
 * Designed to be called periodically (e.g. every 15–30 minutes via cron).
 */
export async function checkUnrespondedMessages(): Promise<UnrespondedCheckResult> {
  const db = supabaseAdmin()
  const result: UnrespondedCheckResult = { checked: 0, notified: 0, skipped: 0, errors: 0 }

  const cutoff = new Date(Date.now() - UNRESPONDED_THRESHOLD_MINUTES * 60 * 1000).toISOString()

  // Find conversations with unread messages older than threshold
  const { data: conversations, error: convErr } = await db
    .from('conversations')
    .select(`
      id,
      contact_id,
      account_id,
      unread_count,
      last_message_at,
      last_message_text,
      contact:contacts!conversations_contact_id_fkey ( name, phone )
    `)
    .gt('unread_count', 0)
    .lt('last_message_at', cutoff)
    .order('last_message_at', { ascending: true })
    .limit(100)

  if (convErr) {
    console.error('[unresponded-monitor] Failed to query conversations:', convErr)
    return { ...result, errors: 1 }
  }

  if (!conversations || conversations.length === 0) {
    return result
  }

  result.checked = conversations.length

  // Group by account_id so we send one email per account
  const byAccount = new Map<string, UnrespondedConversation[]>()
  for (const conv of conversations as unknown as UnrespondedConversation[]) {
    // Skip if already notified in this process lifetime
    if (notifiedConversations.has(conv.id)) {
      result.skipped++
      continue
    }
    const list = byAccount.get(conv.account_id) || []
    list.push(conv)
    byAccount.set(conv.account_id, list)
  }

  // Send one digest email per account
  for (const [accountId, convos] of byAccount) {
    try {
      const sent = await sendUnrespondedDigest(db, accountId, convos)
      if (sent) {
        result.notified += convos.length
        // Mark as notified
        for (const c of convos) {
          notifiedConversations.add(c.id)
        }
      } else {
        result.skipped += convos.length
      }
    } catch (err) {
      console.error(`[unresponded-monitor] Error notifying account ${accountId}:`, err)
      result.errors++
    }
  }

  return result
}

/**
 * Send a digest email to the account owner listing unresponded conversations.
 */
async function sendUnrespondedDigest(
  db: ReturnType<typeof supabaseAdmin>,
  accountId: string,
  conversations: UnrespondedConversation[],
): Promise<boolean> {
  // Get account owner email
  const { data: members } = await db
    .from('account_members')
    .select('user_id, role')
    .eq('account_id', accountId)
    .eq('role', 'owner')
    .limit(1)

  if (!members || members.length === 0) return false

  const { data: profile } = await db
    .from('profiles')
    .select('email, full_name')
    .eq('user_id', members[0].user_id)
    .single()

  if (!profile?.email) return false

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://crm.marketing4effect.com'

  // Build conversation rows
  const rows = conversations
    .map((c) => {
      const waitMinutes = Math.round(
        (Date.now() - new Date(c.last_message_at).getTime()) / 60000
      )
      const waitText =
        waitMinutes >= 60
          ? `${Math.floor(waitMinutes / 60)}h ${waitMinutes % 60}m`
          : `${waitMinutes}m`
      const contactName = escapeHtml(c.contact?.name || 'Unknown')
      const phone = escapeHtml(c.contact?.phone || '')
      const preview = escapeHtml(
        (c.last_message_text || '').substring(0, 80) + (c.last_message_text && c.last_message_text.length > 80 ? '…' : '')
      )

      return `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #eee">
            <strong>${contactName}</strong><br/>
            <span style="color:#666;font-size:12px">${phone}</span>
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #eee;color:#374151;font-size:13px">
            ${preview}
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #eee;text-align:center">
            <span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:600;${
              waitMinutes >= 60
                ? 'background:#fee2e2;color:#991b1b'
                : 'background:#fff7ed;color:#9a3412'
            }">${waitText}</span>
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #eee">
            <a href="${appUrl}/conversations?id=${c.id}"
               style="color:#2563eb;font-size:13px;text-decoration:none">View</a>
          </td>
        </tr>`
    })
    .join('')

  const html = `
    <div style="font-family:sans-serif;max-width:640px;margin:0 auto">
      <div style="background:#1e1b4b;padding:24px;border-radius:8px 8px 0 0">
        <h1 style="color:#d4af37;margin:0;font-size:20px">⚠️ Unresponded Messages</h1>
        <p style="color:#c4b5fd;margin:4px 0 0;font-size:14px">
          ${conversations.length} conversation${conversations.length !== 1 ? 's' : ''} waiting for a response
        </p>
      </div>
      <div style="padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px">
        <p>Hi ${escapeHtml(profile.full_name || 'there')},</p>
        <p>The following conversations have been waiting for a response:</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0">
          <thead>
            <tr style="background:#f9fafb">
              <th style="padding:8px 12px;text-align:left;font-size:12px;color:#6b7280">Contact</th>
              <th style="padding:8px 12px;text-align:left;font-size:12px;color:#6b7280">Last Message</th>
              <th style="padding:8px 12px;text-align:center;font-size:12px;color:#6b7280">Waiting</th>
              <th style="padding:8px 12px;text-align:left;font-size:12px;color:#6b7280"></th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <a href="${appUrl}/conversations"
           style="display:inline-block;padding:10px 24px;background:#1e1b4b;color:#d4af37;text-decoration:none;border-radius:6px;font-weight:600;margin-top:8px">
          Open Inbox
        </a>
        <p style="color:#9ca3af;font-size:12px;margin-top:24px">
          This is an automated alert from your Business Growth Engine.
          Messages waiting 30+ minutes trigger this notification.
        </p>
      </div>
    </div>
  `

  const emailResult = await sendPlatformEmail({
    toEmail: profile.email,
    toName: profile.full_name || undefined,
    subject: `⚠️ ${conversations.length} unresponded message${conversations.length !== 1 ? 's' : ''} waiting`,
    bodyHtml: html,
    source: 'notification',
    accountId,
    businessName: 'Business Growth Engine',
  })

  return emailResult.success
}

/** Simple HTML escaper for user-supplied strings. */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Reset the notification tracking set.
 * Useful for testing or when restarting the monitor.
 */
export function resetNotificationTracking(): void {
  notifiedConversations.clear()
}
