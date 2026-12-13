"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Loader2, Users, MessageSquare, Mail, Layers,
  ArrowUpRight, BarChart3, PieChart, Zap,
} from "lucide-react"

// ── Types ───────────────────────────────────────────────────

interface CombinedReach {
  whatsapp_only: number
  email_only: number
  both_channels: number
  total_unique: number
}

interface ChannelMetrics {
  sent: number
  delivered: number
  delivery_rate: number
}

interface WhatsAppMetrics extends ChannelMetrics {
  read: number
  replied: number
  read_rate: number
  reply_rate: number
}

interface EmailMetrics extends ChannelMetrics {
  opened: number
  clicked: number
  open_rate: number
  click_rate: number
}

interface DailyVolume {
  date: string
  whatsapp_sent: number
  email_sent: number
  total: number
}

interface ChannelPref {
  channel: string
  count: number
}

interface EffectivenessGroup {
  reached: number
  responded: number
  response_rate: number
}

interface CrossChannelData {
  combined_reach: CombinedReach
  channel_comparison: {
    whatsapp: WhatsAppMetrics
    email: EmailMetrics
  }
  daily_volume: DailyVolume[]
  channel_preference: ChannelPref[]
  dual_channel_effectiveness: {
    both_channels: EffectivenessGroup
    single_channel: EffectivenessGroup
  }
  period: { days: number; since: string }
}

// ── Helpers ─────────────────────────────────────────────────

function RateBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0
  return (
    <div className="h-2 bg-muted rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

function MetricRow({
  label, value, rate, barPct, barMax, barColor,
}: {
  label: string
  value: number
  rate?: number
  barPct: number
  barMax: number
  barColor: string
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-foreground font-medium">
          {value.toLocaleString()}
          {rate !== undefined && (
            <span className="text-muted-foreground ml-1 text-xs">({rate}%)</span>
          )}
        </span>
      </div>
      <RateBar value={barPct} max={barMax} color={barColor} />
    </div>
  )
}

// ── Component ───────────────────────────────────────────────

export default function CrossChannelAnalytics() {
  const [data, setData] = useState<CrossChannelData | null>(null)
  const [loading, setLoading] = useState(true)
  const [days, setDays] = useState(30)

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/analytics/cross-channel?days=${days}`)
      if (res.ok) {
        setData(await res.json())
      }
    } catch {
      // Silently fail
    }
    setLoading(false)
  }, [days])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!data) {
    return (
      <Card className="bg-card/50 border-border">
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Unable to load cross-channel analytics.</p>
        </CardContent>
      </Card>
    )
  }

  const { combined_reach, channel_comparison, daily_volume, channel_preference, dual_channel_effectiveness } = data
  const wa = channel_comparison.whatsapp
  const em = channel_comparison.email
  const totalSent = wa.sent + em.sent

  // Daily volume chart max for scaling
  const maxDaily = Math.max(...daily_volume.map(d => d.total), 1)

  // Channel preference total
  const prefTotal = channel_preference.reduce((s, p) => s + p.count, 0) || 1

  const prefColors: Record<string, string> = {
    whatsapp: "bg-green-500",
    email: "bg-blue-500",
    sms: "bg-purple-500",
    none: "bg-muted-foreground/40",
  }

  const prefLabels: Record<string, string> = {
    whatsapp: "WhatsApp",
    email: "Email",
    sms: "SMS",
    none: "No Preference",
  }

  return (
    <div className="space-y-6">
      {/* Period selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Period:</span>
        {[7, 30, 60, 90].map((d) => (
          <button
            key={d}
            onClick={() => setDays(d)}
            className={`px-3 py-1 text-xs rounded-md border transition-colors ${
              days === d
                ? "bg-[#C9A84C]/20 border-[#C9A84C]/50 text-[#C9A84C]"
                : "bg-card border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {d}d
          </button>
        ))}
      </div>

      {/* ── 1. Reach Overview Cards ──────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card/50 border-border">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Reach</p>
                <p className="text-2xl font-bold text-[#C9A84C]">
                  {combined_reach.total_unique.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">unique contacts</p>
              </div>
              <div className="p-2 rounded-lg bg-[#C9A84C]/10">
                <Users className="h-5 w-5 text-[#C9A84C]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">WhatsApp Only</p>
                <p className="text-2xl font-bold text-green-400">
                  {combined_reach.whatsapp_only.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {combined_reach.total_unique > 0
                    ? `${Math.round((combined_reach.whatsapp_only / combined_reach.total_unique) * 100)}%`
                    : "0%"} of total
                </p>
              </div>
              <div className="p-2 rounded-lg bg-green-500/10">
                <MessageSquare className="h-5 w-5 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Email Only</p>
                <p className="text-2xl font-bold text-blue-400">
                  {combined_reach.email_only.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {combined_reach.total_unique > 0
                    ? `${Math.round((combined_reach.email_only / combined_reach.total_unique) * 100)}%`
                    : "0%"} of total
                </p>
              </div>
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Mail className="h-5 w-5 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Both Channels</p>
                <p className="text-2xl font-bold text-purple-400">
                  {combined_reach.both_channels.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {combined_reach.total_unique > 0
                    ? `${Math.round((combined_reach.both_channels / combined_reach.total_unique) * 100)}%`
                    : "0%"} of total
                </p>
              </div>
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Layers className="h-5 w-5 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── 2. Channel Comparison ────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* WhatsApp */}
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-foreground text-sm flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-green-400" />
              WhatsApp
              <Badge variant="outline" className="text-xs text-green-400 border-green-500/30 bg-green-500/10 ml-auto">
                {wa.sent.toLocaleString()} sent
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <MetricRow label="Delivered" value={wa.delivered} rate={wa.delivery_rate} barPct={wa.delivered} barMax={wa.sent || 1} barColor="bg-green-500" />
            <MetricRow label="Read" value={wa.read} rate={wa.read_rate} barPct={wa.read} barMax={wa.sent || 1} barColor="bg-green-400" />
            <MetricRow label="Replied" value={wa.replied} rate={wa.reply_rate} barPct={wa.replied} barMax={wa.sent || 1} barColor="bg-green-300" />
          </CardContent>
        </Card>

        {/* Email */}
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-foreground text-sm flex items-center gap-2">
              <Mail className="h-4 w-4 text-blue-400" />
              Email
              <Badge variant="outline" className="text-xs text-blue-400 border-blue-500/30 bg-blue-500/10 ml-auto">
                {em.sent.toLocaleString()} sent
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <MetricRow label="Delivered" value={em.delivered} rate={em.delivery_rate} barPct={em.delivered} barMax={em.sent || 1} barColor="bg-blue-500" />
            <MetricRow label="Opened" value={em.opened} rate={em.open_rate} barPct={em.opened} barMax={em.sent || 1} barColor="bg-blue-400" />
            <MetricRow label="Clicked" value={em.clicked} rate={em.click_rate} barPct={em.clicked} barMax={em.sent || 1} barColor="bg-blue-300" />
          </CardContent>
        </Card>
      </div>

      {/* ── 3. Daily Volume Chart ────────────────────────── */}
      <Card className="bg-card/50 border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-foreground text-sm flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-[#C9A84C]" />
            Daily Send Volume
            <span className="text-xs text-muted-foreground font-normal ml-auto">
              {totalSent.toLocaleString()} total messages
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {daily_volume.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-6">No data for this period.</p>
          ) : (
            <div className="space-y-1">
              {/* Legend */}
              <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-sm bg-green-500 inline-block" /> WhatsApp
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-sm bg-blue-500 inline-block" /> Email
                </span>
              </div>

              {/* Chart - show last 14 days for readability, or all if <= 14 */}
              <div className="flex items-end gap-[2px] h-32">
                {daily_volume.slice(-Math.min(days, 60)).map((d) => {
                  const waPct = maxDaily > 0 ? (d.whatsapp_sent / maxDaily) * 100 : 0
                  const emPct = maxDaily > 0 ? (d.email_sent / maxDaily) * 100 : 0
                  return (
                    <div
                      key={d.date}
                      className="flex-1 flex flex-col justify-end gap-[1px] group relative min-w-[3px]"
                    >
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 hidden group-hover:block z-10">
                        <div className="bg-popover border border-border rounded-md px-2 py-1 text-xs whitespace-nowrap shadow-lg">
                          <p className="text-foreground font-medium">{d.date}</p>
                          <p className="text-green-400">WA: {d.whatsapp_sent}</p>
                          <p className="text-blue-400">Email: {d.email_sent}</p>
                        </div>
                      </div>
                      <div
                        className="bg-green-500 rounded-t-sm transition-all"
                        style={{ height: `${waPct}%`, minHeight: d.whatsapp_sent > 0 ? '2px' : '0px' }}
                      />
                      <div
                        className="bg-blue-500 rounded-b-sm transition-all"
                        style={{ height: `${emPct}%`, minHeight: d.email_sent > 0 ? '2px' : '0px' }}
                      />
                    </div>
                  )
                })}
              </div>

              {/* Date labels */}
              <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                <span>{daily_volume.slice(-Math.min(days, 60))[0]?.date.slice(5)}</span>
                <span>{daily_volume[daily_volume.length - 1]?.date.slice(5)}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── 4 & 5. Channel Preference + Dual-Channel Effectiveness ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Channel Preference */}
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-foreground text-sm flex items-center gap-2">
              <PieChart className="h-4 w-4 text-[#C9A84C]" />
              Channel Preference
            </CardTitle>
          </CardHeader>
          <CardContent>
            {channel_preference.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Channel preferences populate as contacts engage.
              </p>
            ) : (
              <div className="space-y-3">
                {/* Stacked bar */}
                <div className="h-4 rounded-full overflow-hidden flex">
                  {channel_preference.map((p) => {
                    const pct = (p.count / prefTotal) * 100
                    if (pct < 0.5) return null
                    return (
                      <div
                        key={p.channel}
                        className={`${prefColors[p.channel] || "bg-muted-foreground/40"} transition-all`}
                        style={{ width: `${pct}%` }}
                        title={`${prefLabels[p.channel] || p.channel}: ${p.count}`}
                      />
                    )
                  })}
                </div>

                {/* Legend */}
                <div className="space-y-2">
                  {channel_preference.map((p) => (
                    <div key={p.channel} className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-sm ${prefColors[p.channel] || "bg-muted-foreground/40"}`} />
                        <span className="text-muted-foreground">
                          {prefLabels[p.channel] || p.channel}
                        </span>
                      </span>
                      <span className="text-foreground font-medium">
                        {p.count.toLocaleString()}
                        <span className="text-muted-foreground text-xs ml-1">
                          ({Math.round((p.count / prefTotal) * 100)}%)
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dual-Channel Effectiveness */}
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-foreground text-sm flex items-center gap-2">
              <Zap className="h-4 w-4 text-[#C9A84C]" />
              Dual-Channel Effectiveness
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-xs text-muted-foreground">
                Compare response rates between contacts reached on both channels vs. a single channel.
              </p>

              {/* Both channels */}
              <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-purple-400 font-medium flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" /> Both Channels
                  </span>
                  <Badge variant="outline" className="text-xs text-purple-400 border-purple-500/30">
                    {dual_channel_effectiveness.both_channels.response_rate}% response
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Reached: {dual_channel_effectiveness.both_channels.reached.toLocaleString()}</span>
                  <span>Responded: {dual_channel_effectiveness.both_channels.responded.toLocaleString()}</span>
                </div>
                <RateBar
                  value={dual_channel_effectiveness.both_channels.response_rate}
                  max={100}
                  color="bg-purple-500"
                />
              </div>

              {/* Single channel */}
              <div className="p-3 rounded-lg bg-muted/30 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground font-medium">Single Channel</span>
                  <Badge variant="outline" className="text-xs text-muted-foreground border-border">
                    {dual_channel_effectiveness.single_channel.response_rate}% response
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Reached: {dual_channel_effectiveness.single_channel.reached.toLocaleString()}</span>
                  <span>Responded: {dual_channel_effectiveness.single_channel.responded.toLocaleString()}</span>
                </div>
                <RateBar
                  value={dual_channel_effectiveness.single_channel.response_rate}
                  max={100}
                  color="bg-muted-foreground/60"
                />
              </div>

              {/* Lift indicator */}
              {dual_channel_effectiveness.both_channels.response_rate > 0 &&
                dual_channel_effectiveness.single_channel.response_rate > 0 && (
                <div className="text-center">
                  <Badge className="bg-[#C9A84C]/20 text-[#C9A84C] border-[#C9A84C]/30 hover:bg-[#C9A84C]/20">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    {Math.round(
                      ((dual_channel_effectiveness.both_channels.response_rate -
                        dual_channel_effectiveness.single_channel.response_rate) /
                        (dual_channel_effectiveness.single_channel.response_rate || 1)) * 100
                    )}% lift with dual-channel
                  </Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
