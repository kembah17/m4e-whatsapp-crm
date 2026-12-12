"use client"

import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Mail,
  RefreshCw,
  Search,
  X,
} from 'lucide-react'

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
  delivery_rate: number
  open_rate: number
  click_rate: number
  bounce_rate: number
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
  const [selectedActivity, setSelectedActivity] = useState<EmailActivity | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const limit = 20

  // Filters
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sourceFilter, setSourceFilter] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [searchInput, setSearchInput] = useState('')

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      })
      if (contactId) params.set('contact_id', contactId)
      if (statusFilter) params.set('status', statusFilter)
      if (sourceFilter) params.set('source', sourceFilter)
      if (search) params.set('search', search)
      if (dateFrom) params.set('date_from', dateFrom)
      if (dateTo) params.set('date_to', dateTo)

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
  }, [page, contactId, statusFilter, sourceFilter, search, dateFrom, dateTo])

  useEffect(() => {
    if (account) fetchData()
  }, [fetchData, account])

  // Reset page when filters change
  useEffect(() => {
    setPage(1)
  }, [statusFilter, sourceFilter, search, dateFrom, dateTo])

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

  const formatFullDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('en-NG', {
      timeZone: 'Africa/Lagos',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  const handleSearch = () => {
    setSearch(searchInput)
  }

  const clearFilters = () => {
    setSearch('')
    setSearchInput('')
    setStatusFilter('')
    setSourceFilter('')
    setDateFrom('')
    setDateTo('')
  }

  const hasActiveFilters = search || statusFilter || sourceFilter || dateFrom || dateTo

  const handleRowClick = (activity: EmailActivity) => {
    setSelectedActivity(activity)
    setSheetOpen(true)
  }

  const exportCSV = () => {
    if (!activities.length) return

    const headers = [
      'Recipient Name',
      'Recipient Email',
      'Subject',
      'Source',
      'Status',
      'Sent At',
      'Delivered At',
      'Opened At',
      'Clicked At',
      'Bounced At',
      'Error Message',
      'Brevo Message ID',
    ]

    const escapeCSV = (val: string | null | undefined) => {
      if (!val) return ''
      const str = String(val)
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`
      }
      return str
    }

    const rows = activities.map((a) => [
      escapeCSV(a.recipient_name),
      escapeCSV(a.recipient_email),
      escapeCSV(a.subject),
      escapeCSV(SOURCE_LABELS[a.source] || a.source),
      escapeCSV(STATUS_BADGES[a.status]?.label || a.status),
      escapeCSV(a.created_at ? formatFullDate(a.created_at) : ''),
      escapeCSV(a.delivered_at ? formatFullDate(a.delivered_at) : ''),
      escapeCSV(a.opened_at ? formatFullDate(a.opened_at) : ''),
      escapeCSV(a.clicked_at ? formatFullDate(a.clicked_at) : ''),
      escapeCSV(a.bounced_at ? formatFullDate(a.bounced_at) : ''),
      escapeCSV(a.error_message),
      escapeCSV(a.brevo_message_id),
    ])

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `email-activity-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      {/* Stats Cards */}
      {showStats && stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          <StatCard label="Total Sent" value={stats.total} />
          <StatCard
            label="Delivered"
            value={stats.delivered}
            color="text-blue-400"
            rate={stats.delivery_rate}
          />
          <StatCard
            label="Opened"
            value={stats.opened}
            color="text-green-400"
            rate={stats.open_rate}
          />
          <StatCard
            label="Clicked"
            value={stats.clicked}
            color="text-purple-400"
            rate={stats.click_rate}
          />
          <StatCard
            label="Bounced"
            value={stats.bounced}
            color="text-red-400"
            rate={stats.bounce_rate}
          />
        </div>
      )}

      {/* Search & Filters */}
      <div className="space-y-3">
        {/* Search bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or subject..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-9"
            />
          </div>
          <Button variant="outline" size="sm" onClick={handleSearch} className="h-9 px-3">
            Search
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportCSV}
            disabled={!activities.length}
            className="h-9 px-3"
          >
            <Download className="h-4 w-4 mr-1" />
            CSV
          </Button>
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap gap-2 items-center">
          <Select
            value={statusFilter || 'all'}
            onValueChange={(v) => setStatusFilter(v === 'all' ? '' : (v ?? ''))}
          >
            <SelectTrigger className="w-36 h-9">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="opened">Opened</SelectItem>
              <SelectItem value="clicked">Clicked</SelectItem>
              <SelectItem value="bounced">Bounced</SelectItem>
              <SelectItem value="error">Error</SelectItem>
              <SelectItem value="spam">Spam</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={sourceFilter || 'all'}
            onValueChange={(v) => setSourceFilter(v === 'all' ? '' : (v ?? ''))}
          >
            <SelectTrigger className="w-36 h-9">
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="automation">Automation</SelectItem>
              <SelectItem value="campaign">Campaign</SelectItem>
              <SelectItem value="notification">Notification</SelectItem>
              <SelectItem value="invoice">Invoice</SelectItem>
              <SelectItem value="manual">Manual</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">From</span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="h-9 rounded-md border border-border bg-card px-2 text-sm text-foreground"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">To</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="h-9 rounded-md border border-border bg-card px-2 text-sm text-foreground"
            />
          </div>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-9 px-2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Activity Table */}
      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email Activity
            {total > 0 && (
              <span className="text-xs text-muted-foreground font-normal">({total} results)</span>
            )}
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
            <p className="text-sm text-muted-foreground">
              {hasActiveFilters ? 'No emails match your filters' : 'No email activity yet'}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {hasActiveFilters
                ? 'Try adjusting your search or filter criteria.'
                : 'Emails sent via automations, campaigns, and notifications will appear here.'}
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
                      <tr
                        key={activity.id}
                        onClick={() => handleRowClick(activity)}
                        className="border-b border-border/50 hover:bg-muted/20 cursor-pointer transition-colors"
                      >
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

      {/* Detail Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Email Details</SheetTitle>
          </SheetHeader>
          {selectedActivity && (
            <div className="mt-6 space-y-6">
              {/* Recipient */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Recipient</p>
                <p className="text-sm font-medium text-foreground">
                  {selectedActivity.recipient_name || '(No name)'}
                </p>
                <p className="text-sm text-muted-foreground">{selectedActivity.recipient_email}</p>
              </div>

              {/* Subject */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Subject</p>
                <p className="text-sm text-foreground">{selectedActivity.subject}</p>
              </div>

              {/* Source & Status */}
              <div className="flex gap-6">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Source</p>
                  <Badge variant="outline" className="bg-muted/50">
                    {SOURCE_LABELS[selectedActivity.source] || selectedActivity.source}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</p>
                  <Badge
                    variant="outline"
                    className={
                      (STATUS_BADGES[selectedActivity.status] || STATUS_BADGES.sent).className
                    }
                  >
                    {(STATUS_BADGES[selectedActivity.status] || STATUS_BADGES.sent).label}
                  </Badge>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Timeline</p>
                <div className="space-y-2 mt-2">
                  <TimelineItem label="Sent" date={selectedActivity.created_at} />
                  <TimelineItem label="Delivered" date={selectedActivity.delivered_at} />
                  <TimelineItem label="Opened" date={selectedActivity.opened_at} />
                  <TimelineItem label="Clicked" date={selectedActivity.clicked_at} />
                  <TimelineItem label="Bounced" date={selectedActivity.bounced_at} />
                </div>
              </div>

              {/* Error */}
              {selectedActivity.error_message && (
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Error</p>
                  <p className="text-sm text-red-400 bg-red-500/10 rounded-md p-2 border border-red-500/20">
                    {selectedActivity.error_message}
                  </p>
                </div>
              )}

              {/* Brevo Message ID */}
              {selectedActivity.brevo_message_id && (
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Brevo Message ID
                  </p>
                  <p className="text-xs text-muted-foreground font-mono break-all">
                    {selectedActivity.brevo_message_id}
                  </p>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}

function StatCard({
  label,
  value,
  color,
  rate,
}: {
  label: string
  value: number
  color?: string
  rate?: number
}) {
  return (
    <Card className="bg-card/50 border-border">
      <CardContent className="pt-4 pb-3 px-3">
        <p className="text-xs text-muted-foreground">{label}</p>
        <div className="flex items-end justify-between mt-1">
          <p className={`text-xl font-bold ${color || 'text-foreground'}`}>{value}</p>
          {rate !== undefined && rate > 0 && (
            <span className="text-xs text-muted-foreground">{rate}%</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function TimelineItem({ label, date }: { label: string; date: string | null }) {
  if (!date) return null
  return (
    <div className="flex items-center gap-3">
      <div className="w-2 h-2 rounded-full bg-[#C9A84C] shrink-0" />
      <div className="flex items-center justify-between flex-1 min-w-0">
        <span className="text-sm text-foreground">{label}</span>
        <span className="text-xs text-muted-foreground whitespace-nowrap">
          {new Date(date).toLocaleString('en-NG', {
            timeZone: 'Africa/Lagos',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })}
        </span>
      </div>
    </div>
  )
}
