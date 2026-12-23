"use client"

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { AlertTriangle, MessageSquareWarning } from 'lucide-react'
import Link from 'next/link'

interface UnrespondedStats {
  count: number
  oldestMinutes: number
}

/**
 * Dashboard alert banner showing unresponded message count.
 * - Amber if any message is > 15 min old
 * - Red if any message is > 30 min old
 * - Hidden if no unresponded messages
 */
export function UnrespondedAlert() {
  const [stats, setStats] = useState<UnrespondedStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    async function fetchUnresponded() {
      try {
        const db = createClient()
        const fifteenMinAgo = new Date(Date.now() - 15 * 60 * 1000).toISOString()

        const { data, error } = await db
          .from('conversations')
          .select('id, last_message_at, unread_count')
          .gt('unread_count', 0)
          .lt('last_message_at', fifteenMinAgo)
          .order('last_message_at', { ascending: true })

        if (error || !data || !mounted) return

        if (data.length === 0) {
          if (mounted) {
            setStats(null)
            setLoading(false)
          }
          return
        }

        // Calculate oldest wait time
        const oldestTimestamp = new Date(data[0].last_message_at).getTime()
        const oldestMinutes = Math.round((Date.now() - oldestTimestamp) / 60000)

        if (mounted) {
          setStats({ count: data.length, oldestMinutes })
          setLoading(false)
        }
      } catch (err) {
        console.error('[unresponded-alert] fetch error:', err)
        if (mounted) setLoading(false)
      }
    }

    fetchUnresponded()

    // Refresh every 60 seconds
    const interval = setInterval(fetchUnresponded, 60000)

    return () => {
      mounted = false
      clearInterval(interval)
    }
  }, [])

  if (loading || !stats || stats.count === 0) return null

  const isRed = stats.oldestMinutes >= 30
  const formatWait = (minutes: number) =>
    minutes >= 60
      ? `${Math.floor(minutes / 60)}h ${minutes % 60}m`
      : `${minutes}m`

  return (
    <Link href="/conversations" className="block">
      <div
        className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors hover:opacity-90 ${
          isRed
            ? 'border-red-300 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200'
            : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
        }`}
      >
        {isRed ? (
          <AlertTriangle className="h-5 w-5 flex-shrink-0" />
        ) : (
          <MessageSquareWarning className="h-5 w-5 flex-shrink-0" />
        )}
        <div className="flex-1">
          <span className="font-semibold">
            {isRed ? '⚠️' : '⏳'}{' '}
            {stats.count} message{stats.count !== 1 ? 's' : ''} waiting for response
          </span>
          <span className="ml-2 text-sm opacity-80">
            (oldest: {formatWait(stats.oldestMinutes)} ago)
          </span>
        </div>
        <span className="text-sm font-medium underline">View Inbox →</span>
      </div>
    </Link>
  )
}
