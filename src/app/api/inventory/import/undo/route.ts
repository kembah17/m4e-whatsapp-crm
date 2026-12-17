import { NextRequest, NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const ctx = await getCurrentAccount()
    const body = await req.json()
    const { importedIds } = body as { importedIds?: string[] }

    if (!Array.isArray(importedIds) || importedIds.length === 0) {
      return NextResponse.json(
        { error: 'importedIds array is required' },
        { status: 400 }
      )
    }

    const db = await createClient()
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString()

    // Find inventory levels by IDs created in the last 5 minutes
    const { data: levels, error: fetchError } = await db
      .from('inventory_levels')
      .select('id, created_at, updated_at')
      .eq('account_id', ctx.accountId)
      .in('id', importedIds)
      .gte('created_at', fiveMinutesAgo)

    if (fetchError) throw fetchError

    if (!levels || levels.length === 0) {
      return NextResponse.json(
        { error: 'No eligible inventory items found. Undo is only available within 5 minutes of import.' },
        { status: 404 }
      )
    }

    // Filter to only items not modified since creation
    const undoable = levels.filter((lv) => {
      if (!lv.updated_at) return true
      const created = new Date(lv.created_at).getTime()
      const updated = new Date(lv.updated_at).getTime()
      return Math.abs(updated - created) < 2000
    })

    if (undoable.length === 0) {
      return NextResponse.json(
        { error: 'Inventory items have been modified since import and cannot be undone.' },
        { status: 409 }
      )
    }

    const ids = undoable.map((lv) => lv.id)

    const { error: deleteError } = await db
      .from('inventory_levels')
      .delete()
      .eq('account_id', ctx.accountId)
      .in('id', ids)

    if (deleteError) throw deleteError

    return NextResponse.json({
      undone: ids.length,
      message: `Successfully removed ${ids.length} imported inventory item${ids.length !== 1 ? 's' : ''}.`,
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}
