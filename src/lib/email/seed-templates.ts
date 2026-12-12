/**
 * Seed email template presets for an account during auto-apply.
 * Inserts all presets from template-presets.ts as is_preset=true.
 * Skips if templates already exist for the account.
 */
import { createClient as createAdminClient } from '@supabase/supabase-js'
import { EMAIL_TEMPLATE_PRESETS } from './template-presets'

let _admin: ReturnType<typeof createAdminClient> | null = null
function getAdmin() {
  if (!_admin) {
    _admin = createAdminClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    )
  }
  return _admin
}

export async function seedEmailTemplates(
  accountId: string,
): Promise<{ seeded: number; skipped: boolean }> {
  const db = getAdmin()

  // Check if templates already exist for this account
  const { count } = await db
    .from('email_templates')
    .select('id', { count: 'exact', head: true })
    .eq('account_id', accountId)

  if (count && count > 0) {
    return { seeded: 0, skipped: true }
  }

  // Insert all presets
  const rows = EMAIL_TEMPLATE_PRESETS.map((preset) => ({
    account_id: accountId,
    name: preset.name,
    category: preset.category,
    subject: preset.subject,
    html_body: preset.html_body,
    text_body: preset.text_body || null,
    variables: JSON.stringify(preset.variables),
    is_preset: true,
    is_active: true,
    usage_count: 0,
  }))

  const { error } = await db.from('email_templates').insert(rows)
  if (error) {
    throw new Error(`Failed to seed email templates: ${error.message}`)
  }

  return { seeded: rows.length, skipped: false }
}
