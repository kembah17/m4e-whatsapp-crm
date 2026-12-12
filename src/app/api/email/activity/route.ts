import { NextRequest, NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'

export async function GET(req: NextRequest) {
  try {
    const { accountId } = await getCurrentAccount()

    const url = new URL(req.url)
    const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10))
    const limit = Math.min(100, Math.max(1, parseInt(url.searchParams.get('limit') || '10', 10)))
    const contactId = url.searchParams.get('contact_id')
    const status = url.searchParams.get('status')
    const source = url.searchParams.get('source')
    const search = url.searchParams.get('search')
    const dateFrom = url.searchParams.get('date_from')
    const dateTo = url.searchParams.get('date_to')

    const db = supabaseAdmin()

    // Fetch stats (filtered by account only, not by search/filters)
    const { data: allRows } = await db
      .from('email_activity')
      .select('status', { count: 'exact' })
      .eq('account_id', accountId)

    const total = allRows?.length || 0
    const delivered = allRows?.filter(r => r.status === 'delivered').length || 0
    const opened = allRows?.filter(r => r.status === 'opened').length || 0
    const clicked = allRows?.filter(r => r.status === 'clicked').length || 0
    const bounced = allRows?.filter(r => r.status === 'bounced').length || 0
    const errorCount = allRows?.filter(r => r.status === 'error').length || 0
    const spam = allRows?.filter(r => r.status === 'spam').length || 0
    const sent = allRows?.filter(r => r.status === 'sent').length || 0

    const stats = {
      total,
      delivered,
      opened,
      clicked,
      bounced,
      error: errorCount,
      spam,
      sent,
      delivery_rate: total > 0 ? Math.round((delivered / total) * 1000) / 10 : 0,
      open_rate: total > 0 ? Math.round((opened / total) * 1000) / 10 : 0,
      click_rate: total > 0 ? Math.round((clicked / total) * 1000) / 10 : 0,
      bounce_rate: total > 0 ? Math.round((bounced / total) * 1000) / 10 : 0,
    }

    // Fetch paginated activity with filters
    let query = db
      .from('email_activity')
      .select('*', { count: 'exact' })
      .eq('account_id', accountId)
      .order('created_at', { ascending: false })

    if (contactId) query = query.eq('contact_id', contactId)
    if (status) query = query.eq('status', status)
    if (source) query = query.eq('source', source)

    // Search across recipient_email, recipient_name, subject
    if (search) {
      query = query.or(
        `recipient_email.ilike.%${search}%,recipient_name.ilike.%${search}%,subject.ilike.%${search}%`
      )
    }

    // Date range filters
    if (dateFrom) {
      query = query.gte('created_at', `${dateFrom}T00:00:00`)
    }
    if (dateTo) {
      query = query.lte('created_at', `${dateTo}T23:59:59`)
    }

    const offset = (page - 1) * limit
    query = query.range(offset, offset + limit - 1)

    const { data, count, error } = await query
    if (error) throw error

    return NextResponse.json({
      activities: data || [],
      total: count || 0,
      page,
      limit,
      stats,
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}
