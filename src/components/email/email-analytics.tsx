"use client"

import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  ArrowDownRight,
  ArrowUpRight,
  Loader2,
  Mail,
  Minus,
  MousePointerClick,
  Send,
  TrendingUp,
} from 'lucide-react'

interface AnalyticsData {
  summary: {
    total_sent: number
    delivered: number
    opened: number
    clicked: number
    bounced: number
    delivery_rate: number
    open_rate: number
    click_rate: number
    bounce_rate: number
  }
  comparison: {
    current_month: { total: number; delivered: number; opened: number; clicked: number }
    previous_month: { total: number; delivered: number; opened: number; clicked: number }
    trends: { total: number; delivered: number; opened: number; clicked: number }
  }
  daily_volume: Array<{ date: string; sent: number; delivered: number; opened: number }>
  by_source: Array<{ source: string; total: number; delivered: number; opened: number; clicked: number }>
  top_subjects: Array<{ subject: string; total: number; opened: number; open_rate: number }>
}

const SOURCE_LABELS: Record<string, string> = {
  automation: 'Automation',
  campaign: 'Campaign',
  notification: 'Notification',
  invoice: 'Invoice',
  manual: 'Manual',
  unknown: 'Unknown',
}

export default function EmailAnalytics() {
  const { account } = useAuth()
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchAnalytics = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/email/analytics?days=30')
      if (!res.ok) throw new Error('Failed to fetch analytics')
      const json = await res.json()
      setData(json)
    } catch (err) {
      console.error('[email-analytics] fetch failed:', err)
      setError('Failed to load email analytics')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (account) fetchAnalytics()
  }, [fetchAnalytics, account])

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Mail className="h-10 w-10 text-muted-foreground mb-3" />
        <p className="text-sm text-muted-foreground">{error || 'No analytics data available'}</p>
      </div>
    )
  }

  const { summary, comparison, daily_volume, by_source, top_subjects } = data

  // Last 7 days for the daily table
  const recentDays = daily_volume.slice(-7)

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Sent"
          value={String(summary.total_sent)}
          trend={comparison.trends.total}
          icon={<Send className="h-5 w-5 text-blue-400" />}
        />
        <MetricCard
          label="Delivery Rate"
          value={`${summary.delivery_rate}%`}
          trend={comparison.trends.delivered}
          icon={<Mail className="h-5 w-5 text-green-400" />}
        />
        <MetricCard
          label="Open Rate"
          value={`${summary.open_rate}%`}
          trend={comparison.trends.opened}
          icon={<TrendingUp className="h-5 w-5 text-[#C9A84C]" />}
        />
        <MetricCard
          label="Click Rate"
          value={`${summary.click_rate}%`}
          trend={comparison.trends.clicked}
          icon={<MousePointerClick className="h-5 w-5 text-purple-400" />}
        />
      </div>

      {/* Daily Volume Table */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-foreground text-sm">Daily Volume (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          {recentDays.length === 0 ? (
            <p className="text-sm text-muted-foreground">No data for the selected period.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-3 py-2 text-left font-medium text-muted-foreground">Date</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Sent</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Delivered</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Opened</th>
                  </tr>
                </thead>
                <tbody>
                  {recentDays.map((day) => (
                    <tr key={day.date} className="border-b border-border/50 hover:bg-muted/20">
                      <td className="px-3 py-2 text-foreground">
                        {new Date(day.date + 'T12:00:00').toLocaleDateString('en-NG', {
                          timeZone: 'Africa/Lagos',
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="px-3 py-2 text-right text-foreground">{day.sent}</td>
                      <td className="px-3 py-2 text-right text-blue-400">{day.delivered}</td>
                      <td className="px-3 py-2 text-right text-green-400">{day.opened}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance by Source */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-foreground text-sm">Performance by Source</CardTitle>
        </CardHeader>
        <CardContent>
          {by_source.length === 0 ? (
            <p className="text-sm text-muted-foreground">No source data available.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-3 py-2 text-left font-medium text-muted-foreground">Source</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Total</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Delivered</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Opened</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Clicked</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Open Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {by_source.map((src) => (
                    <tr key={src.source} className="border-b border-border/50 hover:bg-muted/20">
                      <td className="px-3 py-2 text-foreground capitalize">
                        {SOURCE_LABELS[src.source] || src.source}
                      </td>
                      <td className="px-3 py-2 text-right text-foreground">{src.total}</td>
                      <td className="px-3 py-2 text-right text-blue-400">{src.delivered}</td>
                      <td className="px-3 py-2 text-right text-green-400">{src.opened}</td>
                      <td className="px-3 py-2 text-right text-purple-400">{src.clicked}</td>
                      <td className="px-3 py-2 text-right text-muted-foreground">
                        {src.total > 0 ? Math.round((src.opened / src.total) * 1000) / 10 : 0}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Top Subjects */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-foreground text-sm">Top Subjects by Open Rate</CardTitle>
        </CardHeader>
        <CardContent>
          {top_subjects.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Not enough data yet. Subjects with 2+ sends will appear here.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-3 py-2 text-left font-medium text-muted-foreground">Subject</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Sent</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Opened</th>
                    <th className="px-3 py-2 text-right font-medium text-muted-foreground">Open Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {top_subjects.slice(0, 5).map((subj, i) => (
                    <tr key={i} className="border-b border-border/50 hover:bg-muted/20">
                      <td className="px-3 py-2 text-foreground truncate max-w-[300px]">
                        {subj.subject}
                      </td>
                      <td className="px-3 py-2 text-right text-foreground">{subj.total}</td>
                      <td className="px-3 py-2 text-right text-green-400">{subj.opened}</td>
                      <td className="px-3 py-2 text-right">
                        <Badge
                          variant="outline"
                          className={
                            subj.open_rate >= 30
                              ? 'text-green-400 border-green-500/30 bg-green-500/10'
                              : subj.open_rate >= 15
                              ? 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10'
                              : 'text-muted-foreground border-border'
                          }
                        >
                          {subj.open_rate}%
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function MetricCard({
  label,
  value,
  trend,
  icon,
}: {
  label: string
  value: string
  trend?: number
  icon: React.ReactNode
}) {
  const isPositive = (trend ?? 0) > 0
  const isNeutral = trend === undefined || trend === null || trend === 0

  return (
    <Card className="bg-card/50 border-border">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="p-2 rounded-lg bg-muted/50">{icon}</div>
            {!isNeutral && (
              <Badge
                variant="outline"
                className={`text-xs ${
                  isPositive
                    ? 'text-green-400 border-green-500/30 bg-green-500/10'
                    : 'text-red-400 border-red-500/30 bg-red-500/10'
                }`}
              >
                {isPositive ? (
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 mr-1" />
                )}
                {Math.abs(trend!).toFixed(1)}%
              </Badge>
            )}
            {isNeutral && (
              <Badge variant="outline" className="text-xs text-muted-foreground border-border">
                <Minus className="h-3 w-3 mr-1" />
                0.0%
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
