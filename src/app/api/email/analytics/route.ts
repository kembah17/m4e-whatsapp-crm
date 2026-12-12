import { NextRequest, NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'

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

    // Fetch all activity within the date range
    const { data: rows } = await db
      .from('email_activity')
      .select('status, source, subject, opened_at, clicked_at, delivered_at, bounced_at, created_at')
      .eq('account_id', accountId)
      .gte('created_at', startISO)
      .order('created_at', { ascending: true })

    const all = rows || []

    // Summary metrics
    const totalSent = all.length
    const delivered = all.filter(r => r.status === 'delivered' || r.status === 'opened' || r.status === 'clicked').length
    const opened = all.filter(r => r.status === 'opened' || r.status === 'clicked').length
    const clicked = all.filter(r => r.status === 'clicked').length
    const bounced = all.filter(r => r.status === 'bounced').length

    const summary = {
      total_sent: totalSent,
      delivered,
      opened,
      clicked,
      bounced,
      delivery_rate: totalSent > 0 ? Math.round((delivered / totalSent) * 1000) / 10 : 0,
      open_rate: totalSent > 0 ? Math.round((opened / totalSent) * 1000) / 10 : 0,
      click_rate: totalSent > 0 ? Math.round((clicked / totalSent) * 1000) / 10 : 0,
      bounce_rate: totalSent > 0 ? Math.round((bounced / totalSent) * 1000) / 10 : 0,
    }

    // Month-over-month comparison
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const previousMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    const previousMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59)

    const { data: currentMonthRows } = await db
      .from('email_activity')
      .select('status')
      .eq('account_id', accountId)
      .gte('created_at', currentMonthStart.toISOString())

    const { data: previousMonthRows } = await db
      .from('email_activity')
      .select('status')
      .eq('account_id', accountId)
      .gte('created_at', previousMonthStart.toISOString())
      .lte('created_at', previousMonthEnd.toISOString())

    const cm = currentMonthRows || []
    const pm = previousMonthRows || []

    const countByStatus = (arr: typeof cm) => ({
      total: arr.length,
      delivered: arr.filter(r => r.status === 'delivered' || r.status === 'opened' || r.status === 'clicked').length,
      opened: arr.filter(r => r.status === 'opened' || r.status === 'clicked').length,
      clicked: arr.filter(r => r.status === 'clicked').length,
    })

    const currentMonth = countByStatus(cm)
    const previousMonth = countByStatus(pm)

    const pctChange = (curr: number, prev: number) => {
      if (prev === 0) return curr > 0 ? 100 : 0
      return Math.round(((curr - prev) / prev) * 1000) / 10
    }

    const comparison = {
      current_month: currentMonth,
      previous_month: previousMonth,
      trends: {
        total: pctChange(currentMonth.total, previousMonth.total),
        delivered: pctChange(currentMonth.delivered, previousMonth.delivered),
        opened: pctChange(currentMonth.opened, previousMonth.opened),
        clicked: pctChange(currentMonth.clicked, previousMonth.clicked),
      },
    }

    // Daily volume for chart (last N days)
    const dailyMap = new Map<string, { sent: number; delivered: number; opened: number }>()
    for (let i = 0; i < days; i++) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      const key = d.toISOString().split('T')[0]
      dailyMap.set(key, { sent: 0, delivered: 0, opened: 0 })
    }

    for (const row of all) {
      const key = row.created_at.split('T')[0]
      const entry = dailyMap.get(key)
      if (entry) {
        entry.sent++
        if (row.status === 'delivered' || row.status === 'opened' || row.status === 'clicked') {
          entry.delivered++
        }
        if (row.status === 'opened' || row.status === 'clicked') {
          entry.opened++
        }
      }
    }

    const daily_volume = Array.from(dailyMap.entries())
      .map(([date, counts]) => ({ date, ...counts }))
      .sort((a, b) => a.date.localeCompare(b.date))

    // Performance by source
    const sourceMap = new Map<string, { total: number; delivered: number; opened: number; clicked: number }>()
    for (const row of all) {
      const src = row.source || 'unknown'
      if (!sourceMap.has(src)) {
        sourceMap.set(src, { total: 0, delivered: 0, opened: 0, clicked: 0 })
      }
      const entry = sourceMap.get(src)!
      entry.total++
      if (row.status === 'delivered' || row.status === 'opened' || row.status === 'clicked') entry.delivered++
      if (row.status === 'opened' || row.status === 'clicked') entry.opened++
      if (row.status === 'clicked') entry.clicked++
    }

    const by_source = Array.from(sourceMap.entries())
      .map(([source, counts]) => ({ source, ...counts }))
      .sort((a, b) => b.total - a.total)

    // Top subjects by open rate (min 2 sends)
    const subjectMap = new Map<string, { total: number; opened: number }>()
    for (const row of all) {
      const subj = row.subject || '(no subject)'
      if (!subjectMap.has(subj)) {
        subjectMap.set(subj, { total: 0, opened: 0 })
      }
      const entry = subjectMap.get(subj)!
      entry.total++
      if (row.status === 'opened' || row.status === 'clicked') entry.opened++
    }

    const top_subjects = Array.from(subjectMap.entries())
      .map(([subject, counts]) => ({
        subject,
        total: counts.total,
        opened: counts.opened,
        open_rate: counts.total > 0 ? Math.round((counts.opened / counts.total) * 1000) / 10 : 0,
      }))
      .filter(s => s.total >= 2)
      .sort((a, b) => b.open_rate - a.open_rate)
      .slice(0, 10)

    return NextResponse.json({
      summary,
      comparison,
      daily_volume,
      by_source,
      top_subjects,
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}
