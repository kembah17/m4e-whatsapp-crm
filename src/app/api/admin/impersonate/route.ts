import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'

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

export async function POST(req: NextRequest) {
  try {
    const auth = await verifySuperAdmin()
    if (auth instanceof NextResponse) return auth

    const body = await req.json()
    const { accountId } = body

    if (!accountId) {
      return NextResponse.json(
        { error: 'accountId is required' },
        { status: 400 }
      )
    }

    const admin = supabaseAdmin()

    // Get the account owner's email
    const { data: ownerProfile, error: ownerErr } = await admin
      .from('profiles')
      .select('email, full_name')
      .eq('account_id', accountId)
      .eq('account_role', 'owner')
      .maybeSingle()

    if (ownerErr || !ownerProfile?.email) {
      return NextResponse.json(
        { error: 'Could not find account owner' },
        { status: 404 }
      )
    }

    const ownerEmail = ownerProfile.email

    // Generate a magic link for the owner
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    const { data: linkData, error: linkErr } = await admin.auth.admin.generateLink({
      type: 'magiclink',
      email: ownerEmail,
      options: {
        redirectTo: siteUrl + '/dashboard',
      },
    })

    if (linkErr || !linkData?.properties?.action_link) {
      console.error('[impersonate] generateLink error:', linkErr)
      return NextResponse.json(
        { error: 'Failed to generate impersonation link' },
        { status: 500 }
      )
    }

    // Log the impersonation
    const ipAddress =
      req.headers.get('x-forwarded-for') ||
      req.headers.get('x-real-ip') ||
      'unknown'
    const userAgent = req.headers.get('user-agent') || 'unknown'

    await admin.from('impersonation_log').insert({
      admin_user_id: auth.userId,
      target_account_id: accountId,
      target_email: ownerEmail,
      ip_address: ipAddress,
      user_agent: userAgent,
    })

    // Also log to provisioning log for audit trail
    await admin.from('client_provisioning_log').insert({
      account_id: accountId,
      action: 'admin_impersonation',
      performed_by: auth.userId,
      details: {
        target_email: ownerEmail,
        ip_address: ipAddress,
      },
    })

    return NextResponse.json({ url: linkData.properties.action_link })
  } catch (err) {
    console.error('[admin/impersonate] POST error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
