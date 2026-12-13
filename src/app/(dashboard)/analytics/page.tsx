"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Loader2, TrendingUp, DollarSign, Users,
  Package, FileText, Award, UserPlus, BarChart3, Activity,
  ArrowUpRight, ArrowDownRight, Minus, Mail, Layers,
} from "lucide-react"
import EmailAnalytics from "@/components/email/email-analytics"
import CrossChannelAnalytics from "@/components/analytics/cross-channel-analytics"

interface MetricCard {
  label: string
  value: string
  change?: number
  changeLabel?: string
  icon: React.ReactNode
}

interface OperationalData {
  revenue: { current_month: number; previous_month: number; trend: number }
  debts: { total_outstanding: number; total_overdue: number; collection_rate: number }
  inventory: { total_value: number; low_stock_count: number; out_of_stock: number }
  invoices: { unpaid_total: number; overdue_total: number; this_month_count: number }
  loyalty: { active_members: number; points_outstanding: number; tier_distribution: Record<string, number> }
  referrals: { total: number; converted: number; conversion_rate: number; pending: number }
}

interface CampaignSummary {
  total?: number
  active?: number
  completed?: number
  messages_sent?: number
  avg_open_rate?: number
  avg_response_rate?: number
}

interface ContactSummary {
  total?: number
  active_30d?: number
  new_30d?: number
}

function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

function TrendBadge({ value }: { value?: number }) {
  if (value === undefined || value === null) return null
  const isPositive = value > 0
  const isNeutral = value === 0
  return (
    <Badge
      variant="outline"
      className={`text-xs ${
        isNeutral
          ? "text-muted-foreground border-border"
          : isPositive
          ? "text-green-400 border-green-500/30 bg-green-500/10"
          : "text-red-400 border-red-500/30 bg-red-500/10"
      }`}
    >
      {isNeutral ? (
        <Minus className="h-3 w-3 mr-1" />
      ) : isPositive ? (
        <ArrowUpRight className="h-3 w-3 mr-1" />
      ) : (
        <ArrowDownRight className="h-3 w-3 mr-1" />
      )}
      {Math.abs(value).toFixed(1)}%
    </Badge>
  )
}

