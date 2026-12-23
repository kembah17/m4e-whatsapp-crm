import { supabaseAdmin } from '@/lib/ecommerce/admin-client';
import { isTestPhaseActive, getTestPhaseTier } from '@/lib/test-phase'
import type { FeatureAccessConfig, FeatureTier } from '@/types/business-growth';
import { FEATURE_TIER_MAP } from '@/types/business-growth';

// Tier hierarchy: higher index = higher tier
const TIER_HIERARCHY: FeatureTier[] = ['free', 'starter', 'professional', 'business', 'enterprise'];

function tierLevel(tier: FeatureTier): number {
  return TIER_HIERARCHY.indexOf(tier);
}

/**
 * Get the effective tier for an account, considering test phase override.
 * During test phase, all accounts are treated as Professional tier.
 * Only upgrades, never downgrades (enterprise accounts stay enterprise).
 */
export function getEffectiveTier(accountTier: FeatureTier): FeatureTier {
  if (isTestPhaseActive()) {
    const testTier = getTestPhaseTier()
    // Only upgrade, never downgrade
    return tierLevel(testTier) > tierLevel(accountTier) ? testTier : accountTier
  }
  return accountTier
}

/**
 * Authoritative tier defaults for all 12 limits.
 * Values match the CRM platform page (public-facing promises).
 * "Unlimited" = 999999 in code/DB.
 */
const tierDefaults: Record<FeatureTier, Partial<FeatureAccessConfig>> = {
  free: {
    max_contacts: 100,
    max_team_members: 1,
    max_branches: 1,
    max_pipelines: 1,
    max_products: 10,
    max_broadcasts_per_month: 50,
    max_campaigns: 2,
    max_automations: 1,
    max_whatsapp_flows: 0,
    max_ai_chatbot_msgs_per_month: 0,
    max_ai_queries_per_day: 5,
    max_invoices_per_month: 5,
  },
  starter: {
    max_contacts: 500,
    max_team_members: 2,
    max_branches: 1,
    max_pipelines: 1,
    max_products: 50,
    max_broadcasts_per_month: 500,
    max_campaigns: 4,
    max_automations: 3,
    max_whatsapp_flows: 0,
    max_ai_chatbot_msgs_per_month: 0,
    max_ai_queries_per_day: 10,
    max_invoices_per_month: 20,
  },
  professional: {
    max_contacts: 2000,
    max_team_members: 5,
    max_branches: 3,
    max_pipelines: 3,
    max_products: 200,
    max_broadcasts_per_month: 2000,
    max_campaigns: 10,
    max_automations: 10,
    max_whatsapp_flows: 3,
    max_ai_chatbot_msgs_per_month: 100,
    max_ai_queries_per_day: 50,
    max_invoices_per_month: 100,
  },
  business: {
    max_contacts: 999999,
    max_team_members: 999999,
    max_branches: 999999,
    max_pipelines: 999999,
    max_products: 999999,
    max_broadcasts_per_month: 10000,
    max_campaigns: 14,
    max_automations: 999999,
    max_whatsapp_flows: 999999,
    max_ai_chatbot_msgs_per_month: 999999,
    max_ai_queries_per_day: 200,
    max_invoices_per_month: 500,
  },
  enterprise: {
    max_contacts: 999999,
    max_team_members: 999999,
    max_branches: 999999,
    max_pipelines: 999999,
    max_products: 999999,
    max_broadcasts_per_month: 999999,
    max_campaigns: 999999,
    max_automations: 999999,
    max_whatsapp_flows: 999999,
    max_ai_chatbot_msgs_per_month: 999999,
    max_ai_queries_per_day: 999999,
    max_invoices_per_month: 999999,
  },
};

/**
 * Check if a tier meets or exceeds the required tier.
 */
export function tierMeetsRequirement(currentTier: FeatureTier, requiredTier: FeatureTier): boolean {
  return tierLevel(currentTier) >= tierLevel(requiredTier);
}

/**
 * Get the feature access configuration for an account.
 * Returns null if no config exists (defaults to starter).
 */
export async function getFeatureAccess(accountId: string): Promise<FeatureAccessConfig | null> {
  const { data, error } = await supabaseAdmin()
    .from('feature_access_config')
    .select('*')
    .eq('account_id', accountId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching feature access:', error);
    return null;
  }
  return data as FeatureAccessConfig | null;
}

/**
 * Get or create feature access config with defaults.
 */
