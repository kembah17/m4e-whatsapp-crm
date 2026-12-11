import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { cookies } from 'next/headers'

/**
 * Auth callback route — handles Supabase magic link / OAuth redirects.
 *
 * Supabase redirects here with a `code` query parameter (PKCE flow).
 * This route exchanges the code for a session, REPLACING whatever
 * session the browser currently holds. This is critical for admin
 * impersonation: the admin's session is replaced with the client's.
 *
 * Security measures:
 * - Only accepts GET requests
 * - Validates the `code` parameter exists
 * - Server-side code exchange (code never exposed to client JS)
 * - Redirects to a safe default (/dashboard) if `next` is invalid
 */
export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const next = requestUrl.searchParams.get('next') || '/dashboard'

  // Validate the `next` parameter to prevent open redirect
  const safeNext = next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard'

  if (code) {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          },
        },
      }
    )

    // Exchange the authorization code for a session.
    // This REPLACES the current session (admin -> client).
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || requestUrl.origin
      return NextResponse.redirect(new URL(safeNext, siteUrl))
    }

    console.error('[auth/callback] Code exchange failed:', error.message)
  }

  // Fallback: redirect to login with error indicator
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || requestUrl.origin
  return NextResponse.redirect(
    new URL('/login?error=auth_callback_failed', siteUrl)
  )
}
