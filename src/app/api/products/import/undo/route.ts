import { NextRequest, NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const ctx = await getCurrentAccount()
    const body = await req.json()
    const { tagName } = body

    if (!tagName || typeof tagName !== 'string') {
      return NextResponse.json(
        { error: 'tagName is required' },
        { status: 400 }
      )
    }

    const db = await createClient()
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString()

    // Find products with this import tag created in the last 5 minutes
    const { data: products, error: fetchError } = await db
      .from('products')
      .select('id, created_at, updated_at')
      .eq('account_id', ctx.accountId)
      .contains('tags', [tagName])
      .gte('created_at', fiveMinutesAgo)

    if (fetchError) throw fetchError

    if (!products || products.length === 0) {
      return NextResponse.json(
        { error: 'No eligible products found. Undo is only available within 5 minutes of import.' },
        { status: 404 }
      )
    }

    // Filter to only products that haven't been modified since creation
    const undoable = products.filter((p) => {
      if (!p.updated_at) return true
      const created = new Date(p.created_at).getTime()
      const updated = new Date(p.updated_at).getTime()
      return Math.abs(updated - created) < 2000
    })

    if (undoable.length === 0) {
      return NextResponse.json(
        { error: 'Products have been modified since import and cannot be undone.' },
        { status: 409 }
      )
    }

    const ids = undoable.map((p) => p.id)

    const { error: deleteError } = await db
      .from('products')
      .delete()
      .eq('account_id', ctx.accountId)
      .in('id', ids)

    if (deleteError) throw deleteError

    return NextResponse.json({
      undone: ids.length,
      message: `Successfully removed ${ids.length} imported product${ids.length !== 1 ? 's' : ''}.`,
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}
