import { createClient as createAdminClient, type SupabaseClient } from '@supabase/supabase-js'
import { getBundlesByIndustry } from './registry'
import { getTemplate } from '../automations/templates'
import { getFlowTemplate } from '../flows/templates'
import { insertSteps, type BuilderStepInput } from '../automations/steps-tree'
import { SEGMENT_TEMPLATES, buildIndustryDormantSegments } from '../segments/presets'
import {
  buildIndustryReactivationTemplate,
  buildIndustryReactivationWave2Template,
} from '../automations/templates'
import { seedDefaultCategories } from '../support/categories'
import type { SubscriptionTier } from '@/lib/billing/plans'
import {
  isChatbotEligible,
  seedIndustryKnowledgeBase,
} from '@/lib/ai/chatbot-tier-gate'
import { getOrCreateFeatureAccess } from '@/lib/tier-gating'
import { seedEmailTemplates } from '@/lib/email/seed-templates'

// Lazy admin client — bypasses RLS for bundle provisioning.
let _admin: SupabaseClient | null = null
function getAdmin(): SupabaseClient {
  if (!_admin) {
    _admin = createAdminClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    )
  }
  return _admin
}

// ── Industry-specific default tags ──────────────────────────
const INDUSTRY_DEFAULT_TAGS: Record<string, Array<{ name: string; color: string }>> = {
  retail: [
    { name: 'Walk-in', color: '#6366f1' },
    { name: 'Online Order', color: '#8b5cf6' },
    { name: 'Wholesale', color: '#ec4899' },
    { name: 'VIP Customer', color: '#f59e0b' },
    { name: 'Seasonal Buyer', color: '#10b981' },
    { name: 'Returns', color: '#ef4444' },
  ],
  real_estate: [
    { name: 'Buyer', color: '#6366f1' },
    { name: 'Seller', color: '#8b5cf6' },
    { name: 'Tenant', color: '#ec4899' },
    { name: 'Landlord', color: '#f59e0b' },
    { name: 'Commercial', color: '#10b981' },
    { name: 'Residential', color: '#3b82f6' },
  ],
  restaurant: [
    { name: 'Dine-in', color: '#6366f1' },
    { name: 'Delivery', color: '#8b5cf6' },
    { name: 'Catering', color: '#ec4899' },
    { name: 'Regular Customer', color: '#f59e0b' },
    { name: 'Event Booking', color: '#10b981' },
    { name: 'Corporate Order', color: '#3b82f6' },
  ],
  professional_services: [
    { name: 'Consultation', color: '#6366f1' },
    { name: 'Retainer Client', color: '#8b5cf6' },
    { name: 'Project-Based', color: '#ec4899' },
    { name: 'Referral', color: '#f59e0b' },
    { name: 'High-Value', color: '#10b981' },
    { name: 'Prospect', color: '#3b82f6' },
  ],
  hotel: [
    { name: 'Guest', color: '#6366f1' },
    { name: 'Corporate Booking', color: '#8b5cf6' },
    { name: 'Event', color: '#ec4899' },
    { name: 'Loyalty Member', color: '#f59e0b' },
    { name: 'Travel Agent', color: '#10b981' },
    { name: 'Group Booking', color: '#3b82f6' },
  ],
  healthcare: [
    { name: 'Patient', color: '#6366f1' },
    { name: 'Follow-Up', color: '#8b5cf6' },
    { name: 'Emergency', color: '#ef4444' },
    { name: 'Insurance', color: '#f59e0b' },
    { name: 'Referral', color: '#10b981' },
    { name: 'Chronic Care', color: '#3b82f6' },
  ],
  agriculture: [
    { name: 'Farmer', color: '#6366f1' },
    { name: 'Distributor', color: '#8b5cf6' },
    { name: 'Bulk Buyer', color: '#ec4899' },
    { name: 'Seasonal', color: '#f59e0b' },
    { name: 'Export', color: '#10b981' },
    { name: 'Input Supplier', color: '#3b82f6' },
  ],
  manufacturing: [
    { name: 'Distributor', color: '#6366f1' },
    { name: 'Retailer', color: '#8b5cf6' },
    { name: 'OEM', color: '#ec4899' },
    { name: 'Bulk Order', color: '#f59e0b' },
    { name: 'Sample Request', color: '#10b981' },
    { name: 'Quality Issue', color: '#ef4444' },
  ],
  logistics: [
    { name: 'Shipper', color: '#6366f1' },
    { name: 'Receiver', color: '#8b5cf6' },
    { name: 'Express', color: '#ec4899' },
    { name: 'International', color: '#f59e0b' },
    { name: 'Claim', color: '#ef4444' },
    { name: 'Corporate Account', color: '#10b981' },
  ],
  education: [
    { name: 'Student', color: '#6366f1' },
    { name: 'Parent', color: '#8b5cf6' },
    { name: 'Alumni', color: '#ec4899' },
    { name: 'Scholarship', color: '#f59e0b' },
    { name: 'Transfer', color: '#10b981' },
    { name: 'International', color: '#3b82f6' },
  ],
  marketing_agency: [
    { name: 'Prospect', color: '#6366f1' },
    { name: 'Active Client', color: '#10b981' },
    { name: 'Referral', color: '#f59e0b' },
    { name: 'Pkg1 - Starter', color: '#8b5cf6' },
    { name: 'Pkg2 - Growth', color: '#ec4899' },
    { name: 'Pkg3 - Scale', color: '#3b82f6' },
    { name: 'Full Suite', color: '#047857' },
    { name: 'Churned', color: '#ef4444' },
    { name: 'BTR Completed', color: '#f97316' },
    { name: 'Cold Outreach', color: '#64748b' },
  ],
}