function StatCard({ card }: { card: MetricCard }) {
  return (
    <Card className="bg-card/50 border-border">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="text-2xl font-bold text-foreground">{card.value}</p>
            {card.changeLabel && (
              <p className="text-xs text-muted-foreground">{card.changeLabel}</p>
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="p-2 rounded-lg bg-muted/50">{card.icon}</div>
            {card.change !== undefined && <TrendBadge value={card.change} />}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("operations")
  const [loading, setLoading] = useState(true)
  const [opsData, setOpsData] = useState<OperationalData | null>(null)
  const [campaignData, setCampaignData] = useState<CampaignSummary>({})
  const [contactData, setContactData] = useState<ContactSummary>({})

  const fetchOperationalData = useCallback(async () => {
    try {
      const [debtRes, invRes, loyaltyRes, referralRes, inventoryRes] = await Promise.allSettled([
        fetch("/api/debt/summary"),
        fetch("/api/invoices?summary=true"),
        fetch("/api/loyalty"),
        fetch("/api/referrals?summary=true"),
        fetch("/api/inventory/summary"),
      ])

      const debt = debtRes.status === "fulfilled" && debtRes.value.ok
        ? await debtRes.value.json() : { total_outstanding: 0, total_overdue: 0, collection_rate: 0 }
      const inv = invRes.status === "fulfilled" && invRes.value.ok
        ? await invRes.value.json() : { unpaid_total: 0, overdue_total: 0, this_month_count: 0 }
      const loyalty = loyaltyRes.status === "fulfilled" && loyaltyRes.value.ok
        ? await loyaltyRes.value.json() : { active_members: 0, points_outstanding: 0, tier_distribution: {} }
      const referral = referralRes.status === "fulfilled" && referralRes.value.ok
        ? await referralRes.value.json() : { total: 0, converted: 0, conversion_rate: 0, pending: 0 }
      const inventory = inventoryRes.status === "fulfilled" && inventoryRes.value.ok
        ? await inventoryRes.value.json() : { total_value: 0, low_stock_count: 0, out_of_stock: 0 }

      setOpsData({
        revenue: { current_month: 0, previous_month: 0, trend: 0 },
        debts: debt.summary || debt,
        inventory: inventory.summary || inventory,
        invoices: inv.summary || inv,
        loyalty: loyalty.stats || loyalty,
        referrals: referral.stats || referral,
      })
    } catch {
      // Silently fail, show empty state
    }
    setLoading(false)
  }, [])

  const fetchMarketingData = useCallback(async () => {
    try {
      const [campaignRes, contactRes] = await Promise.allSettled([
        fetch("/api/campaigns?summary=true"),
        fetch("/api/contacts?summary=true"),
      ])

      if (campaignRes.status === "fulfilled" && campaignRes.value.ok) {
        const raw = await campaignRes.value.json()
        setCampaignData(raw.summary || raw || {})
      }
      if (contactRes.status === "fulfilled" && contactRes.value.ok) {
        const raw = await contactRes.value.json()
        setContactData(raw.summary || raw || {})
      }
    } catch {
      // Silently fail
    }
  }, [])

  useEffect(() => {
    fetchOperationalData()
    fetchMarketingData()
  }, [fetchOperationalData, fetchMarketingData])

  const operationalCards: MetricCard[] = opsData
    ? [
        {
          label: "Outstanding Debts",
          value: formatNaira(opsData.debts.total_outstanding || 0),
          icon: <DollarSign className="h-5 w-5 text-red-400" />,
          changeLabel: `${formatNaira(opsData.debts.total_overdue || 0)} overdue`,
        },
        {
          label: "Collection Rate",
          value: `${(opsData.debts.collection_rate || 0).toFixed(1)}%`,
          icon: <TrendingUp className="h-5 w-5 text-green-400" />,
        },
        {
          label: "Inventory Value",
          value: formatNaira(opsData.inventory.total_value || 0),
          icon: <Package className="h-5 w-5 text-blue-400" />,
          changeLabel: `${opsData.inventory.low_stock_count || 0} low stock, ${opsData.inventory.out_of_stock || 0} out`,
        },
        {
          label: "Unpaid Invoices",
          value: formatNaira(opsData.invoices.unpaid_total || 0),
          icon: <FileText className="h-5 w-5 text-amber-400" />,
          changeLabel: `${formatNaira(opsData.invoices.overdue_total || 0)} overdue`,
        },
        {
          label: "Loyalty Members",
          value: String(opsData.loyalty.active_members || 0),
          icon: <Award className="h-5 w-5 text-[#C9A84C]" />,
          changeLabel: `${(opsData.loyalty.points_outstanding || 0).toLocaleString()} points outstanding`,
        },
        {
          label: "Referrals",
          value: String(opsData.referrals.total || 0),
          icon: <UserPlus className="h-5 w-5 text-purple-400" />,
          changeLabel: `${opsData.referrals.converted || 0} converted (${(opsData.referrals.conversion_rate || 0).toFixed(1)}%)`,
        },
      ]
    : []

  const marketingCards: MetricCard[] = [
    {
      label: "Total Contacts",
      value: String(contactData.total || 0),
      icon: <Users className="h-5 w-5 text-blue-400" />,
      changeLabel: contactData.new_30d ? `${contactData.new_30d} new this month` : undefined,
    },
    {
      label: "Active Campaigns",
      value: String(campaignData.active || 0),
      icon: <BarChart3 className="h-5 w-5 text-green-400" />,
      changeLabel: campaignData.completed ? `${campaignData.completed} completed` : undefined,
    },
    {
      label: "Messages Sent (30d)",
      value: (campaignData.messages_sent || 0).toLocaleString(),
      icon: <Activity className="h-5 w-5 text-[#C9A84C]" />,
    },
    {
      label: "Avg Response Rate",
      value: `${(campaignData.avg_response_rate || campaignData.avg_open_rate || 0).toFixed(1)}%`,
      icon: <TrendingUp className="h-5 w-5 text-purple-400" />,
    },
  ]

  // Tier distribution chart (simple bar)
  const tierDist = opsData?.loyalty.tier_distribution || {}
  const tierColors: Record<string, string> = {
    bronze: "bg-orange-600",
    silver: "bg-muted-foreground",
    gold: "bg-[#C9A84C]",
    platinum: "bg-purple-500",
  }
  const totalMembers = Object.values(tierDist).reduce((a, b) => a + (b as number), 0) || 1

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground mt-1">Track your marketing and operational performance.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="operations" className="data-[state=active]:bg-muted">
            Operations
          </TabsTrigger>
          <TabsTrigger value="marketing" className="data-[state=active]:bg-muted">
            Marketing
          </TabsTrigger>
          <TabsTrigger value="cross-channel" className="data-[state=active]:bg-muted">
            <Layers className="h-4 w-4 mr-1.5" />
            Cross-Channel
          </TabsTrigger>
          <TabsTrigger value="email" className="data-[state=active]:bg-muted">
            <Mail className="h-4 w-4 mr-1.5" />
            Email
          </TabsTrigger>
        </TabsList>

        <TabsContent value="operations" className="mt-6 space-y-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {operationalCards.map((card) => (
                  <StatCard key={card.label} card={card} />
                ))}
              </div>

              {/* Loyalty Tier Distribution */}
              {Object.keys(tierDist).length > 0 && (
                <Card className="bg-card/50 border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground text-sm">Loyalty Tier Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(tierDist).map(([tier, count]) => (
                        <div key={tier} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground capitalize">{tier}</span>
                            <span className="text-muted-foreground">
                              {count as number} ({(((count as number) / totalMembers) * 100).toFixed(0)}%)
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${tierColors[tier] || "bg-muted-foreground/60"}`}
                              style={{ width: `${((count as number) / totalMembers) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Debt Aging placeholder */}
              <Card className="bg-card/50 border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-sm">Debt Aging Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    {["0-30 days", "31-60 days", "61-90 days", "90+ days"].map((range) => (
                      <div key={range} className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground">{range}</p>
                        <p className="text-lg font-bold text-foreground mt-1">-</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 text-center">
                    Detailed aging data available after recording debt entries.
                  </p>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        <TabsContent value="marketing" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {marketingCards.map((card) => (
              <StatCard key={card.label} card={card} />
            ))}
          </div>

          {/* Campaign Summary */}
          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-sm flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#C9A84C]" />
                Campaign Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 rounded-lg bg-muted/50 text-center">
                  <p className="text-xs text-muted-foreground">Total Campaigns</p>
                  <p className="text-xl font-bold text-foreground mt-1">
                    {campaignData.total || 0}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20 text-center">
                  <p className="text-xs text-green-400">Active</p>
                  <p className="text-xl font-bold text-green-400 mt-1">
                    {campaignData.active || 0}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20 text-center">
                  <p className="text-xs text-blue-400">Completed</p>
                  <p className="text-xl font-bold text-blue-400 mt-1">
                    {campaignData.completed || 0}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[#C9A84C]/5 border border-[#C9A84C]/20 text-center">
                  <p className="text-xs text-[#C9A84C]">Messages Sent</p>
                  <p className="text-xl font-bold text-[#C9A84C] mt-1">
                    {(campaignData.messages_sent || 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Engagement */}
          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-sm flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-400" />
                Contact Engagement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground">Total Contacts</p>
                  <p className="text-xl font-bold text-foreground mt-1">
                    {(contactData.total || 0).toLocaleString()}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground">Active (30d)</p>
                  <p className="text-xl font-bold text-foreground mt-1">
                    {(contactData.active_30d || 0).toLocaleString()}
                  </p>
                  {contactData.total && contactData.active_30d ? (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {Math.round((contactData.active_30d / contactData.total) * 100)}% engagement
                    </p>
                  ) : null}
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground">New This Month</p>
                  <p className="text-xl font-bold text-foreground mt-1">
                    {(contactData.new_30d || 0).toLocaleString()}
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Visit individual campaign pages for detailed per-campaign performance metrics.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cross-channel" className="mt-6">
          <CrossChannelAnalytics />
        </TabsContent>

        <TabsContent value="email" className="mt-6">
          <EmailAnalytics />
        </TabsContent>
      </Tabs>
    </div>
  )
}
