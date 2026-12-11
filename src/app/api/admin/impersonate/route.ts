import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'
import crypto from 'crypto'

// In-memory rate limiter (per-process; resets on deploy)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // 15 minutes

function checkRateLimit(adminId: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(adminId)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(adminId, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return true
  }
  if (entry.count >= RATE_LIMIT_MAX) return false
  entry.count++
  return true
}

async function verifySuperAdmin(): Promise<{ userId: string; email: string } | NextResponse> {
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
  return { userId: user.id, email: user.email || '' }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await verifySuperAdmin()
    if (auth instanceof NextResponse) return auth

    // Rate limit check
    if (!checkRateLimit(auth.userId)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Max 5 impersonations per 15 minutes.' },
        { status: 429 }
      )
    }

    const body = await req.json()
    const { accountId } = body

    if (!accountId) {
      return NextResponse.json(
        { error: 'accountId is required' },
        { status: 400 }
      )
    }

    const admin = supabaseAdmin()

    // Prevent impersonating own account (super admin)
    const { data: targetProfile, error: targetErr } = await admin
      .from('profiles')
      .select('email, full_name, is_super_admin, user_id')
      .eq('account_id', accountId)
      .eq('account_role', 'owner')
      .maybeSingle()

    if (targetErr || !targetProfile?.email) {
      return NextResponse.json(
        { error: 'Could not find account owner' },
        { status: 404 }
      )
    }

    if (targetProfile.user_id === auth.userId) {
      return NextResponse.json(
        { error: 'Cannot impersonate your own account' },
        { status: 400 }
      )
    }

    // Block impersonating other super admins
    if (targetProfile.is_super_admin) {
      return NextResponse.json(
        { error: 'Cannot impersonate another super admin' },
        { status: 403 }
      )
    }

    const ownerEmail = targetProfile.email
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

    // Generate a magic link for the owner — redirects to /auth/callback
    // which exchanges the code server-side, replacing the admin session
    const { data: linkData, error: linkErr } = await admin.auth.admin.generateLink({
      type: 'magiclink',
      email: ownerEmail,
      options: {
        redirectTo: siteUrl + '/auth/callback?next=/dashboard',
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

    await admin.from('client_provisioning_log').insert({
      account_id: accountId,
      action: 'admin_impersonation',
      performed_by: auth.userId,
      details: {
        target_email: ownerEmail,
        ip_address: ipAddress,
      },
    })

    // Create a signed impersonation state so the UI can show a banner
    // and the admin can return to their own session.
    // We use HMAC-SHA256 with the app's encryption key.
    const secret = process.env.ENCRYPTION_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'fallback'
    const impersonationPayload = JSON.stringify({
      adminId: auth.userId,
      adminEmail: auth.email,
      targetEmail: ownerEmail,
      targetAccountId: accountId,
      issuedAt: Date.now(),
      expiresAt: Date.now() + 60 * 60 * 1000, // 1 hour max
    })
    const signature = crypto
      .createHmac('sha256', secret)
      .update(impersonationPayload)
      .digest('hex')

    const impersonationToken = Buffer.from(
      JSON.stringify({ payload: impersonationPayload, sig: signature })
    ).toString('base64url')

    // Return the magic link URL + impersonation token
    // The client will set the token as a cookie before opening the link
    return NextResponse.json({
      url: linkData.properties.action_link,
      impersonationToken,
      targetEmail: ownerEmail,
      targetName: targetProfile.full_name || ownerEmail,
    })
  } catch (err) {
    console.error('[admin/impersonate] POST error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
