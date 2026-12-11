import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/ecommerce/admin-client'

const ALLOWED_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
]
const MAX_SIZE = 2 * 1024 * 1024 // 2MB

function getExtension(mimeType: string): string {
  const map: Record<string, string> = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
    'image/svg+xml': 'svg',
  }
  return map[mimeType] || 'png'
}

export async function POST(req: NextRequest) {
  try {
    // Verify authenticated user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user's account_id from profiles
    const admin = supabaseAdmin()
    const { data: profile } = await admin
      .from('profiles')
      .select('account_id, is_super_admin')
      .eq('user_id', user.id)
      .maybeSingle()

    if (!profile?.account_id) {
      return NextResponse.json(
        { error: 'No account found for user' },
        { status: 404 }
      )
    }

    // Parse form data
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    // Allow super admins to upload for a specific account
    const targetAccountId = formData.get('accountId') as string | null

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: `Invalid file type: ${file.type}. Allowed: PNG, JPEG, WebP, SVG` },
        { status: 400 }
      )
    }

    // Validate file size
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: `File too large: ${(file.size / 1024 / 1024).toFixed(1)}MB. Maximum: 2MB` },
        { status: 400 }
      )
    }

    // Determine which account to upload for
    const accountId =
      targetAccountId && profile.is_super_admin
        ? targetAccountId
        : profile.account_id

    const ext = getExtension(file.type)
    const storagePath = `${accountId}/logo.${ext}`

    // Upload to Supabase Storage
    const fileBuffer = await file.arrayBuffer()
    const { error: uploadErr } = await admin.storage
      .from('logos')
      .upload(storagePath, fileBuffer, {
        contentType: file.type,
        upsert: true,
      })

    if (uploadErr) {
      console.error('[upload/logo] Storage upload error:', uploadErr)
      return NextResponse.json(
        { error: 'Failed to upload logo' },
        { status: 500 }
      )
    }

    // Get public URL
    const { data: urlData } = admin.storage
      .from('logos')
      .getPublicUrl(storagePath)

    const publicUrl = urlData.publicUrl

    // Update account with logo_url
    const { error: updateErr } = await admin
      .from('accounts')
      .update({
        logo_url: publicUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', accountId)

    if (updateErr) {
      console.error('[upload/logo] Account update error:', updateErr)
      return NextResponse.json(
        { error: 'Logo uploaded but failed to update account' },
        { status: 500 }
      )
    }

    return NextResponse.json({ url: publicUrl })
  } catch (err) {
    console.error('[upload/logo] POST error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