export async function getOrCreateFeatureAccess(accountId: string): Promise<FeatureAccessConfig> {
  const existing = await getFeatureAccess(accountId);
  if (existing) return existing;

  // Create default starter-tier config with all 12 limits
  // New accounts start on starter tier with 14-day trial
  const defaults = {
    account_id: accountId,
    current_tier: 'starter' as FeatureTier,
    feature_overrides: {},
    max_contacts: 500,
    max_team_members: 2,
    max_branches: 1,
    max_pipelines: 1,
    max_products: 50,
    max_broadcasts_per_month: 500,
    max_campaigns: 4,
    max_automations: 3,
    max_whatsapp_flows: 0,
    max_ai_chatbot_msgs_per_month: 0,
    max_ai_queries_per_day: 10,
    max_invoices_per_month: 20,
    upsell_prompts_shown: {},
    upsell_cooldown_days: 7,
    preview_features: [],
  };

  const { data, error } = await supabaseAdmin()
    .from('feature_access_config')
    .insert(defaults)
    .select()
    .single();

  if (error) {
    console.error('Error creating feature access:', error);
    // Return a synthetic config
    return {
      ...defaults,
      id: '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as FeatureAccessConfig;
  }
  return data as FeatureAccessConfig;
}

/**
 * Check if an account can access a specific feature.
 * Returns { allowed, tier_required, preview, reason }
 */
export async function canAccessFeature(
  accountId: string,
  featureName: string
): Promise<{
  allowed: boolean;
  tier_required?: FeatureTier;
  preview?: boolean;
  reason?: string;
}> {
  const config = await getOrCreateFeatureAccess(accountId);

  // Check feature overrides first (admin can grant/revoke specific features)
  if (config.feature_overrides[featureName] === true) {
    return { allowed: true, reason: 'override_granted' };
  }
  if (config.feature_overrides[featureName] === false) {
    return { allowed: false, reason: 'override_revoked' };
  }

  // Check preview features
  if (config.preview_features.includes(featureName)) {
    const previewExpired = config.preview_expires_at
      ? new Date(config.preview_expires_at) < new Date()
      : false;

    if (!previewExpired) {
      return { allowed: true, preview: true, reason: 'preview_active' };
    }
  }

  // Check tier requirement
  const requiredTier = FEATURE_TIER_MAP[featureName];
  if (!requiredTier) {
    // Unknown feature - allow by default
    return { allowed: true, reason: 'no_tier_requirement' };
  }

  if (tierMeetsRequirement(getEffectiveTier(config.current_tier), requiredTier)) {
    return { allowed: true };
  }

  return {
    allowed: false,
    tier_required: requiredTier,
    reason: 'tier_insufficient',
  };
}

/**
 * Check if an upsell prompt should be shown (respects cooldown).
 */
export async function showUpsellPrompt(
  accountId: string,
  featureName: string
): Promise<{ show: boolean; tier_required?: FeatureTier }> {
  const config = await getOrCreateFeatureAccess(accountId);
  const requiredTier = FEATURE_TIER_MAP[featureName];

  if (!requiredTier || tierMeetsRequirement(getEffectiveTier(config.current_tier), requiredTier)) {
    return { show: false };
  }

  // Check cooldown
  const lastShown = config.upsell_prompts_shown[featureName];
  if (lastShown) {
    const lastDate = new Date(lastShown);
    const cooldownMs = config.upsell_cooldown_days * 24 * 60 * 60 * 1000;
    if (Date.now() - lastDate.getTime() < cooldownMs) {
      return { show: false };
    }
  }

  return { show: true, tier_required: requiredTier };
}

/**
 * Record that an upsell prompt was shown.
 */
export async function recordUpsellShown(
  accountId: string,
  featureName: string
): Promise<void> {
  const config = await getOrCreateFeatureAccess(accountId);
  const updatedPrompts = {
    ...config.upsell_prompts_shown,
    [featureName]: new Date().toISOString(),
  };

  await supabaseAdmin()
    .from('feature_access_config')
    .update({
      upsell_prompts_shown: updatedPrompts,
      last_upsell_shown_at: new Date().toISOString(),
    })
    .eq('account_id', accountId);
}

/**
 * Get usage limits and current usage for an account.
 */
export async function getUsageLimits(accountId: string): Promise<{
  contacts: { current: number; max: number };
  broadcasts: { current: number; max: number };
  campaigns: { current: number; max: number };
  invoices: { current: number; max: number };
  ai_queries: { current: number; max: number };
}> {
  const config = await getOrCreateFeatureAccess(accountId);

  // Get current counts
  const [contactsRes, broadcastsRes, campaignsRes, invoicesRes] = await Promise.all([
    supabaseAdmin()
      .from('contacts')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId),
    supabaseAdmin()
      .from('broadcasts')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId)
      .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()),
    supabaseAdmin()
      .from('campaigns')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId),
    supabaseAdmin()
      .from('invoices')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId)
      .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()),
  ]);

  // During test phase, use effective tier limits (professional or higher)
  const effectiveTier = getEffectiveTier(config.current_tier)
  const effectiveLimits = effectiveTier !== config.current_tier
    ? tierDefaults[effectiveTier]
    : config

  return {
    contacts: { current: contactsRes.count ?? 0, max: effectiveLimits.max_contacts ?? config.max_contacts },
    broadcasts: { current: broadcastsRes.count ?? 0, max: effectiveLimits.max_broadcasts_per_month ?? config.max_broadcasts_per_month },
    campaigns: { current: campaignsRes.count ?? 0, max: effectiveLimits.max_campaigns ?? config.max_campaigns },
    invoices: { current: invoicesRes.count ?? 0, max: effectiveLimits.max_invoices_per_month ?? config.max_invoices_per_month },
    ai_queries: { current: 0, max: effectiveLimits.max_ai_queries_per_day ?? config.max_ai_queries_per_day },
  };
}

