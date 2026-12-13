import { NextRequest, NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'

/**
 * GET /api/analytics/cross-channel
 * Unified cross-channel analytics combining WhatsApp and Email metrics.
 *
 * Query params:
 *   - days: number of days to look back (default 30, max 90)
 */
export async function GET(req: NextRequest) {
  try {
    const { accountId } = await getCurrentAccount()
    const url = new URL(req.url)
    const days = Math.min(90, Math.max(1, parseInt(url.searchParams.get('days') || '30', 10)))

    const db = supabaseAdmin()
    const now = new Date()
    const startDate = new Date(now)
    startDate.setDate(startDate.getDate() - days)
    const startISO = startDate.toISOString()

    // ── 1. Fetch WhatsApp messages ──────────────────────────
    const { data: waRows } = await db
      .from('messages')
      .select('contact_id, sender_type, status, created_at')
      .eq('account_id', accountId)
      .gte('created_at', startISO)
      .order('created_at', { ascending: true })

    const waAll = waRows || []

    // ── 2. Fetch Email activity ─────────────────────────────
    const { data: emailRows } = await db
      .from('email_activity')
      .select('contact_id, status, opened_at, clicked_at, delivered_at, bounced_at, created_at')
      .eq('account_id', accountId)
      .gte('created_at', startISO)
      .order('created_at', { ascending: true })

    const emailAll = emailRows || []

    // ── 3. Combined Reach ───────────────────────────────────
    // Outbound WhatsApp: sender_type = 'agent'
    const waOutbound = waAll.filter(m => m.sender_type === 'agent')
    const waContactIds = new Set(waOutbound.map(m => m.contact_id).filter(Boolean))
    const emailContactIds = new Set(emailAll.map(e => e.contact_id).filter(Boolean))

    const bothChannels = new Set(
      [...waContactIds].filter(id => emailContactIds.has(id))
    )
    const waOnly = new Set(
      [...waContactIds].filter(id => !emailContactIds.has(id))
    )
    const emailOnly = new Set(
      [...emailContactIds].filter(id => !waContactIds.has(id))
    )
    const allUnique = new Set([...waContactIds, ...emailContactIds])

    const combinedReach = {
      whatsapp_only: waOnly.size,
      email_only: emailOnly.size,
      both_channels: bothChannels.size,
      total_unique: allUnique.size,
    }

    // ── 4. Channel Comparison ───────────────────────────────
    // WhatsApp metrics (outbound only for sent/delivered/read)
    const waSent = waOutbound.length
    const waDelivered = waOutbound.filter(m =>
      m.status === 'delivered' || m.status === 'read' || m.status === 'replied'
    ).length
    const waRead = waOutbound.filter(m =>
      m.status === 'read' || m.status === 'replied'
    ).length
    // Replies are inbound messages from customers
    const waReplied = waAll.filter(m => m.sender_type === 'customer').length

    // Email metrics
    const emailSent = emailAll.length
    const emailDelivered = emailAll.filter(e =>
      e.status === 'delivered' || e.status === 'opened' || e.status === 'clicked'
    ).length
    const emailOpened = emailAll.filter(e =>
      e.status === 'opened' || e.status === 'clicked'
    ).length
    const emailClicked = emailAll.filter(e => e.status === 'clicked').length

    const channelComparison = {
      whatsapp: {
        sent: waSent,
        delivered: waDelivered,
        read: waRead,
        replied: waReplied,
        delivery_rate: waSent > 0 ? Math.round((waDelivered / waSent) * 1000) / 10 : 0,
        read_rate: waSent > 0 ? Math.round((waRead / waSent) * 1000) / 10 : 0,
        reply_rate: waSent > 0 ? Math.round((waReplied / waSent) * 1000) / 10 : 0,
      },
      email: {
        sent: emailSent,
        delivered: emailDelivered,
        opened: emailOpened,
        clicked: emailClicked,
        delivery_rate: emailSent > 0 ? Math.round((emailDelivered / emailSent) * 1000) / 10 : 0,
        open_rate: emailSent > 0 ? Math.round((emailOpened / emailSent) * 1000) / 10 : 0,
        click_rate: emailSent > 0 ? Math.round((emailClicked / emailSent) * 1000) / 10 : 0,
      },
    }

    // ── 5. Daily Volume by Channel ──────────────────────────
    const dailyMap = new Map<string, { whatsapp_sent: number; email_sent: number; total: number }>()
    for (let i = 0; i < days; i++) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      const key = d.toISOString().split('T')[0]
      dailyMap.set(key, { whatsapp_sent: 0, email_sent: 0, total: 0 })
    }

    for (const row of waOutbound) {
      const key = row.created_at.split('T')[0]
      const entry = dailyMap.get(key)
      if (entry) {
        entry.whatsapp_sent++
        entry.total++
      }
    }

    for (const row of emailAll) {
      const key = row.created_at.split('T')[0]
      const entry = dailyMap.get(key)
      if (entry) {
        entry.email_sent++
        entry.total++
      }
    }

    const dailyVolume = Array.from(dailyMap.entries())
      .map(([date, counts]) => ({ date, ...counts }))
      .sort((a, b) => a.date.localeCompare(b.date))

    // ── 6. Channel Preference Distribution ──────────────────
    const { data: prefRows } = await db
      .from('contacts')
      .select('primary_channel')
      .eq('account_id', accountId)

    const prefCounts: Record<string, number> = { whatsapp: 0, email: 0, none: 0 }
    for (const row of (prefRows || [])) {
      const ch = row.primary_channel || 'none'
      prefCounts[ch] = (prefCounts[ch] || 0) + 1
    }

    const channelPreference = Object.entries(prefCounts)
      .map(([channel, count]) => ({ channel, count }))
      .sort((a, b) => b.count - a.count)

    // ── 7. Dual-Channel Effectiveness ───────────────────────
    // Compare response rates for contacts reached on both channels vs single
    const waRepliedContacts = new Set(
      waAll.filter(m => m.sender_type === 'customer').map(m => m.contact_id).filter(Boolean)
    )

    const bothCount = bothChannels.size
    const singleCount = waOnly.size + emailOnly.size

    // Contacts reached on both who replied via WhatsApp
    const bothReplied = [...bothChannels].filter(id => waRepliedContacts.has(id)).length
    // Contacts reached on single channel (WA only) who replied
    const singleReplied = [...waOnly].filter(id => waRepliedContacts.has(id)).length

    const dualChannelEffectiveness = {
      both_channels: {
        reached: bothCount,
        responded: bothReplied,
        response_rate: bothCount > 0 ? Math.round((bothReplied / bothCount) * 1000) / 10 : 0,
      },
      single_channel: {
        reached: singleCount,
        responded: singleReplied,
        response_rate: singleCount > 0 ? Math.round((singleReplied / singleCount) * 1000) / 10 : 0,
      },
    }

    return NextResponse.json({
      combined_reach: combinedReach,
      channel_comparison: channelComparison,
      daily_volume: dailyVolume,
      channel_preference: channelPreference,
      dual_channel_effectiveness: dualChannelEffectiveness,
      period: { days, since: startISO },
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}
