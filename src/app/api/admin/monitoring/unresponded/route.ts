import { NextResponse, type NextRequest } from 'next/server'
import { checkUnrespondedMessages } from '@/lib/notifications/unresponded-monitor'

/**
 * GET /api/admin/monitoring/unresponded
 *
 * Checks for unresponded conversations and sends email notifications
 * to account owners. Protected by AUTOMATION_CRON_SECRET.
 *
 * Call periodically via cron (e.g. every 15–30 minutes).
 */
export async function GET(request: NextRequest) {
  // Verify cron secret
  const cronSecret = process.env.AUTOMATION_CRON_SECRET
  if (!cronSecret) {
    return NextResponse.json(
      { error: 'AUTOMATION_CRON_SECRET not configured' },
      { status: 500 }
    )
  }

  const authHeader =
    request.headers.get('x-automation-cron-secret') ||
    request.headers.get('authorization')?.replace('Bearer ', '')

  if (authHeader !== cronSecret) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const result = await checkUnrespondedMessages()

    return NextResponse.json({
      success: true,
      ...result,
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    console.error('[unresponded-monitor] API error:', err)
    return NextResponse.json(
      { error: 'Failed to check unresponded messages' },
      { status: 500 }
    )
  }
}
