import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
)

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams
  const accountId = params.get('account_id')
  const hasEmail = params.get('has_email') === 'true'

  if (!accountId) {
    return NextResponse.json({ error: 'account_id required' }, { status: 400 })
  }

  let query = supabaseAdmin
    .from('contacts')
    .select('id', { count: 'exact', head: true })
    .eq('account_id', accountId)

  if (hasEmail) {
    query = query.not('email', 'is', null)
  }

  const { count, error } = await query
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ count: count ?? 0 })
}
