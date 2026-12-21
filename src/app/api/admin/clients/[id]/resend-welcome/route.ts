import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'
import { sendWelcomeEmail } from '@/lib/admin/client-provisioning'
import crypto from 'crypto'

/**
 * POST /api/admin/clients/[id]/resend-welcome
 *
 * Resends the welcome email to a client with a new temporary password.
 * Requires super_admin. Updates the auth user's password.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id: accountId } = await params

    // Auth: super admin only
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

    // Look up the account
    const { data: account, error: accountErr } = await admin
      .from('accounts')
      .select('id, name, logo_url')
      .eq('id', accountId)
      .maybeSingle()

    if (accountErr || !account) {
      return NextResponse.json({ error: 'Account not found' }, { status: 404 })
    }

    // Look up the owner profile
    const { data: ownerProfile, error: ownerErr } = await admin
      .from('profiles')
      .select('user_id, full_name, email')
      .eq('account_id', accountId)
      .eq('account_role', 'owner')
      .maybeSingle()

    if (ownerErr || !ownerProfile) {
      return NextResponse.json(
        { error: 'No owner profile found for this account' },
        { status: 404 },
      )
    }

    // Generate a new temporary password that meets Supabase complexity requirements
    // Must contain: lowercase, uppercase, and digit
    const randomPart = crypto.randomBytes(4).toString('base64url').slice(0, 6)
    const tempPassword = 'M4e' + randomPart + '7'

    // Update the auth user's password
    const { error: updateErr } = await admin.auth.admin.updateUserById(
      ownerProfile.user_id,
      { password: tempPassword },
    )

    if (updateErr) {
      return NextResponse.json(
        { error: `Failed to reset password: ${updateErr.message}` },
        { status: 500 },
      )
    }

    // Send the welcome email
    const emailResult = await sendWelcomeEmail({
      businessName: account.name,
      ownerName: ownerProfile.full_name || 'Client',
      email: ownerProfile.email,
      temporaryPassword: tempPassword,
      accountId: account.id,
      logoUrl: account.logo_url || null,
    })

    // Log the action (non-fatal)
    const { error: logErr } = await admin
      .from('activity_log')
      .insert({
        account_id: accountId,
        user_id: user.id,
        action: 'resend_welcome_email',
        details: {
          recipient: ownerProfile.email,
          emailSent: emailResult.success,
          emailError: emailResult.error || null,
        },
      })
    if (logErr) console.warn('Activity log failed:', logErr.message)

    if (!emailResult.success) {
      return NextResponse.json(
        {
          error: `Password reset but email failed: ${emailResult.error}`,
          passwordReset: true,
          temporaryPassword: tempPassword,
        },
        { status: 207 },
      )
    }

    return NextResponse.json({
      success: true,
      message: `Welcome email resent to ${ownerProfile.email}`,
      temporaryPassword: tempPassword,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to resend welcome email'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
