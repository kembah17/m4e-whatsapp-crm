import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'
import { handleTierChange } from '@/lib/ai/chatbot-tier-gate'
import type { SubscriptionTier } from '@/lib/billing/plans'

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

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifySuperAdmin()
    if (auth instanceof NextResponse) return auth

    const { id } = await params
    const admin = supabaseAdmin()

    // Fetch account
    const { data: account, error: accountErr } = await admin
      .from('accounts')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (accountErr || !account) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 })
    }

    // Fetch owner profile
    const { data: ownerProfile } = await admin
      .from('profiles')
      .select('user_id, full_name, email, account_role')
      .eq('account_id', id)
      .eq('account_role', 'owner')
      .maybeSingle()

    // Fetch onboarding tasks
    const { data: tasks } = await admin
      .from('client_onboarding_tasks')
      .select('*')
      .eq('account_id', id)
      .order('sort_order', { ascending: true })

    // Fetch provisioning log
    const { data: logs } = await admin
      .from('client_provisioning_log')
      .select('*')
      .eq('account_id', id)
      .order('created_at', { ascending: false })
      .limit(50)

    // Contact count
    const { count: contactCount } = await admin
      .from('contacts')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', id)

    // WhatsApp status
    const { data: waConfig } = await admin
      .from('whatsapp_config')
      .select('status, phone_number_id, connected_at')
      .eq('account_id', id)
      .maybeSingle()

    // Onboarding progress
    const totalTasks = tasks?.length || 0
    const completedTasks = tasks?.filter((t) => t.status === 'completed').length || 0
    const onboardingProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    return NextResponse.json({
      client: {
        ...account,
        owner: ownerProfile || null,
        contact_count: contactCount || 0,
        whatsapp: waConfig || null,
        onboarding_progress: onboardingProgress,
        onboarding_total: totalTasks,
        onboarding_completed: completedTasks,
      },
      tasks: tasks || [],
      logs: logs || [],
    })
  } catch (err) {
    console.error('[admin/clients/[id]] GET error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifySuperAdmin()
    if (auth instanceof NextResponse) return auth

    const { id } = await params
    const body = await req.json()
    const admin = supabaseAdmin()

    // Allowed update fields
    const allowedFields = [
      'name', 'business_name', 'subscription_tier', 'subscription_status',
      'industry', 'business_size', 'cac_status', 'cac_document_url',
      'client_phone', 'client_email', 'client_address',
      'assigned_package', 'package_start_date', 'business_email', 'logo_url',
    ]

    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() }
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field] = body[field]
      }
    }

    // Fetch current account data before update (for tier change detection)
    let oldTier: SubscriptionTier | null = null
    if (updates.subscription_tier) {
      const { data: current } = await admin
        .from('accounts')
        .select('subscription_tier, industry, business_name')
        .eq('id', id)
        .maybeSingle()
      if (current) {
        oldTier = (current.subscription_tier || 'free') as SubscriptionTier
      }
    }

    const { data: updated, error: updateErr } = await admin
      .from('accounts')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle()

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 })
    }

    // Handle subscription tier change — auto-seed or disable chatbot
    let chatbotAction: { action: string; message: string } | null = null
    if (oldTier && updates.subscription_tier && updated) {
      const newTier = updates.subscription_tier as SubscriptionTier
      if (oldTier !== newTier) {
        try {
          chatbotAction = await handleTierChange(
            id,
            oldTier,
            newTier,
            updated.industry,
            updated.business_name,
          )

          // Log chatbot tier change
          await admin.from('client_provisioning_log').insert({
            account_id: id,
            action: 'chatbot_tier_change',
            performed_by: auth.userId,
            details: {
              old_tier: oldTier,
              new_tier: newTier,
              chatbot_action: chatbotAction.action,
              chatbot_message: chatbotAction.message,
            },
          })
        } catch (err) {
          console.error('[admin/clients/[id]] Chatbot tier change error:', err)
          // Don't fail the update — chatbot change is secondary
        }
      }
    }

    // Log the change
    await admin.from('client_provisioning_log').insert({
      account_id: id,
      action: 'client_updated',
      performed_by: auth.userId,
      details: { updated_fields: Object.keys(updates).filter((k) => k !== 'updated_at') },
    })

    return NextResponse.json({
      client: updated,
      ...(chatbotAction ? { chatbot: chatbotAction } : {}),
    })
  } catch (err) {
    console.error('[admin/clients/[id]] PUT error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifySuperAdmin()
    if (auth instanceof NextResponse) return auth

    const { id } = await params
    const admin = supabaseAdmin()

    // Verify the account exists
    const { data: account, error: accountErr } = await admin
      .from('accounts')
      .select('id, name, business_name')
      .eq('id', id)
      .maybeSingle()

    if (accountErr || !account) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 })
    }

    // SAFETY GUARD: Prevent deletion of super_admin or agency owner accounts
    const { data: ownerCheck } = await admin
      .from('profiles')
      .select('user_id, is_super_admin, account_role')
      .eq('account_id', id)
      .maybeSingle()

    if (ownerCheck?.is_super_admin) {
      return NextResponse.json(
        { error: 'Cannot delete the agency owner account. This account has super admin privileges and is required for platform operation.' },
        { status: 403 }
      )
    }

    // Get the owner profile to find the auth user ID
    const { data: ownerProfile } = await admin
      .from('profiles')
      .select('user_id')
      .eq('account_id', id)
      .eq('account_role', 'owner')
      .maybeSingle()

    // Delete related records that may not have ON DELETE CASCADE
    // Order matters: delete dependent records first
    const tablesToClean = [
      'client_onboarding_tasks',
      'client_provisioning_log',
      'contact_consents',
      'package_campaign_schedule',
      'package_milestones',
      'campaign_triggers',
      'campaigns',
    ]

    for (const table of tablesToClean) {
      const { error } = await admin
        .from(table)
        .delete()
        .eq('account_id', id)
      if (error) {
        console.warn(`[admin/clients/[id]] DELETE: Failed to clean ${table}:`, error.message)
        // Continue - table might not exist or have no matching rows
      }
    }

    // Delete the account record (cascades to contacts, whatsapp_config, profiles, etc.)
    const { error: deleteErr } = await admin
      .from('accounts')
      .delete()
      .eq('id', id)

    if (deleteErr) {
      console.error('[admin/clients/[id]] DELETE: Failed to delete account:', deleteErr)
      return NextResponse.json(
        { error: `Failed to delete account: ${deleteErr.message}` },
        { status: 500 }
      )
    }

    // Delete the auth user if we found one
    if (ownerProfile?.user_id) {
      const { error: authErr } = await admin.auth.admin.deleteUser(
        ownerProfile.user_id
      )
      if (authErr) {
        console.warn('[admin/clients/[id]] DELETE: Failed to delete auth user:', authErr.message)
        // Don't fail the request - account data is already deleted
      }
    }

    // Log the deletion (to server logs since the provisioning log table rows are deleted)
    console.log(
      `[admin/clients/[id]] DELETE: Client "${account.business_name || account.name}" (${id}) deleted by super admin ${auth.userId}`
    )

    return NextResponse.json({
      success: true,
      message: `Client "${account.business_name || account.name}" and all associated data permanently deleted`,
    })
  } catch (err) {
    console.error('[admin/clients/[id]] DELETE error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
