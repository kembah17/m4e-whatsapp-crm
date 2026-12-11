import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'
import crypto from 'crypto'

/**
 * POST /api/admin/return-to-admin
 *
 * Validates the impersonation token, logs the exit, and signs out
 * the impersonated session. The client then redirects to /login.
 *
 * Security:
 * - Validates HMAC signature of the impersonation token
 * - Checks token expiry
 * - Logs the exit event
 * - Clears the impersonation cookie via Set-Cookie header
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { impersonationToken } = body

    if (!impersonationToken) {
      return NextResponse.json(
        { error: 'Missing impersonation token' },
        { status: 400 }
      )
    }

    // Decode and validate the token
    let payload: {
      adminId: string
      adminEmail: string
      targetEmail: string
      targetAccountId: string
      issuedAt: number
      expiresAt: number
    }

    try {
      // Base64url decode
      const decoded = JSON.parse(
        Buffer.from(impersonationToken, 'base64url').toString()
      )

      // Verify HMAC signature
      const secret =
        process.env.ENCRYPTION_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        'fallback'
      const expectedSig = crypto
        .createHmac('sha256', secret)
        .update(decoded.payload)
        .digest('hex')

      if (decoded.sig !== expectedSig) {
        console.error('[return-to-admin] Invalid signature')
        return NextResponse.json(
          { error: 'Invalid impersonation token' },
          { status: 403 }
        )
      }

      payload = JSON.parse(decoded.payload)

      // Check expiry
      if (Date.now() > payload.expiresAt) {
        return NextResponse.json(
          { error: 'Impersonation session expired' },
          { status: 410 }
        )
      }
    } catch {
      return NextResponse.json(
        { error: 'Malformed impersonation token' },
        { status: 400 }
      )
    }

    // Sign out the impersonated session
    const supabase = await createClient()
    await supabase.auth.signOut()

    // Log the exit
    const admin = supabaseAdmin()
    await admin.from('client_provisioning_log').insert({
      account_id: payload.targetAccountId,
      action: 'admin_impersonation_exit',
      performed_by: payload.adminId,
      details: {
        admin_email: payload.adminEmail,
        target_email: payload.targetEmail,
        session_duration_ms: Date.now() - payload.issuedAt,
      },
    })

    // Clear the impersonation cookie
    const response = NextResponse.json({ success: true })
    response.cookies.set('m4e_impersonation', '', {
      path: '/',
      maxAge: 0,
      sameSite: 'strict',
    })

    return response
  } catch (err) {
    console.error('[return-to-admin] Error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
