import { NextRequest, NextResponse } from 'next/server'
import { updateEmailStatus, type EmailStatus } from '@/lib/email/activity-logger'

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
 */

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
  unsubscribed: 'spam',
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Brevo can send single events or arrays
    const events = Array.isArray(body) ? body : [body]

    for (const event of events) {
      const eventType = event?.event
      const messageId = event?.['message-id']
      const timestamp = event?.date || event?.ts_event
        ? new Date((event.ts_event ?? 0) * 1000).toISOString()
        : undefined

      if (!eventType || !messageId) {
        console.warn('[brevo-webhook] Missing event or message-id:', JSON.stringify(event).slice(0, 200))
        continue
      }

      const status = EVENT_STATUS_MAP[eventType]
      if (!status) {
        console.warn('[brevo-webhook] Unknown event type:', eventType)
        continue
      }

      // Clean the message-id (Brevo sometimes wraps in angle brackets)
      const cleanId = messageId.replace(/^<|>$/g, '')

      await updateEmailStatus(cleanId, status, timestamp)
    }

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (err) {
    console.error('[brevo-webhook] Error processing webhook:', err)
    // Always return 200 to prevent Brevo from retrying
    return NextResponse.json({ ok: true }, { status: 200 })
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json(
    { status: 'ok', service: 'brevo-webhook', timestamp: new Date().toISOString() },
    { status: 200 },
  )
}