export interface AutoApplyResult {
  applied: boolean
  bundleIds: string[]
  pipelinesCreated: number
  automationsCreated: number
  segmentsCreated: number
  tagsCreated: number
  supportCategoriesCreated: number
  flowsCreated: number
  kbSeeded: boolean
  emailTemplatesSeeded: number
  errors: string[]
  reason?: string
}

/**
 * Check if industry bundles need to be applied and apply them if needed.
 * Creates pipelines, stages, automations, segments, tags, support categories, and flows.
 * Returns without action if bundles are already applied.
 * This is safe to call multiple times — it's idempotent.
 */
export async function autoApplyIndustryBundles(
  accountId: string,
  userId: string
): Promise<AutoApplyResult> {
  const admin = getAdmin()
  const errors: string[] = []
  let pipelinesCreated = 0
  let automationsCreated = 0
  let segmentsCreated = 0
  let tagsCreated = 0
  let supportCategoriesCreated = 0
  let flowsCreated = 0

  // Get account industry
  const { data: acct, error: acctErr } = await admin
    .from('accounts')
    .select('industry')
    .eq('id', accountId)
    .single()

  if (acctErr || !acct?.industry || acct.industry === 'custom') {
    return {
      applied: false, bundleIds: [], pipelinesCreated: 0,
      automationsCreated: 0, segmentsCreated: 0, tagsCreated: 0,
      supportCategoriesCreated: 0, flowsCreated: 0, kbSeeded: false, errors: [],
      reason: 'No industry set',
    }
  }

  // Fetch tier limits for this account to enforce subscription caps
  const tierConfig = await getOrCreateFeatureAccess(accountId)
  const maxPipelines = tierConfig.max_pipelines
  const maxAutomations = tierConfig.max_automations
  const maxFlows = tierConfig.max_whatsapp_flows

  // Check if bundles already applied — pipelines exist for this account
  const { count: pipelineCount } = await admin
    .from('pipelines')
    .select('id', { count: 'exact', head: true })
    .eq('account_id', accountId)

  if (pipelineCount && pipelineCount > 0) {
    return {
      applied: false, bundleIds: [], pipelinesCreated: 0,
      automationsCreated: 0, segmentsCreated: 0, tagsCreated: 0,
      supportCategoriesCreated: 0, flowsCreated: 0, kbSeeded: false, errors: [],
      reason: 'Already applied',
    }
  }

  // Get bundles for this industry
  const bundles = getBundlesByIndustry(acct.industry)
  if (bundles.length === 0) {
    return {
      applied: false, bundleIds: [], pipelinesCreated: 0,
      automationsCreated: 0, segmentsCreated: 0, tagsCreated: 0,
      supportCategoriesCreated: 0, flowsCreated: 0, kbSeeded: false, errors: [],
      reason: 'No bundles available',
    }
  }

  const appliedIds: string[] = []
  // Track created slugs to avoid duplicates across bundles
  const createdAutomationSlugs = new Set<string>()
  const createdSegmentIds = new Set<string>()
  const createdFlowSlugs = new Set<string>()

  for (const bundle of bundles) {
    try {
      // ── 1. Create Pipeline + Stages ──────────────────────
      if (bundle.pipeline) {
        // Tier-gating: check pipeline limit before creating
        if (pipelinesCreated >= maxPipelines) {
          errors.push(`Skipped pipeline '${bundle.pipeline.name}': tier limit reached (${pipelinesCreated}/${maxPipelines})`)
        } else {
        const { data: pipeline, error: pipeErr } = await admin
          .from('pipelines')
          .insert({
            user_id: userId,
            account_id: accountId,
            name: bundle.pipeline.name,
          })
          .select()
          .single()

        if (pipeErr || !pipeline) {
          errors.push(`Pipeline creation failed for ${bundle.id}: ${pipeErr?.message}`)
          continue
        }

        const stages = bundle.pipeline.stages.map((stage) => ({
          pipeline_id: pipeline.id,
          name: stage.name,
          color: stage.color,
          position: stage.position,
          description: stage.purpose,
        }))

        const { error: stagesErr } = await admin
          .from('pipeline_stages')
          .insert(stages)

        if (stagesErr) {
          errors.push(`Stages creation failed for ${bundle.id}: ${stagesErr.message}`)
          await admin.from('pipelines').delete().eq('id', pipeline.id)
          continue
        }

        pipelinesCreated++
        } // end tier-gating else
      }

      // ── 2. Create Automations ────────────────────────────
      for (const suggested of bundle.suggested_automations) {
        if (createdAutomationSlugs.has(suggested.slug)) continue
        createdAutomationSlugs.add(suggested.slug)

        try {
          // For dormant_reactivation, use industry-specific templates instead
          const templatesToCreate = suggested.slug === 'dormant_reactivation'
            ? [
                buildIndustryReactivationTemplate(bundle.industry),
                buildIndustryReactivationWave2Template(bundle.industry),
              ]
            : [getTemplate(suggested.slug)].filter(Boolean)

          if (templatesToCreate.length === 0) {
            errors.push(`Automation template "${suggested.slug}" not found`)
            continue
          }

          for (const template of templatesToCreate) {
            if (!template) continue

            // Tier-gating: check automation limit before creating
            if (automationsCreated >= maxAutomations) {
              errors.push(`Skipped automation '${template.name}': tier limit reached (${automationsCreated}/${maxAutomations})`)
              continue
            }

            const { data: automation, error: autoErr } = await admin
              .from('automations')
              .insert({
                user_id: userId,
                account_id: accountId,
                name: template.name,
                description: template.description,
                trigger_type: template.trigger_type,
                trigger_config: template.trigger_config,
                is_active: false,
              })
              .select()
              .single()

            if (autoErr || !automation) {
              errors.push(`Automation "${template.slug}" insert failed: ${autoErr?.message}`)
              continue
            }

            if (template.steps && template.steps.length > 0) {
              const stepsErr = await insertSteps(
                automation.id,
                template.steps as unknown as BuilderStepInput[],
              )
              if (stepsErr) {
                await admin.from('automations').delete().eq('id', automation.id)
                errors.push(`Automation steps for "${template.slug}" failed: ${stepsErr}`)
                continue
              }
            }

            automationsCreated++
          }
        } catch (err) {
          errors.push(`Automation "${suggested.slug}" error: ${err instanceof Error ? err.message : 'Unknown'}`)
        }
      }

      // ── 3. Create Segments ───────────────────────────────
      for (const segmentId of bundle.suggested_segments) {
        if (createdSegmentIds.has(segmentId)) continue
        createdSegmentIds.add(segmentId)

        try {
          const preset = SEGMENT_TEMPLATES.find((t) => t.id === segmentId)
          if (!preset) {
            errors.push(`Segment preset "${segmentId}" not found`)
            continue
          }

          const { error: segErr } = await admin
            .from('segments')
            .insert({
              account_id: accountId,
              name: preset.name,
              description: preset.description,
              rules: preset.rules,
              contact_count: 0,
              last_calculated_at: new Date().toISOString(),
            })

          if (segErr) {
            errors.push(`Segment "${segmentId}" insert failed: ${segErr.message}`)
            continue
          }

          segmentsCreated++
        } catch (err) {
          errors.push(`Segment "${segmentId}" error: ${err instanceof Error ? err.message : 'Unknown'}`)
        }
      }

      // ── 4. Create Flows ──────────────────────────────────
      for (const slug of bundle.suggested_flows) {
        if (createdFlowSlugs.has(slug)) continue
        createdFlowSlugs.add(slug)

        // Tier-gating: check flow limit before creating
        if (flowsCreated >= maxFlows) {
          errors.push(`Skipped flow '${slug}': tier limit reached (${flowsCreated}/${maxFlows})`)
          continue
        }

        try {
          const template = getFlowTemplate(slug)
          if (!template) {
            // Not an error — some flow slugs are for future templates
            continue
          }

          const { data: flow, error: flowErr } = await admin
            .from('flows')
            .insert({
              user_id: userId,
              account_id: accountId,
              name: template.name,
              description: template.description,
              status: 'draft',
              trigger_type: template.trigger_type,
              trigger_config: template.trigger_config,
              entry_node_id: template.entry_node_id,
            })
            .select()
            .single()

          if (flowErr || !flow) {
            errors.push(`Flow "${slug}" insert failed: ${flowErr?.message}`)
            continue
          }

          if (template.nodes.length > 0) {
            const { error: nodesErr } = await admin.from('flow_nodes').insert(
              template.nodes.map((n) => ({
                flow_id: flow.id,
                node_key: n.node_key,
                node_type: n.node_type,
                config: n.config,
              })),
            )
            if (nodesErr) {
              await admin.from('flows').delete().eq('id', flow.id)
              errors.push(`Flow nodes for "${slug}" failed: ${nodesErr.message}`)
              continue
            }
          }

          flowsCreated++
        } catch (err) {
          errors.push(`Flow "${slug}" error: ${err instanceof Error ? err.message : 'Unknown'}`)
        }
      }

      // ── 3b. Create Industry-Specific Dormant Segments ───
      try {
        const industryDormantSegments = buildIndustryDormantSegments(bundle.industry)
        for (const preset of industryDormantSegments) {
          if (createdSegmentIds.has(preset.id)) continue
          createdSegmentIds.add(preset.id)

          const { error: segErr } = await admin
            .from('segments')
            .insert({
              account_id: accountId,
              name: preset.name,
              description: preset.description,
              rules: preset.rules,
              contact_count: 0,
              last_calculated_at: new Date().toISOString(),
            })

          if (segErr) {
            errors.push(`Industry dormant segment "${preset.id}" insert failed: ${segErr.message}`)
            continue
          }

          segmentsCreated++
        }
      } catch (err) {
        errors.push(`Industry dormant segments error: ${err instanceof Error ? err.message : 'Unknown'}`)
      }

      appliedIds.push(bundle.id)
    } catch (err) {
      errors.push(`Bundle ${bundle.id} failed: ${err instanceof Error ? err.message : 'Unknown'}`)
    }
  }

  // ── 5. Create Support Categories (once per account) ─────
  try {
    const categories = await seedDefaultCategories(accountId)
    supportCategoriesCreated = categories.length
  } catch (err) {
    errors.push(`Support categories error: ${err instanceof Error ? err.message : 'Unknown'}`)
  }

  // ── 6. Create Industry Tags ─────────────────────────────
  const industryTags = INDUSTRY_DEFAULT_TAGS[acct.industry] ?? []
  if (industryTags.length > 0) {
    try {
      // Check for existing tags to avoid duplicates
      const { data: existingTags } = await admin
        .from('tags')
        .select('name')
        .eq('account_id', accountId)

      const existingNames = new Set(
        (existingTags ?? []).map((t: { name: string }) => t.name.toLowerCase())
      )

      const newTags = industryTags
        .filter((t) => !existingNames.has(t.name.toLowerCase()))
        .map((t) => ({
          user_id: userId,
          account_id: accountId,
          name: t.name,
          color: t.color,
        }))

      if (newTags.length > 0) {
        const { error: tagErr } = await admin.from('tags').insert(newTags)
        if (tagErr) {
          errors.push(`Tags insert failed: ${tagErr.message}`)
        } else {
          tagsCreated = newTags.length
        }
      }
    } catch (err) {
      errors.push(`Tags error: ${err instanceof Error ? err.message : 'Unknown'}`)
    }
  }

  // ── 8. Seed Email Templates ──────────────────────────────
  let emailTemplatesSeeded = 0
  try {
    const etResult = await seedEmailTemplates(accountId)
    emailTemplatesSeeded = etResult.seeded
  } catch (err) {
    errors.push(
      `Email template seeding error: ${err instanceof Error ? err.message : 'Unknown'}`,
    )
  }

  // ── 7. Seed AI Chatbot Knowledge Base (tier-gated) ────
  let kbSeeded = false
  try {
    const { data: account } = await admin
      .from('accounts')
      .select('subscription_tier, business_name, industry')
      .eq('id', accountId)
      .single()

    if (
      account &&
      isChatbotEligible(account.subscription_tier as SubscriptionTier)
    ) {
      const result = await seedIndustryKnowledgeBase(
        accountId,
        account.industry,
        account.business_name,
      )
      kbSeeded = result.seeded > 0 || result.skipped
    }
  } catch (err) {
    errors.push(
      `KB seeding error: ${err instanceof Error ? err.message : 'Unknown'}`,
    )
  }

  return {
    applied: appliedIds.length > 0,
    bundleIds: appliedIds,
    pipelinesCreated,
    automationsCreated,
    segmentsCreated,
    tagsCreated,
    supportCategoriesCreated,
    flowsCreated,
    kbSeeded,
    emailTemplatesSeeded,
    errors,
  }
}
