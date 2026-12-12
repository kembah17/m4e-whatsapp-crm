"use client"

import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Mail, RefreshCw } from 'lucide-react'

interface EmailActivity {
  id: string
  account_id: string
  contact_id: string | null
  brevo_message_id: string | null
  recipient_email: string
  recipient_name: string | null
  subject: string
  source: string
  status: string
  error_message: string | null
  opened_at: string | null
  clicked_at: string | null
  delivered_at: string | null
  bounced_at: string | null
  created_at: string
  updated_at: string
}

interface EmailStats {
  total: number
  delivered: number
  opened: number
  clicked: number
  bounced: number
  error: number
  spam: number
  sent: number
}

const STATUS_BADGES: Record<string, { label: string; className: string }> = {
  sent: { label: 'Sent', className: 'bg-gray-500/10 text-gray-400 border-gray-500/30' },
  delivered: { label: 'Delivered', className: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
  opened: { label: 'Opened', className: 'bg-green-500/10 text-green-400 border-green-500/30' },
  clicked: { label: 'Clicked', className: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
  bounced: { label: 'Bounced', className: 'bg-red-500/10 text-red-400 border-red-500/30' },
  error: { label: 'Error', className: 'bg-red-500/10 text-red-400 border-red-500/30' },
  spam: { label: 'Spam', className: 'bg-orange-500/10 text-orange-400 border-orange-500/30' },
}

const SOURCE_LABELS: Record<string, string> = {
  automation: 'Automation',
  campaign: 'Campaign',
  notification: 'Notification',
  invoice: 'Invoice',
  manual: 'Manual',
}

interface EmailActivityListProps {
  contactId?: string
  showStats?: boolean
}

export default function EmailActivityList({ contactId, showStats = true }: EmailActivityListProps) {
  const { account } = useAuth()
  const [activities, setActivities] = useState<EmailActivity[]>([])
  const [stats, setStats] = useState<EmailStats | null>(null)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const limit = 10

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      })
      if (contactId) params.set('contact_id', contactId)

      const res = await fetch(`/api/email/activity?${params}`)
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setActivities(data.activities)
      setTotal(data.total)
      setStats(data.stats)
    } catch (err) {
      console.error('[email-activity] fetch failed:', err)
    } finally {
      setLoading(false)
    }
  }, [page, contactId])

  useEffect(() => {
    if (account) fetchData()
  }, [fetchData, account])

  const totalPages = Math.ceil(total / limit)

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('en-NG', {
      timeZone: 'Africa/Lagos',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-4">
      {/* Stats Cards */}
      {showStats && stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          <StatCard label="Total Sent" value={stats.total} />
          <StatCard label="Delivered" value={stats.delivered} color="text-blue-400" />
          <StatCard label="Opened" value={stats.opened} color="text-green-400" />
          <StatCard label="Clicked" value={stats.clicked} color="text-purple-400" />
          <StatCard label="Bounced" value={stats.bounced} color="text-red-400" />
        </div>
      )}

      {/* Activity Table */}
      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email Activity
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={fetchData}
            disabled={loading}
            className="h-8 w-8 p-0"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {loading && activities.length === 0 ? (
          <div className="flex items-center justify-center py-12 text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin mr-2" />
            Loading...
          </div>
        ) : activities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Mail className="h-10 w-10 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground">No email activity yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Emails sent via automations, campaigns, and notifications will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Recipient</th>
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Subject</th>
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Source</th>
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Status</th>
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Sent At</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((activity) => {
                    const badge = STATUS_BADGES[activity.status] || STATUS_BADGES.sent
                    return (
                      <tr key={activity.id} className="border-b border-border/50 hover:bg-muted/20">
                        <td className="px-4 py-2.5">
                          <div className="font-medium text-foreground truncate max-w-[200px]">
                            {activity.recipient_name || activity.recipient_email}
                          </div>
                          {activity.recipient_name && (
                            <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                              {activity.recipient_email}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="text-foreground truncate block max-w-[250px]">
                            {activity.subject}
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="text-muted-foreground text-xs">
                            {SOURCE_LABELS[activity.source] || activity.source}
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          <Badge variant="outline" className={badge.className}>
                            {badge.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground text-xs whitespace-nowrap">
                          {formatDate(activity.created_at)}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  Page {page} of {totalPages} ({total} total)
                </span>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`text-xl font-bold mt-1 ${color || 'text-foreground'}`}>{value}</p>
    </div>
  )
}
