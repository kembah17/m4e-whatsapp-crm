import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
)

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const accountId = searchParams.get('account_id')
    const category = searchParams.get('category')
    const presetsOnly = searchParams.get('presets_only') === 'true'

    let query = supabaseAdmin
      .from('email_templates')
      .select('*')
      .eq('is_active', true)
      .order('is_preset', { ascending: false })
      .order('category')
      .order('name')

    if (presetsOnly) {
      query = query.eq('is_preset', true)
    } else if (accountId) {
      query = query.or(`is_preset.eq.true,account_id.eq.${accountId}`)
    }

    if (category) {
      query = query.eq('category', category)
    }

    const { data, error } = await query
    if (error) throw error

    return NextResponse.json({ templates: data ?? [] })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to fetch templates'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { account_id, name, category, subject, html_body, text_body, variables } = body

    if (!account_id || !name || !subject || !html_body) {
      return NextResponse.json(
        { error: 'Missing required fields: account_id, name, subject, html_body' },
        { status: 400 },
      )
    }

    const { data, error } = await supabaseAdmin
      .from('email_templates')
      .insert({
        account_id,
        name,
        category: category || 'general',
        subject,
        html_body,
        text_body: text_body || null,
        variables: variables || [],
        is_preset: false,
        is_active: true,
      })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ template: data }, { status: 201 })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create template'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
