import { supabaseAdmin } from '@/lib/automations/admin-client'

// ------------------------------------------------------------
// System defaults, maximums, and types
// ------------------------------------------------------------

/** Default weekly caps when an account has no overrides */
export const DEFAULT_WEEKLY_CAPS: Record<string, number> = {
  whatsapp: 3,
  email: 2,
  sms: 2,
}

/** Hard ceiling — accounts cannot exceed these even if they try */
export const MAX_WEEKLY_CAPS: Record<string, number> = {
  whatsapp: 10,
  email: 8,
  sms: 6,
}

// In-memory cache: accountId → { caps, fetchedAt }
const capsCache = new Map<string, { caps: Record<string, number>; fetchedAt: number }>()
const CACHE_TTL_MS = 5 * 60 * 1000 // 5 minutes

// ------------------------------------------------------------
// Internal: resolve per-account caps
// ------------------------------------------------------------

/**
 * Fetch the effective weekly caps for an account.
 * Merges account overrides with system defaults and clamps to maximums.
 * Results are cached in-memory for 5 minutes to avoid per-message DB hits.
 */
export async function getAccountCaps(
  accountId: string,
): Promise<Record<string, number>> {
  // Check cache
  const cached = capsCache.get(accountId)
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.caps
  }

  const db = supabaseAdmin()
  const { data, error } = await db
    .from('accounts')
    .select('frequency_caps')
    .eq('id', accountId)
    .single()

  if (error) {
    console.error('[frequency-cap] failed to load account caps:', error)
    return { ...DEFAULT_WEEKLY_CAPS }
  }

  const overrides = (data?.frequency_caps ?? {}) as Record<string, number>
  const effective: Record<string, number> = {}

  for (const channel of Object.keys(DEFAULT_WEEKLY_CAPS)) {
    const raw = overrides[channel] ?? DEFAULT_WEEKLY_CAPS[channel]!
    const max = MAX_WEEKLY_CAPS[channel] ?? 10
    effective[channel] = Math.max(1, Math.min(raw, max))
  }

  capsCache.set(accountId, { caps: effective, fetchedAt: Date.now() })
  return effective
}

/** Invalidate the cache for an account (call after settings update) */
export function invalidateAccountCaps(accountId: string): void {
  capsCache.delete(accountId)
}

// ------------------------------------------------------------
// Public API
// ------------------------------------------------------------

export interface FrequencyCapResult {
  allowed: boolean
  sent: number
  limit: number
  resetAt: Date
}

/**
 * Check whether a contact can receive another message on the given
 * channel within the rolling 7-day window.
 */
export async function checkFrequencyCap(
  accountId: string,
  contactId: string,
  channel: string,
): Promise<FrequencyCapResult> {
  const caps = await getAccountCaps(accountId)
  const limit = caps[channel] ?? DEFAULT_WEEKLY_CAPS[channel] ?? 3
  const windowStart = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

  const db = supabaseAdmin()
  const { count, error } = await db
    .from('message_frequency')
    .select('id', { count: 'exact', head: true })
    .eq('account_id', accountId)
    .eq('contact_id', contactId)
    .eq('channel', channel)
    .gte('sent_at', windowStart.toISOString())

  if (error) {
    console.error('[frequency-cap] check failed:', error)
    // Fail open — don’t block sends on DB errors
    return { allowed: true, sent: 0, limit, resetAt: windowStart }
  }

  const sent = count ?? 0

  // Find when the oldest message in the window will expire
  let resetAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  if (sent >= limit) {
    const { data: oldest } = await db
      .from('message_frequency')
      .select('sent_at')
      .eq('account_id', accountId)
      .eq('contact_id', contactId)
      .eq('channel', channel)
      .gte('sent_at', windowStart.toISOString())
      .order('sent_at', { ascending: true })
      .limit(1)
      .single()
    if (oldest?.sent_at) {
      resetAt = new Date(new Date(oldest.sent_at).getTime() + 7 * 24 * 60 * 60 * 1000)
    }
  }

  return {
    allowed: sent < limit,
    sent,
    limit,
    resetAt,
  }
}

/**
 * Record that a message was sent to a contact on a given channel.
 */
export async function recordMessageSent(
  accountId: string,
  contactId: string,
  channel: string,
  source: 'automation' | 'campaign' | 'broadcast' | 'manual' = 'automation',
): Promise<void> {
  const db = supabaseAdmin()
  const { error } = await db.from('message_frequency').insert({
    account_id: accountId,
    contact_id: contactId,
    channel,
    source,
    sent_at: new Date().toISOString(),
  })
  if (error) {
    console.error('[frequency-cap] record failed:', error)
  }
}

export interface ChannelFrequencyStats {
  channel: string
  sent: number
  limit: number
  remaining: number
}

/**
 * Get frequency stats for all channels for a contact in the current
 * rolling 7-day window.
 */
export async function getContactFrequencyStats(
  accountId: string,
  contactId: string,
): Promise<ChannelFrequencyStats[]> {
  const caps = await getAccountCaps(accountId)
  const db = supabaseAdmin()
  const windowStart = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

  const stats: ChannelFrequencyStats[] = []

  for (const [channel, limit] of Object.entries(caps)) {
    const { count, error } = await db
      .from('message_frequency')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId)
      .eq('contact_id', contactId)
      .eq('channel', channel)
      .gte('sent_at', windowStart.toISOString())

    const sent = error ? 0 : (count ?? 0)
    stats.push({
      channel,
      sent,
      limit,
      remaining: Math.max(0, limit - sent),
    })
  }

  return stats
}
