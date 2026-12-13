import { NextRequest, NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import {
  DEFAULT_WEEKLY_CAPS,
  MAX_WEEKLY_CAPS,
  invalidateAccountCaps,
} from '@/lib/campaigns/frequency-cap'

/**
 * GET /api/settings/frequency-caps
 * Returns the effective caps for the authenticated user's account.
 */
export async function GET() {
  try {
    const { accountId, role } = await getCurrentAccount()
    const db = supabaseAdmin()

    const { data: account } = await db
      .from('accounts')
      .select('frequency_caps')
      .eq('id', accountId)
      .single()

    const overrides = (account?.frequency_caps ?? {}) as Record<string, number>

    const channels = Object.keys(DEFAULT_WEEKLY_CAPS).map((channel) => {
      const defaultCap = DEFAULT_WEEKLY_CAPS[channel]!
      const maxCap = MAX_WEEKLY_CAPS[channel]!
      const current = overrides[channel] ?? defaultCap
      const effective = Math.max(1, Math.min(current, maxCap))

      return {
        channel,
        current: effective,
        default: defaultCap,
        max: maxCap,
        isCustom: channel in overrides,
      }
    })

    return NextResponse.json({
      channels,
      canEdit: role === 'owner' || role === 'admin',
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}

/**
 * PUT /api/settings/frequency-caps
 * Update per-account frequency caps. Admin+ only.
 * Body: { caps: { whatsapp?: number, email?: number, sms?: number } }
 */
export async function PUT(req: NextRequest) {
  try {
    const { accountId, role } = await getCurrentAccount()

    if (role !== 'owner' && role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    const body = await req.json()
    const caps = body.caps as Record<string, number> | undefined

    if (!caps || typeof caps !== 'object') {
      return NextResponse.json(
        { error: 'Invalid body: expected { caps: { channel: number } }' },
        { status: 400 },
      )
    }

    // Server-side sanitisation: only known channels, clamp to [1, max]
    const sanitised: Record<string, number> = {}
    for (const channel of Object.keys(DEFAULT_WEEKLY_CAPS)) {
      if (channel in caps) {
        const raw = Number(caps[channel])
        if (Number.isNaN(raw)) continue
        const max = MAX_WEEKLY_CAPS[channel]!
        sanitised[channel] = Math.max(1, Math.min(Math.round(raw), max))
      }
    }

    const db = supabaseAdmin()
    const { error } = await db
      .from('accounts')
      .update({
        frequency_caps: Object.keys(sanitised).length > 0 ? sanitised : null,
      })
      .eq('id', accountId)

    if (error) {
      console.error('[frequency-caps] update failed:', error)
      return NextResponse.json({ error: 'Failed to update caps' }, { status: 500 })
    }

    invalidateAccountCaps(accountId)

    return NextResponse.json({
      message: 'Frequency caps updated',
      caps: sanitised,
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}
