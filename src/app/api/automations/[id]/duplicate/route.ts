import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { getOrCreateFeatureAccess } from '@/lib/tier-gating'

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const admin = supabaseAdmin()
    const { data: original, error: origErr } = await admin
      .from('automations')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .maybeSingle()
    if (origErr) return NextResponse.json({ error: origErr.message }, { status: 500 })
    if (!original) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    // Tier-gating: check automation limit before allowing duplication
    const accountId = original.account_id
    if (accountId) {
      const tierConfig = await getOrCreateFeatureAccess(accountId)
      const { count: currentAutomations } = await admin
        .from('automations')
        .select('id', { count: 'exact', head: true })
        .eq('account_id', accountId)

      if ((currentAutomations ?? 0) >= tierConfig.max_automations) {
        return NextResponse.json(
          { error: `Automation limit reached (${currentAutomations}/${tierConfig.max_automations}). Upgrade your plan to duplicate automations.` },
          { status: 403 },
        )
      }
    }

    const { data: copy, error: copyErr } = await admin
      .from('automations')
      .insert({
        // Clone into the same account as the original. account_id is NOT
        // NULL post-017, so the INSERT fails the constraint without it.
        account_id: original.account_id,
        user_id: user.id,
        name: `${original.name} (Copy)`,
        description: original.description,
        trigger_type: original.trigger_type,
        trigger_config: original.trigger_config,
        is_active: false,
      })
      .select()
      .single()
    if (copyErr || !copy) {
      return NextResponse.json({ error: copyErr?.message ?? 'copy failed' }, { status: 500 })
    }

    const { data: steps } = await admin
      .from('automation_steps')
      .select('id, parent_step_id, branch, step_type, step_config, position')
      .eq('automation_id', id)
      .order('position', { ascending: true })

    if (steps && steps.length > 0) {
      // Re-map parent_step_id: build old→new id map first so the second
      // pass inserts rows with correct parent references.
      const idMap = new Map<string, string>()
      const uid = () =>
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : Math.random().toString(36).slice(2) + Date.now().toString(36)
      for (const row of steps) idMap.set(row.id as string, uid())

      const rows = steps.map((row) => ({
        id: idMap.get(row.id as string)!,
        automation_id: copy.id,
        parent_step_id: row.parent_step_id ? idMap.get(row.parent_step_id as string) : null,
        branch: row.branch,
        step_type: row.step_type,
        step_config: row.step_config,
        position: row.position,
      }))
      const { error: insErr } = await admin.from('automation_steps').insert(rows)
      if (insErr) return NextResponse.json({ error: insErr.message }, { status: 500 })
    }

    return NextResponse.json({ automation: copy }, { status: 201 })

  } catch (error) {
    console.error('[AUTOMATIONS_ID_DUPLICATE_POST] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
