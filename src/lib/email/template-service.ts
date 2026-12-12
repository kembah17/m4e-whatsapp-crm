/**
 * Email Template Service
 *
 * CRUD operations for email_templates table via Supabase browser client.
 * Follows the same pattern as broadcasts/campaigns pages.
 */

import { createClient } from '@/lib/supabase/client'
import type {
  EmailTemplate,
  EmailTemplateInsert,
  EmailTemplateUpdate,
  EmailTemplateCategory,
} from '@/types/email-templates'
import { EMAIL_TEMPLATE_PRESETS } from './template-presets'

const supabase = createClient()

// ── List ─────────────────────────────────────────────────────

export interface ListTemplatesOptions {
  accountId: string
  category?: EmailTemplateCategory
  search?: string
  includePresets?: boolean
  activeOnly?: boolean
}

export async function listTemplates(opts: ListTemplatesOptions): Promise<EmailTemplate[]> {
  let query = supabase
    .from('email_templates')
    .select('*')
    .order('is_preset', { ascending: false })
    .order('updated_at', { ascending: false })

  // RLS handles account scoping, but we also want global presets
  if (opts.includePresets !== false) {
    query = query.or(`account_id.eq.${opts.accountId},account_id.is.null`)
  } else {
    query = query.eq('account_id', opts.accountId)
  }

  if (opts.category) {
    query = query.eq('category', opts.category)
  }

  if (opts.activeOnly !== false) {
    query = query.eq('is_active', true)
  }

  if (opts.search) {
    query = query.or(
      `name.ilike.%${opts.search}%,subject.ilike.%${opts.search}%`
    )
  }

  const { data, error } = await query

  if (error) throw error
  return (data ?? []) as EmailTemplate[]
}

// ── Get by ID ────────────────────────────────────────────────

export async function getTemplate(id: string): Promise<EmailTemplate | null> {
  const { data, error } = await supabase
    .from('email_templates')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null // not found
    throw error
  }
  return data as EmailTemplate
}

// ── Create ───────────────────────────────────────────────────

export async function createTemplate(
  template: EmailTemplateInsert
): Promise<EmailTemplate> {
  const { data, error } = await supabase
    .from('email_templates')
    .insert(template)
    .select()
    .single()

  if (error) throw error
  return data as EmailTemplate
}

// ── Update ───────────────────────────────────────────────────

export async function updateTemplate(
  id: string,
  updates: EmailTemplateUpdate
): Promise<EmailTemplate> {
  const { data, error } = await supabase
    .from('email_templates')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as EmailTemplate
}

// ── Delete ───────────────────────────────────────────────────

export async function deleteTemplate(id: string): Promise<void> {
  const { error } = await supabase
    .from('email_templates')
    .delete()
    .eq('id', id)

  if (error) throw error
}

// ── Duplicate ────────────────────────────────────────────────

export async function duplicateTemplate(
  id: string,
  accountId: string
): Promise<EmailTemplate> {
  const original = await getTemplate(id)
  if (!original) throw new Error('Template not found')

  return createTemplate({
    account_id: accountId,
    name: `${original.name} (Copy)`,
    category: original.category,
    subject: original.subject,
    html_body: original.html_body,
    text_body: original.text_body,
    variables: original.variables,
    is_preset: false,
    is_active: true,
  })
}

// ── Increment usage ──────────────────────────────────────────

export async function incrementUsage(id: string): Promise<void> {
  const { error } = await supabase.rpc('increment_template_usage', {
    template_id: id,
  })

  // Fallback if RPC doesn’t exist yet
  if (error) {
    await supabase
      .from('email_templates')
      .update({
        usage_count: supabase.rpc ? undefined : 0, // handled by trigger ideally
        last_used_at: new Date().toISOString(),
      })
      .eq('id', id)
  }
}

// ── Seed presets ─────────────────────────────────────────────

/**
 * Seeds global preset templates. Idempotent — skips if presets
 * already exist. Called from the admin seed API route.
 */
export async function seedPresets(): Promise<{ created: number; skipped: number }> {
  // Check existing presets
  const { data: existing } = await supabase
    .from('email_templates')
    .select('name')
    .eq('is_preset', true)
    .is('account_id', null)

  const existingNames = new Set((existing ?? []).map((t) => t.name))
  let created = 0
  let skipped = 0

  for (const preset of EMAIL_TEMPLATE_PRESETS) {
    if (existingNames.has(preset.name)) {
      skipped++
      continue
    }

    const { error } = await supabase.from('email_templates').insert({
      account_id: null,
      name: preset.name,
      category: preset.category,
      subject: preset.subject,
      html_body: preset.html_body,
      text_body: preset.text_body,
      variables: preset.variables,
      is_preset: true,
      is_active: true,
    })

    if (error) {
      console.error(`Failed to seed preset "${preset.name}":`, error)
    } else {
      created++
    }
  }

  return { created, skipped }
}
