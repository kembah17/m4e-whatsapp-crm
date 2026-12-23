// ============================================================
// Client Provisioning Library
// Super-admin operations for onboarding new M4E clients.
// ============================================================

import { supabaseAdmin } from '@/lib/ecommerce/admin-client'
import { sendPlatformEmail, type PlatformEmailResult } from '@/lib/email/platform-email'
import type { SubscriptionTier, PackageKey } from '@/lib/billing/plans'
import { autoApplyIndustryBundles } from '@/lib/bundles/auto-apply'
import { isTestPhaseActive, getTestPhaseTrialEnd } from '@/lib/test-phase'
import { getOrCreateFeatureAccess, updateAccountTier } from '@/lib/tier-gating'
import type { FeatureTier } from '@/types/business-growth'


// ── Bundle Auto-Apply Feature Flag ──────────────────────────
// When enabled, newly provisioned accounts automatically receive
// industry-specific pipelines, automations, segments, tags, support
// categories, and flow templates via autoApplyIndustryBundles().
// Currently DISABLED pending UX study — we want clients to see the
// bundle selection UI during onboarding rather than having everything
// silently pre-populated. Enable once the onboarding wizard has a
// "Review your setup" step that shows what was auto-created.
const AUTO_APPLY_BUNDLES_ON_PROVISION = false

// ── Types ────────────────────────────────────────────────────

export interface ProvisionClientParams {
  businessName: string
  ownerName: string
  ownerEmail: string
  ownerPhone?: string
  industry: string
  businessSize?: string
  subscriptionTier?: SubscriptionTier
  packageKey?: PackageKey
  industryBundleId?: string
  businessEmail?: string
  cacStatus: 'provided' | 'alternative_docs' | 'm4e_provisioned'
  cacDocumentUrl?: string
  clientAddress?: string
  sendWelcomeEmail?: boolean
  temporaryPassword?: string
}

export interface ProvisionResult {
  accountId: string
  userId: string
  temporaryPassword: string
  emailSent: boolean
  emailError?: string
}

export interface OnboardingTaskDef {
  key: string
  title: string
  category: 'setup' | 'data' | 'whatsapp' | 'training' | 'launch'
  sort_order: number
}

// ── Password Generation ─────────────────────────────────────

function generateTemporaryPassword(length = 12): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
  const lower = 'abcdefghjkmnpqrstuvwxyz'
  const digits = '23456789'
  const symbols = '!@#$%&*'
  const all = upper + lower + digits + symbols

  // Ensure at least one of each category
  const parts = [
    upper[Math.floor(Math.random() * upper.length)],
    lower[Math.floor(Math.random() * lower.length)],
    digits[Math.floor(Math.random() * digits.length)],
    symbols[Math.floor(Math.random() * symbols.length)],
  ]

  for (let i = parts.length; i < length; i++) {
    parts.push(all[Math.floor(Math.random() * all.length)])
  }

  // Shuffle
  for (let i = parts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [parts[i], parts[j]] = [parts[j], parts[i]]
  }

  return parts.join('')
}

// ── Default Onboarding Tasks ────────────────────────────────

export function getDefaultOnboardingTasks(
  packageKey?: PackageKey,
  _industry?: string
): OnboardingTaskDef[] {
  const tasks: OnboardingTaskDef[] = [
    { key: 'account_created', title: 'Account Created', category: 'setup', sort_order: 1 },
    { key: 'subscription_set', title: 'Subscription Tier Configured', category: 'setup', sort_order: 2 },
    { key: 'industry_bundle', title: 'Industry Bundle Applied', category: 'setup', sort_order: 3 },
  ]

  if (packageKey) {
    tasks.push({
      key: 'package_assigned',
      title: 'Package Assigned and Campaigns Scheduled',
      category: 'setup',
      sort_order: 4,
    })
  }

  tasks.push(
    { key: 'whatsapp_connected', title: 'WhatsApp Business Connected', category: 'whatsapp', sort_order: 5 },
    { key: 'contacts_imported', title: 'Initial Contacts Imported', category: 'data', sort_order: 6 },
    { key: 'products_imported', title: 'Products or Services Imported', category: 'data', sort_order: 7 },
    { key: 'first_template', title: 'First Message Template Created', category: 'whatsapp', sort_order: 8 },
    { key: 'pipeline_configured', title: 'Sales Pipeline Configured', category: 'setup', sort_order: 9 },
    { key: 'team_trained', title: 'Client Team Trained', category: 'training', sort_order: 10 },
    { key: 'first_campaign', title: 'First Campaign Launched', category: 'launch', sort_order: 11 },
    { key: 'handover_complete', title: 'Handover to Client Complete', category: 'launch', sort_order: 12 },
  )

  return tasks
}

