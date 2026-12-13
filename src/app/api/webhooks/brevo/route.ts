import { NextRequest, NextResponse } from 'next/server'
import { updateEmailStatus, type EmailStatus } from '@/lib/email/activity-logger'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { runAutomationsForTrigger } from '@/lib/automations/engine'
import { recordChannelEngagement } from '@/lib/campaigns/channel-preference'
import type { AutomationTriggerType } from '@/types'

/**
 * Brevo webhook endpoint for email delivery events.
 *
 * Brevo sends POST requests with event payloads like:
 * {
 *   "event": "delivered",
 *   "email": "recipient@example.com",
 *   "message-id": "<brevo-message-id>",
 *   "date": "2026-12-12 10:00:00",
 *   "ts_event": 1702382400
 * }
 *
 * Authentication: Token-based via query parameter or Authorization header.
 */

// Webhook authentication token
const BREVO_WEBHOOK_TOKEN = process.env.BREVO_WEBHOOK_TOKEN || 'm4e_brevo_webhook_2026_secure'

// Map Brevo event names to our internal status values
const EVENT_STATUS_MAP: Record<string, EmailStatus> = {
  delivered: 'delivered',
  opened: 'opened',
  unique_opened: 'opened',
  click: 'clicked',
  hard_bounce: 'bounced',
  soft_bounce: 'bounced',
  spam: 'spam',
  blocked: 'spam',
  invalid: 'error',
  deferred: 'sent', // still in transit, keep as sent
  error: 'error',
  unsubscribed: 'spam', // treat unsubscribe as spam-level issue
  complaint: 'spam', // ISP complaint
  loaded_by_proxy: 'delivered', // proxy open = at least delivered
}

// Map Brevo events to automation trigger types
const EVENT_TRIGGER_MAP: Record<string, AutomationTriggerType> = {
  opened: 'email_opened',
  unique_opened: 'email_opened',
  click: 'email_clicked',
  hard_bounce: 'email_bounced',
  soft_bounce: 'email_bounced',
  invalid: 'email_bounced',
}

// Map Brevo events to channel engagement types
const EVENT_ENGAGEMENT_MAP: Record<string, 'email_opened' | 'email_clicked'> = {
  opened: 'email_opened',
  unique_opened: 'email_opened',
  click: 'email_clicked',
}

/**
 * Validate the webhook request token.
 * Brevo supports token auth via query param or header.
 */
function isAuthenticated(req: NextRequest): boolean {
  // Check query parameter (Brevo sends as ?token=xxx)
  const urlToken = req.nextUrl.searchParams.get('token')
  if (urlToken === BREVO_WEBHOOK_TOKEN) return true

  // Check Authorization header
  const authHeader = req.headers.get('authorization')
  if (authHeader) {
    const bearerToken = authHeader.replace(/^Bearer\s+/i, '')
    if (bearerToken === BREVO_WEBHOOK_TOKEN) return true
  }

  // Check custom header (some Brevo configs use this)
  const customToken = req.headers.get('x-brevo-token')
  if (customToken === BREVO_WEBHOOK_TOKEN) return true

  return false
}

/**
 * Look up the email_activity record by brevo_message_id to get
 * account_id and contact_id for automation triggers.
 */
async function lookupEmailActivity(
  brevoMessageId: string,
): Promise<{ accountId: string; contactId: string } | null> {
  try {
    const db = supabaseAdmin()
    const { data, error } = await db
      .from('email_activity')
      .select('account_id, contact_id')
      .eq('brevo_message_id', brevoMessageId)
      .limit(1)
      .single()

    if (error || !data?.account_id || !data?.contact_id) return null
    return { accountId: data.account_id, contactId: data.contact_id }
  } catch {
    return null
  }
}

export async function POST(req: NextRequest) {
  // Validate authentication
  if (!isAuthenticated(req)) {
    console.warn('[brevo-webhook] Unauthorized request from:', req.headers.get('x-forwarded-for') || 'unknown')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await req.json()

    // Brevo can send single events or arrays
    const events = Array.isArray(body) ? body : [body]

    let processed = 0
    let skipped = 0

    for (const event of events) {
      const eventType = event?.event
      const messageId = event?.['message-id']
      const timestamp = event?.date || event?.ts_event
        ? new Date((event.ts_event ?? 0) * 1000).toISOString()
        : undefined

      if (!eventType || !messageId) {
        console.warn('[brevo-webhook] Missing event or message-id:', JSON.stringify(event).slice(0, 200))
        skipped++
        continue
      }

      const status = EVENT_STATUS_MAP[eventType]
      if (!status) {
        console.warn('[brevo-webhook] Unknown event type:', eventType)
        skipped++
        continue
      }

      // Clean the message-id (Brevo sometimes wraps in angle brackets)
      const cleanId = messageId.replace(/^<|>$/g, '')

      await updateEmailStatus(cleanId, status, timestamp)

      // --- Cross-channel triggers & engagement tracking ---
      const triggerType = EVENT_TRIGGER_MAP[eventType]
      const engagementType = EVENT_ENGAGEMENT_MAP[eventType]

      if (triggerType || engagementType) {
        const activity = await lookupEmailActivity(cleanId)
        if (activity) {
          // Fire automation trigger (non-blocking)
          if (triggerType) {
            runAutomationsForTrigger({
              accountId: activity.accountId,
              triggerType,
              contactId: activity.contactId,
            }).catch((err) =>
              console.error('[brevo-webhook] Trigger fire failed:', err),
            )
          }

          // Record channel engagement (non-blocking)
          if (engagementType) {
            recordChannelEngagement(
              activity.accountId,
              activity.contactId,
              'email',
              engagementType,
            ).catch((err) =>
              console.error('[brevo-webhook] Engagement record failed:', err),
            )
          }
        }
      }

      processed++
    }

    console.log(`[brevo-webhook] Processed ${processed} events, skipped ${skipped}`)
    return NextResponse.json({ ok: true, processed, skipped }, { status: 200 })
  } catch (err) {
    console.error('[brevo-webhook] Error processing webhook:', err)
    // Always return 200 to prevent Brevo from retrying
    return NextResponse.json({ ok: true }, { status: 200 })
  }
}

// Health check endpoint
export async function GET(req: NextRequest) {
  // Allow unauthenticated health checks but show auth status
  const authenticated = isAuthenticated(req)
  return NextResponse.json(
    {
      status: 'ok',
      service: 'brevo-webhook',
      authenticated,
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  )
}
