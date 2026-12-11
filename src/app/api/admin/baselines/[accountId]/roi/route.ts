import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'
import { generateROIComparison } from '@/lib/baselines/capture'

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

// GET - Get ROI comparison for an account
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ accountId: string }> }
) {
  try {
    const auth = await verifySuperAdmin()
    if (auth instanceof NextResponse) return auth

    const { accountId } = await params
    const comparison = await generateROIComparison(accountId)

    if (!comparison) {
      return NextResponse.json(
        { comparison: null, message: 'Not enough baseline data for comparison' },
        { status: 200 }
      )
    }

    return NextResponse.json({ comparison })
  } catch (err) {
    console.error('[admin/baselines/[accountId]/roi] GET error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