// ── Welcome Email ───────────────────────────────────────────

function buildWelcomeEmailHtml(params: {
  businessName: string
  ownerName: string
  email: string
  temporaryPassword: string
}): string {
  const { businessName, ownerName, email, temporaryPassword } = params
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#1a1a2e;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#1a1a2e;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background-color:#16213e;border-radius:12px;overflow:hidden;">
        <!-- Header -->
        <tr><td style="background:linear-gradient(135deg,#1a1a2e,#16213e);padding:40px 40px 20px;text-align:center;">
          <h1 style="color:#d4af37;font-size:28px;margin:0 0 8px;">Welcome to M4E</h1>
          <p style="color:#c0c0c0;font-size:14px;margin:0;">Business Growth Engine</p>
        </td></tr>
        <!-- Body -->
        <tr><td style="padding:30px 40px;">
          <p style="color:#e0e0e0;font-size:16px;line-height:1.6;margin:0 0 20px;">
            Hello ${ownerName},
          </p>
          <p style="color:#e0e0e0;font-size:16px;line-height:1.6;margin:0 0 20px;">
            Your Business Growth Engine account for <strong style="color:#d4af37;">${businessName}</strong> is ready.
          </p>
          <!-- Credentials Box -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0f3460;border-radius:8px;border:1px solid #d4af3740;margin:20px 0;">
            <tr><td style="padding:20px;">
              <p style="color:#d4af37;font-size:14px;font-weight:bold;margin:0 0 12px;">Your Login Credentials</p>
              <p style="color:#e0e0e0;font-size:14px;margin:0 0 8px;"><strong>Email:</strong> ${email}</p>
              <p style="color:#e0e0e0;font-size:14px;margin:0;"><strong>Temporary Password:</strong> ${temporaryPassword}</p>
            </td></tr>
          </table>
          <p style="color:#ff6b6b;font-size:14px;line-height:1.5;margin:0 0 20px;">
            Please change your password immediately after your first login.
          </p>
          <!-- CTA Button -->
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td align="center" style="padding:10px 0 20px;">
              <a href="https://crm.marketing4effect.com/getting-started" style="display:inline-block;background:linear-gradient(135deg,#d4af37,#b8962e);color:#1a1a2e;font-size:16px;font-weight:bold;padding:14px 32px;border-radius:8px;text-decoration:none;">Get Started</a>
            </td></tr>
          </table>
          <p style="color:#a0a0a0;font-size:14px;line-height:1.5;margin:0 0 10px;">
            Need help? Contact us at <a href="mailto:support@marketing4effect.com" style="color:#d4af37;">support@marketing4effect.com</a>
          </p>
        </td></tr>
        <!-- Footer -->
        <tr><td style="background-color:#0f3460;padding:20px 40px;border-top:1px solid #d4af3720;">
          <p style="color:#808080;font-size:11px;line-height:1.5;margin:0;text-align:center;">
            Marketing4Effect Ltd. | Lagos, Nigeria<br/>
            This email contains your account credentials. If you did not request this, please contact us immediately.<br/>
            Compliant with Nigeria Data Protection Regulation (NDPR).
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export async function sendWelcomeEmail(params: {
  businessName: string
  ownerName: string
  email: string
  temporaryPassword: string
  accountId?: string
  logoUrl?: string | null
}): Promise<PlatformEmailResult> {
  return sendPlatformEmail({
    toEmail: params.email,
    toName: params.ownerName,
    subject: `Welcome to M4E Business Growth Engine - ${params.businessName}`,
    bodyHtml: buildWelcomeEmailHtml(params),
    bodyText: `Hello ${params.ownerName}, your M4E Business Growth Engine account for ${params.businessName} is ready. Email: ${params.email} | Temporary Password: ${params.temporaryPassword} | Please change your password after first login. Get started: https://crm.marketing4effect.com/getting-started`,
    source: 'welcome',
    accountId: params.accountId || null,
    logoUrl: params.logoUrl || null,
    businessName: 'Marketing4Effect',
  })
}

// ── Main Provisioning Function ──────────────────────────────

export async function provisionClient(
  params: ProvisionClientParams,
  performedByUserId: string
): Promise<ProvisionResult> {
  const db = supabaseAdmin()
  const tempPassword = params.temporaryPassword || generateTemporaryPassword()

  let userId: string
  let accountId: string
  let isRetry = false

  // ── Step 1-3: Resolve or create auth user + account ───────

  // Check if a user with this email already exists
  const { data: listData, error: listError } = await db.auth.admin.listUsers()
  if (listError) {
    throw new Error(`Failed to list users for idempotency check: ${listError.message}`)
  }

  const existingUser = listData.users.find(
    (u) => u.email?.toLowerCase() === params.ownerEmail.toLowerCase()
  )

  if (existingUser) {
    // User exists — check if fully provisioned or orphaned
    const { data: existingAccount } = await db
      .from('accounts')
      .select('id, provisioned_at')
      .eq('owner_user_id', existingUser.id)
      .maybeSingle()

    if (existingAccount?.provisioned_at) {
      throw new Error(
        'A client account for this email already exists and is fully provisioned. ' +
        'Use the client management page to modify it.'
      )
    }

    // Orphaned account — reuse existing user and account
    console.log(
      `[provisioning] Found orphaned account for ${params.ownerEmail}, resuming provisioning`
    )
    userId = existingUser.id
    isRetry = true

    // Find the account (may exist via trigger)
    const { data: profile } = await db
      .from('profiles')
      .select('account_id')
      .eq('user_id', userId)
      .maybeSingle()

    if (!profile?.account_id) {
      throw new Error(
        `Orphaned auth user found for ${params.ownerEmail} but no profile/account exists. ` +
        'Please delete the auth user manually and retry.'
      )
    }

    accountId = profile.account_id
  } else {
    // No existing user — create fresh
    const { data: authData, error: authError } = await db.auth.admin.createUser({
      email: params.ownerEmail,
      password: tempPassword,
      email_confirm: true,
    })

    if (authError || !authData.user) {
      throw new Error(`Failed to create auth user: ${authError?.message || 'Unknown error'}`)
    }

    userId = authData.user.id

    // 2. Wait for the signup trigger to create profile + account
    await new Promise((resolve) => setTimeout(resolve, 500))

    // 3. Find the account created by the trigger
    const { data: profile, error: profileErr } = await db
      .from('profiles')
      .select('account_id')
      .eq('user_id', userId)
      .maybeSingle()

    if (profileErr || !profile?.account_id) {
      throw new Error(
        `Profile or account not created by trigger: ${profileErr?.message || 'No account_id found'}. ` +
        'The auth user was created — you can safely retry this provisioning and the existing user will be reused.'
      )
    }

    accountId = profile.account_id
  }

  // ── Steps 4-9: Configure account (wrapped for resilience) ─

  let emailResult: PlatformEmailResult = { success: false, error: 'Email not attempted' }

  try {
    // 4. Update the account with business details
    const { error: accountErr } = await db
      .from('accounts')
      .update({
        name: params.businessName,
        business_name: params.businessName,
        subscription_tier: isTestPhaseActive() ? 'professional' : (params.subscriptionTier || 'starter'),
        subscription_status: isTestPhaseActive() ? 'trial' : (params.subscriptionTier ? 'active' : 'trial'),
        trial_ends_at: isTestPhaseActive()
          ? getTestPhaseTrialEnd()
          : (!params.subscriptionTier ? new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString() : null),
        industry: params.industry,
        business_size: params.businessSize || null,
        cac_status: params.cacStatus,
        cac_document_url: params.cacDocumentUrl || null,
        provisioned_by: performedByUserId,
        provisioned_at: new Date().toISOString(),
        client_phone: params.ownerPhone || null,
        client_email: params.ownerEmail,
        business_email: params.businessEmail || null,
        client_address: params.clientAddress || null,
        assigned_package: params.packageKey || null,
        package_start_date: params.packageKey ? new Date().toISOString().split('T')[0] : null,
        // Admin-provisioned clients skip the self-service onboarding wizard
        // since the admin has already configured industry, package, subscription, etc.
        onboarding_completed: true,
        onboarding_step: 5,
      })
      .eq('id', accountId)

    if (accountErr) {
      throw new Error(`Failed to update account: ${accountErr.message}`)
    }

    // 4b. Create feature_access_config with correct tier limits
    const provisionedTier = (isTestPhaseActive() ? 'professional' : (params.subscriptionTier || 'starter')) as FeatureTier
    await getOrCreateFeatureAccess(accountId)  // Creates row with starter-tier defaults
    if (provisionedTier !== 'starter') {
      await updateAccountTier(accountId, provisionedTier)  // Upgrade to higher tier if specified
    }

    // 5. Update the profile
    const { error: profUpdateErr } = await db
      .from('profiles')
      .update({
        full_name: params.ownerName,
        account_role: 'owner',
      })
      .eq('user_id', userId)

    if (profUpdateErr) {
      console.error('[provisioning] Failed to update profile:', profUpdateErr)
    }

    // 6. Apply industry bundle if provided
    if (params.industryBundleId) {
      try {
        const bundleUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/bundles/apply`
        await fetch(bundleUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bundleId: params.industryBundleId,
            accountId,
          }),
        })
      } catch (err) {
        console.error('[provisioning] Bundle apply failed (non-fatal):', err)
      }
    }

    // 7. Create default onboarding tasks (clean up old ones on retry)
    if (isRetry) {
      await db
        .from('client_onboarding_tasks')
        .delete()
        .eq('account_id', accountId)
    }

    const tasks = getDefaultOnboardingTasks(params.packageKey, params.industry)
    const taskRows = tasks.map((t) => ({
      account_id: accountId,
      task_key: t.key,
      task_title: t.title,
      task_category: t.category,
      sort_order: t.sort_order,
      status: t.key === 'account_created' || t.key === 'subscription_set'
        ? 'completed'
        : 'pending',
      completed_by: t.key === 'account_created' || t.key === 'subscription_set'
        ? performedByUserId
        : null,
      completed_at: t.key === 'account_created' || t.key === 'subscription_set'
        ? new Date().toISOString()
        : null,
    }))

    const { error: tasksErr } = await db
      .from('client_onboarding_tasks')
      .insert(taskRows)

    if (tasksErr) {
      console.error('[provisioning] Failed to create onboarding tasks:', tasksErr)
    }

    // 8. Log the provisioning action
    await db.from('client_provisioning_log').insert({
      account_id: accountId,
      action: isRetry ? 'client_reprovisioned' : 'client_provisioned',
      performed_by: performedByUserId,
      details: {
        business_name: params.businessName,
        owner_email: params.ownerEmail,
        subscription_tier: isTestPhaseActive() ? 'professional' : (params.subscriptionTier || 'starter'),
        package_key: params.packageKey || null,
        industry: params.industry,
        cac_status: params.cacStatus,
        industry_bundle_id: params.industryBundleId || null,
        business_email: params.businessEmail || null,
        is_retry: isRetry,
      },
    })

    // 9a. Auto-apply industry bundles (if feature flag enabled)
    if (AUTO_APPLY_BUNDLES_ON_PROVISION && params.industry) {
      try {
        const bundleResult = await autoApplyIndustryBundles(accountId, userId)
        if (bundleResult.errors.length > 0) {
          console.warn('[provisioning] Bundle auto-apply partial errors:', bundleResult.errors)
        }
      } catch (err) {
        // Non-fatal — account is still usable without bundles
        console.error('[provisioning] Bundle auto-apply failed (non-fatal):', err)
      }
    }

        // 9. Send welcome email if requested
    if (params.sendWelcomeEmail !== false) {
      // Fetch logo_url for the branded email
      let logoUrl: string | null = null
      try {
        const { data: acctLogo } = await db
          .from('accounts')
          .select('logo_url')
          .eq('id', accountId)
          .maybeSingle()
        logoUrl = acctLogo?.logo_url || null
      } catch (_) { /* non-fatal */ }

      emailResult = await sendWelcomeEmail({
        businessName: params.businessName,
        ownerName: params.ownerName,
        email: params.ownerEmail,
        temporaryPassword: tempPassword,
        accountId,
        logoUrl,
      })
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    throw new Error(
      `Provisioning failed at configuration stage: ${message}. ` +
      'The auth user and account exist — you can safely retry this provisioning ' +
      'and the existing records will be reused automatically.'
    )
  }

  return {
    accountId,
    userId,
    temporaryPassword: tempPassword,
    emailSent: emailResult.success,
    emailError: emailResult.error,
  }
}
