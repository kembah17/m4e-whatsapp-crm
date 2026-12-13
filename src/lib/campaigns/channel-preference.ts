import { supabaseAdmin } from '@/lib/automations/admin-client'
import type { PrimaryChannel } from '@/types'

// ------------------------------------------------------------
// Engagement types we track
// ------------------------------------------------------------

export type EngagementType =
  | 'message_read'
  | 'message_replied'
  | 'email_opened'
  | 'email_clicked'
  | 'link_clicked'

/** Minimum engagements in the 30-day window before we set a preference. */
const MIN_ENGAGEMENTS = 3

/** Rolling window for preference calculation (30 days). */
const WINDOW_MS = 30 * 24 * 60 * 60 * 1000

// ------------------------------------------------------------
// Public API
// ------------------------------------------------------------

/**
 * Record a channel engagement event for a contact.
 */
export async function recordChannelEngagement(
  accountId: string,
  contactId: string,
  channel: string,
  engagementType: EngagementType,
): Promise<void> {
  const db = supabaseAdmin()
  const { error } = await db.from('channel_engagement').insert({
    account_id: accountId,
    contact_id: contactId,
    channel,
    engagement_type: engagementType,
  })
  if (error) {
    console.error('[channel-preference] record engagement failed:', error)
  }
}

/**
 * Calculate the preferred channel for a contact based on engagement
 * history in the last 30 days. Returns null if insufficient data
 * (fewer than MIN_ENGAGEMENTS total).
 */
export async function calculatePreferredChannel(
  accountId: string,
  contactId: string,
): Promise<PrimaryChannel | null> {
  const db = supabaseAdmin()
  const windowStart = new Date(Date.now() - WINDOW_MS).toISOString()

  const { data, error } = await db
    .from('channel_engagement')
    .select('channel')
    .eq('account_id', accountId)
    .eq('contact_id', contactId)
    .gte('created_at', windowStart)

  if (error || !data) {
    console.error('[channel-preference] calculate failed:', error)
    return null
  }

  if (data.length < MIN_ENGAGEMENTS) return null

  // Count engagements per channel
  const counts: Record<string, number> = {}
  for (const row of data) {
    counts[row.channel] = (counts[row.channel] || 0) + 1
  }

  // Find channel with highest engagement
  let bestChannel: string | null = null
  let bestCount = 0
  for (const [channel, count] of Object.entries(counts)) {
    if (count > bestCount) {
      bestChannel = channel
      bestCount = count
    }
  }

  // Validate it's a known PrimaryChannel
  const validChannels: PrimaryChannel[] = ['whatsapp', 'email', 'sms']
  if (bestChannel && validChannels.includes(bestChannel as PrimaryChannel)) {
    return bestChannel as PrimaryChannel
  }

  return null
}

/**
 * Recalculate and update a contact's primary_channel field based on
 * recent engagement data.
 */
export async function updateContactPreference(
  accountId: string,
  contactId: string,
): Promise<void> {
  const preferred = await calculatePreferredChannel(accountId, contactId)
  if (!preferred) return // Not enough data yet

  const db = supabaseAdmin()
  const { error } = await db
    .from('contacts')
    .update({
      primary_channel: preferred,
      updated_at: new Date().toISOString(),
    })
    .eq('id', contactId)
    .eq('account_id', accountId)

  if (error) {
    console.error('[channel-preference] update contact failed:', error)
  }
}
