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

    const db = supabaseAdmin()

    // Fetch stats
    const { data: allRows } = await db
      .from('email_activity')
      .select('status', { count: 'exact' })
      .eq('account_id', accountId)

    const stats = {
      total: allRows?.length || 0,
      delivered: allRows?.filter(r => r.status === 'delivered').length || 0,
      opened: allRows?.filter(r => r.status === 'opened').length || 0,
      clicked: allRows?.filter(r => r.status === 'clicked').length || 0,
      bounced: allRows?.filter(r => r.status === 'bounced').length || 0,
      error: allRows?.filter(r => r.status === 'error').length || 0,
      spam: allRows?.filter(r => r.status === 'spam').length || 0,
      sent: allRows?.filter(r => r.status === 'sent').length || 0,
    }

    // Fetch paginated activity
    let query = db
      .from('email_activity')
      .select('*', { count: 'exact' })
      .eq('account_id', accountId)
      .order('created_at', { ascending: false })

    if (contactId) query = query.eq('contact_id', contactId)
    if (status) query = query.eq('status', status)
    if (source) query = query.eq('source', source)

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
