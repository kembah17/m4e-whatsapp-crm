import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'
import { captureOnboardingBaseline, type ManualMetrics } from '@/lib/baselines/capture'

async function verifySuperAdmin(): Promise<{ userId: string } | NextResponse> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const admin = supabaseAdmin()
  const { data: profile } = await admin
    .from('profiles')
    .select('is_super_admin')
    .eq('user_id', user.id)
    .maybeSingle()
  if (!profile?.is_super_admin) {
    return NextResponse.json({ error: 'Forbidden: Super admin only' }, { status: 403 })
  }
  return { userId: user.id }
}

// POST - Create or update a baseline with manual metrics
export async function POST(req: NextRequest) {
  try {
    const auth = await verifySuperAdmin()
    if (auth instanceof NextResponse) return auth

    const body = await req.json()
    const { accountId, ...metrics } = body as { accountId: string } & ManualMetrics

    if (!accountId) {
      return NextResponse.json(
        { error: 'accountId is required' },
        { status: 400 }
      )
    }

    const baseline = await captureOnboardingBaseline(
      accountId,
      metrics,
      auth.userId
    )

    return NextResponse.json({ baseline })
  } catch (err) {
    console.error('[admin/baselines] POST error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET - List baselines (optionally filtered by accountId)
export async function GET(req: NextRequest) {
  try {
    const auth = await verifySuperAdmin()
    if (auth instanceof NextResponse) return auth

    const { searchParams } = new URL(req.url)
    const accountId = searchParams.get('accountId')

    const db = supabaseAdmin()
    let query = db
      .from('client_baselines')
      .select('*')
      .order('captured_at', { ascending: false })

    if (accountId) {
      query = query.eq('account_id', accountId)
    }

    const { data, error } = await query.limit(100)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ baselines: data })
  } catch (err) {
    console.error('[admin/baselines] GET error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
