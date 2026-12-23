import { NextResponse, type NextRequest } from 'next/server'
import { checkUnrespondedMessages } from '@/lib/notifications/unresponded-monitor'

export const runtime = 'nodejs'

/**
 * GET /api/cron/unresponded
 *
 * Vercel Cron job that checks for unresponded WhatsApp conversations
 * and sends email digest notifications to account owners.
 *
 * Runs every 30 minutes via Vercel Cron.
 * Also detects URGENT keywords and sends priority alerts.
 */
export async function GET(request: NextRequest) {
  // Verify Vercel cron secret (same pattern as other cron routes)
  const authHeader = request.headers.get('authorization')
  const cronSecret = process.env.CRON_SECRET

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await checkUnrespondedMessages()

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      ...result,
    })
  } catch (error) {
    console.error('[CRON] Unresponded monitor error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    )
  }
}
