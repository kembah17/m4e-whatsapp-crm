import type { SubscriptionTier } from '@/lib/billing/plans'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'
import {
  getIndustryKBTemplate,
  getIndustrySystemPrompt,
} from '@/lib/ai/industry-knowledge'

// ── Tier Eligibility ───────────────────────────────────────────────────────

export const CHATBOT_ELIGIBLE_TIERS: SubscriptionTier[] = [
  'professional',
  'business',
  'enterprise',
]

export function isChatbotEligible(tier: SubscriptionTier): boolean {
  return CHATBOT_ELIGIBLE_TIERS.includes(tier)
}

// ── Tier Change Handler ────────────────────────────────────────────────────

export async function handleTierChange(
  accountId: string,
  oldTier: SubscriptionTier,
  newTier: SubscriptionTier,
  industry?: string,
  businessName?: string,
): Promise<{ action: 'seeded' | 'disabled' | 'none'; message: string }> {
  const wasEligible = isChatbotEligible(oldTier)
  const isNowEligible = isChatbotEligible(newTier)

  if (!wasEligible && isNowEligible) {
    // UPGRADE: Seed KB and enable chatbot
    await seedIndustryKnowledgeBase(accountId, industry, businessName)
    return {
      action: 'seeded',
      message: 'AI Chatbot activated and knowledge base seeded.',
    }
  }

  if (wasEligible && !isNowEligible) {
    // DOWNGRADE: Disable chatbot but keep KB data
    await disableChatbot(accountId)
    return {
      action: 'disabled',
      message:
        'AI Chatbot disabled. Knowledge base preserved for future reactivation.',
    }
  }

  return { action: 'none', message: 'No chatbot changes needed.' }
}

// ── Seed Knowledge Base ────────────────────────────────────────────────────

export async function seedIndustryKnowledgeBase(
  accountId: string,
  industry?: string,
  businessName?: string,
): Promise<{ seeded: number; skipped: boolean }> {
  const admin = supabaseAdmin()

  // 1. Check if KB entries already exist (don't re-seed)
  const { count } = await admin
    .from('ai_knowledge_base')
    .select('id', { count: 'exact', head: true })
    .eq('account_id', accountId)

  if (count && count > 0) {
    // KB already has entries — don't overwrite custom data
    // Just ensure chatbot is enabled
    await enableChatbot(accountId, industry, businessName)
    return { seeded: 0, skipped: true }
  }

  // 2. Get industry KB template
  const template = industry ? getIndustryKBTemplate(industry) : null

  if (!template) {
    // No industry template available — just enable chatbot with generic prompt
    await enableChatbot(accountId, industry, businessName)
    return { seeded: 0, skipped: true }
  }

  // 3. Seed knowledge base entries
  const entries = template.entries.map((entry) => ({
    account_id: accountId,
    question: entry.question,
    answer: entry.answer,
    category: entry.category,
    priority: entry.priority,
    keywords: entry.keywords,
    source: 'industry_template' as const,
    is_active: true,
    created_at: new Date().toISOString(),
  }))

  const { error: insertError } = await admin
    .from('ai_knowledge_base')
    .insert(entries)

  if (insertError) {
    console.error(
      `[chatbot-tier-gate] Failed to seed KB for ${accountId}:`,
      insertError.message,
    )
    // Still enable chatbot even if KB seeding fails
    await enableChatbot(accountId, industry, businessName)
    return { seeded: 0, skipped: false }
  }

  // 4. Enable chatbot with industry-specific system prompt
  await enableChatbot(accountId, industry, businessName)

  return { seeded: entries.length, skipped: false }
}

// ── Enable / Disable Chatbot ───────────────────────────────────────────────

async function enableChatbot(
  accountId: string,
  industry?: string,
  businessName?: string,
): Promise<void> {
  const admin = supabaseAdmin()
  const systemPrompt =
    industry && businessName
      ? getIndustrySystemPrompt(industry, businessName)
      : 'You are a helpful AI assistant for this business. Be friendly, professional, and helpful. If you do not know the answer, offer to connect the customer with a team member.'

  // Upsert chatbot config
  const { error } = await admin.from('ai_chatbot_config').upsert(
    {
      account_id: accountId,
      is_enabled: true,
      system_prompt: systemPrompt,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'account_id' },
  )

  if (error) {
    console.error(
      `[chatbot-tier-gate] Failed to enable chatbot for ${accountId}:`,
      error.message,
    )
  }
}

export async function disableChatbot(accountId: string): Promise<void> {
  const admin = supabaseAdmin()

  // Disable chatbot but preserve all KB data and config
  const { error } = await admin
    .from('ai_chatbot_config')
    .update({
      is_enabled: false,
      updated_at: new Date().toISOString(),
    })
    .eq('account_id', accountId)

  if (error) {
    console.error(
      `[chatbot-tier-gate] Failed to disable chatbot for ${accountId}:`,
      error.message,
    )
  }
}

// ── Utility ────────────────────────────────────────────────────────────────

export function getChatbotMessageLimit(
  tier: SubscriptionTier,
): number | 'unlimited' {
  switch (tier) {
    case 'professional':
      return 100
    case 'business':
    case 'enterprise':
      return 'unlimited'
    default:
      return 0
  }
}
