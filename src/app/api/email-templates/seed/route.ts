import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { EMAIL_TEMPLATE_PRESETS } from '@/lib/email/template-presets'

/**
 * POST /api/email-templates/seed
 *
 * Seeds global preset templates into the email_templates table.
 * Requires service-role key (admin only). Idempotent — skips
 * presets that already exist by name.
 */
export async function POST(request: Request) {
  // Verify admin access via x-admin-key header or cron secret
  const adminKey = request.headers.get('x-admin-key')
  const cronSecret = process.env.AUTOMATION_CRON_SECRET

  if (!adminKey || adminKey !== cronSecret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )

  // Check existing presets
  const { data: existing, error: fetchError } = await supabase
    .from('email_templates')
    .select('name')
    .eq('is_preset', true)
    .is('account_id', null)

  if (fetchError) {
    return NextResponse.json(
      { error: 'Failed to check existing presets', detail: fetchError.message },
      { status: 500 },
    )
  }

  const existingNames = new Set((existing ?? []).map((t) => t.name))
  let created = 0
  let skipped = 0
  const errors: string[] = []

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
      errors.push(`${preset.name}: ${error.message}`)
    } else {
      created++
    }
  }

  return NextResponse.json({
    success: true,
    created,
    skipped,
    total: EMAIL_TEMPLATE_PRESETS.length,
    errors: errors.length > 0 ? errors : undefined,
  })
}