/**
 * Check if a specific usage limit has been reached.
 */
export async function isWithinLimit(
  accountId: string,
  limitType: 'contacts' | 'broadcasts' | 'campaigns' | 'invoices' | 'ai_queries'
): Promise<boolean> {
  const limits = await getUsageLimits(accountId);
  const limit = limits[limitType];
  return limit.current < limit.max;
}

/**
 * Check if an account has reached a specific limit using the DB function.
 * Returns { allowed, current, max, percentage, approaching_limit, at_limit }
 */
export async function checkAccountLimit(
  accountId: string,
  limitName: string
): Promise<{
  allowed: boolean;
  current: number;
  max: number;
  percentage: number;
  approaching_limit: boolean;
  at_limit: boolean;
}> {
  const { data, error } = await supabaseAdmin()
    .rpc('check_account_limit', {
      p_account_id: accountId,
      p_limit_name: limitName,
    });

  if (error || !data) {
    console.error('Error checking limit:', error);
    return { allowed: true, current: 0, max: 999999, percentage: 0, approaching_limit: false, at_limit: false };
  }

  // During test phase, always allow (professional tier limits are generous)
  if (isTestPhaseActive()) {
    return { ...data, allowed: true, approaching_limit: false, at_limit: false };
  }

  return data as {
    allowed: boolean;
    current: number;
    max: number;
    percentage: number;
    approaching_limit: boolean;
    at_limit: boolean;
  };
}

/**
 * Update the account tier (admin only).
 */
export async function updateAccountTier(
  accountId: string,
  newTier: FeatureTier,
  overrides?: Partial<Pick<FeatureAccessConfig,
    'max_contacts' | 'max_team_members' | 'max_branches' | 'max_pipelines' |
    'max_products' | 'max_broadcasts_per_month' | 'max_campaigns' |
    'max_automations' | 'max_whatsapp_flows' | 'max_ai_chatbot_msgs_per_month' |
    'max_invoices_per_month' | 'max_ai_queries_per_day' | 'feature_overrides' |
    'preview_features' | 'preview_expires_at'
  >>
): Promise<FeatureAccessConfig | null> {
  const config = await getOrCreateFeatureAccess(accountId);

  const updates = {
    current_tier: newTier,
    ...tierDefaults[newTier],
    ...overrides,
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabaseAdmin()
    .from('feature_access_config')
    .update(updates)
    .eq('id', config.id)
    .select()
    .single();

  if (error) {
    console.error('Error updating tier:', error);
    return null;
  }
  return data as FeatureAccessConfig;
}

/**
 * Get feature list with access status for display.
 */
export function getFeatureList(currentTier: FeatureTier): Array<{
  feature: string;
  label: string;
  tier_required: FeatureTier;
  accessible: boolean;
}> {
  const featureLabels: Record<string, string> = {
    inbox: 'Inbox',
    contacts: 'Contacts',
    quick_replies: 'Quick Replies',
    broadcasts: 'Broadcasts',
    products: 'Products',
    pipelines: 'Pipelines',
    debt_book: 'Debt Book',
    invoices: 'Invoices',
    inventory: 'Inventory',
    installments: 'Installment Plans',
    trust_score: 'Trust Score',
    voice_transcription: 'Voice Transcription',
    receipt_scanner: 'Receipt Scanner',
    price_negotiation: 'Price Negotiation',
    referrals: 'Referral Programme',
    loyalty: 'Loyalty Programme',
    ai_insights: 'AI Business Insights',
    campaigns: 'Campaigns',
    funnel: 'Funnel Engine',
    ecommerce: 'E-Commerce',
    public_api: 'Public API',
    white_label: 'White Label',
    multi_branch: 'Multi-Branch',
  };

  return Object.entries(FEATURE_TIER_MAP).map(([feature, requiredTier]) => ({
    feature,
    label: featureLabels[feature] || feature,
    tier_required: requiredTier,
    accessible: tierMeetsRequirement(currentTier, requiredTier),
  }));
}

/**
 * Tier display metadata.
 */
export const TIER_DISPLAY: Record<FeatureTier, {
  label: string;
  color: string;
  price: string;
  description: string;
}> = {
  free: {
    label: 'Trial Expired',
    color: 'text-red-400 bg-red-500/10 border-red-500/30',
    price: 'Subscribe to continue',
    description: 'Trial period has ended. Subscribe to continue using the platform.',
  },
  starter: {
    label: 'Starter',
    color: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    price: '₦50,000/mo',
    description: 'Essential CRM features for small businesses. 14-day free trial.',
  },
  professional: {
    label: 'Professional',
    color: 'text-[#C9A84C] bg-[#C9A84C]/10 border-[#C9A84C]/30',
    price: '₦120,000/mo',
    description: 'Financial tools and AI-powered features',
  },
  business: {
    label: 'Business',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    price: '₦250,000/mo',
    description: 'Growth tools, loyalty, and advanced analytics',
  },
  enterprise: {
    label: 'Enterprise',
    color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    price: 'Custom',
    description: 'Full platform access with white-label options',
  },
};
