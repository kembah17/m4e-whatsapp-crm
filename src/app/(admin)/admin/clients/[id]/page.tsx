"use client"

import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  ArrowLeft,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  Wifi,
  WifiOff,
  Users,
  Save,
  Loader2,
  FileText,
  Activity,
  Settings,
  ClipboardList,
  SkipForward,
  Play,
  RotateCcw,
  Trash2,
  LogIn,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Plus,
} from 'lucide-react'

// ── Types ────────────────────────────────────────────────────

interface ClientDetail {
  id: string
  name: string
  business_name: string
  industry: string
  business_size: string
  subscription_tier: string
  subscription_status: string
  client_email: string
  business_email: string
  client_phone: string
  client_address: string
  assigned_package: string | null
  package_start_date: string | null
  cac_status: string
  cac_document_url: string | null
  provisioned_at: string | null
  created_at: string
  contact_count: number
  onboarding_progress: number
  onboarding_total: number
  onboarding_completed: number
  whatsapp: { status: string; phone_number_id: string; connected_at: string } | null
  owner: { user_id: string; full_name: string; email: string; account_role: string } | null
}

interface OnboardingTask {
  id: string
  task_key: string
  task_title: string
  task_category: string
  status: string
  completed_at: string | null
  notes: string | null
  sort_order: number
}

interface LogEntry {
  id: string
  action: string
  performed_by: string | null
  details: Record<string, unknown>
  created_at: string
}

interface BaselineRecord {
  id: string
  account_id: string
  captured_at: string
  capture_type: string
  monthly_revenue: number | null
  monthly_whatsapp_messages: number | null
  avg_response_time_hours: number | null
  customer_count: number | null
  dormant_customer_percent: number | null
  staff_count: number | null
  monthly_missed_messages: number | null
  audit_total_annual_leakage: number | null
  platform_contact_count: number | null
  platform_message_volume: number | null
  platform_automation_count: number | null
  notes: string | null
  created_by: string | null
}

interface MetricComparison {
  metric: string
  label: string
  before: number | null
  after: number | null
  change: number | null
  percentChange: number | null
  improved: boolean
}

interface ROIComparison {
  onboarding: BaselineRecord
  latest: BaselineRecord
  daysBetween: number
  comparisons: MetricComparison[]
}

// ── Constants ────────────────────────────────────────────────

const TABS = [
  { key: 'overview', label: 'Overview', icon: Building2 },
  { key: 'onboarding', label: 'Onboarding', icon: ClipboardList },
  { key: 'baselines', label: 'Baselines', icon: BarChart3 },
  { key: 'activity', label: 'Activity', icon: Activity },
  { key: 'settings', label: 'Settings', icon: Settings },
] as const

const TIER_COLORS: Record<string, string> = {
  free: 'bg-muted text-muted-foreground',
  starter: 'bg-blue-500/20 text-blue-400',
  professional: 'bg-purple-500/20 text-purple-400',
  business: 'bg-amber-500/20 text-amber-400',
  enterprise: 'bg-emerald-500/20 text-emerald-400',
}

const CATEGORY_COLORS: Record<string, string> = {
  setup: 'bg-blue-500/20 text-blue-400',
  data: 'bg-purple-500/20 text-purple-400',
  whatsapp: 'bg-emerald-500/20 text-emerald-400',
  training: 'bg-amber-500/20 text-amber-400',
  launch: 'bg-red-500/20 text-red-400',
}

// ── Component ────────────────────────────────────────────────

export default function ClientDetailPage() {
  const params = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const clientId = params.id as string

  const initialTab = searchParams.get('tab') || 'overview'
  const [activeTab, setActiveTab] = useState(initialTab)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [impersonating, setImpersonating] = useState(false)
  const [resendingEmail, setResendingEmail] = useState(false)
  const [client, setClient] = useState<ClientDetail | null>(null)
  const [tasks, setTasks] = useState<OnboardingTask[]>([])
  const [logs, setLogs] = useState<LogEntry[]>([])

  // Baselines state
  const [baselines, setBaselines] = useState<BaselineRecord[]>([])
  const [roiComparison, setRoiComparison] = useState<ROIComparison | null>(null)
  const [baselinesLoading, setBaselinesLoading] = useState(false)
  const [baselineSaving, setBaselineSaving] = useState(false)
  const [baselineForm, setBaselineForm] = useState({
    monthly_revenue: '',
    monthly_whatsapp_messages: '',
    avg_response_time_hours: '',
    customer_count: '',
    dormant_customer_percent: '',
    staff_count: '',
    monthly_missed_messages: '',
    audit_total_annual_leakage: '',
    notes: '',
  })

  // Settings form state
  const [editForm, setEditForm] = useState({
    business_name: '',
    industry: '',
    business_size: '',
    subscription_tier: '',
    subscription_status: '',
    client_phone: '',
    client_email: '',
    business_email: '',
    client_address: '',
    assigned_package: '',
  })

  // ── Data Fetching ──────────────────────────────────────────

  const fetchClient = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/clients/${clientId}`)
      if (!res.ok) throw new Error('Failed to fetch client')
      const data = await res.json()
      setClient(data.client)
      setTasks(data.tasks || [])
      setLogs(data.logs || [])
      setEditForm({
        business_name: data.client.business_name || '',
        industry: data.client.industry || '',
        business_size: data.client.business_size || '',
        subscription_tier: data.client.subscription_tier || 'free',
        subscription_status: data.client.subscription_status || 'active',
        client_phone: data.client.client_phone || '',
        client_email: data.client.client_email || '',
        business_email: data.client.business_email || '',
        client_address: data.client.client_address || '',
        assigned_package: data.client.assigned_package || '',
      })
    } catch (err) {
      toast.error('Failed to load client details')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [clientId])

  const fetchBaselines = useCallback(async () => {
    setBaselinesLoading(true)
    try {
      const [blRes, roiRes] = await Promise.all([
        fetch(`/api/admin/baselines/${clientId}`),
        fetch(`/api/admin/baselines/${clientId}/roi`),
      ])
      if (blRes.ok) {
        const blData = await blRes.json()
        setBaselines(blData.baselines || [])
      }
      if (roiRes.ok) {
        const roiData = await roiRes.json()
        setRoiComparison(roiData.comparison || null)
      }
    } catch (err) {
      console.error('Failed to fetch baselines:', err)
    } finally {
      setBaselinesLoading(false)
    }
  }, [clientId])

  useEffect(() => {
    fetchClient()
  }, [fetchClient])

  useEffect(() => {
    if (activeTab === 'baselines') {
      fetchBaselines()
    }
  }, [activeTab, fetchBaselines])

  // ── Actions ────────────────────────────────────────────────

  const updateTaskStatus = async (taskId: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/clients/${clientId}/tasks`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId, status }),
      })
      if (!res.ok) throw new Error('Failed to update task')
      toast.success('Task updated')
      fetchClient()
    } catch (err) {
      toast.error('Failed to update task')
      console.error(err)
    }
  }

  const saveSettings = async () => {
    setSaving(true)
    try {
      const res = await fetch(`/api/admin/clients/${clientId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      })
      if (!res.ok) throw new Error('Failed to save')
      toast.success('Client updated')
      fetchClient()
    } catch (err) {
      toast.error('Failed to save changes')
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const deleteClient = async () => {
    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/clients/${clientId}`, {
        method: 'DELETE',
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to delete client')
      }
      toast.success('Client permanently deleted')
      router.push('/admin/clients')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete client')
      console.error(err)
    } finally {
      setDeleting(false)
    }
  }

  const handleImpersonate = async () => {
    setImpersonating(true)
    try {
      const res = await fetch('/api/admin/impersonate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId: clientId }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Impersonation failed')
      }
      const data = await res.json()

      // Set the impersonation cookie BEFORE opening the magic link.
      // This cookie is read by the ImpersonationBanner to show
      // the admin indicator and enable secure exit.
      // SameSite=Strict prevents CSRF; Secure ensures HTTPS-only.
      if (data.impersonationToken) {
        const maxAge = 3600 // 1 hour, matches token expiry
        const secure = window.location.protocol === 'https:' ? '; Secure' : ''
        document.cookie = `m4e_impersonation=${encodeURIComponent(data.impersonationToken)}; path=/; max-age=${maxAge}; SameSite=Strict${secure}`
      }

      window.open(data.url, '_blank')
      toast.success(`Opened ${data.targetName || 'client'} session in new tab`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Impersonation failed')
      console.error(err)
    } finally {
      setImpersonating(false)
    }
  }
  const handleResendWelcome = async () => {
    if (!client) return
    setResendingEmail(true)
    try {
      const res = await fetch(`/api/admin/clients/${client.id}/resend-welcome`, {
        method: 'POST',
      })
      const data = await res.json()
      if (res.ok && data.success) {
        toast.success('Welcome email resent', {
          description: `Sent to ${client.client_email}. New temp password: ${data.temporaryPassword}`,
          duration: 10000,
        })
      } else if (res.status === 207) {
        // Password reset but email failed
        toast.warning('Password reset but email failed', {
          description: `New temp password: ${data.temporaryPassword}. Email error: ${data.error}`,
          duration: 15000,
        })
      } else {
        toast.error('Failed to resend welcome email', {
          description: data.error || 'Unknown error',
        })
      }
    } catch {
      toast.error('Failed to resend welcome email')
    } finally {
      setResendingEmail(false)
    }
  }


  const saveBaseline = async () => {
    setBaselineSaving(true)
    try {
      const metrics: Record<string, unknown> = { accountId: clientId }
      if (baselineForm.monthly_revenue) metrics.monthly_revenue = parseFloat(baselineForm.monthly_revenue)
      if (baselineForm.monthly_whatsapp_messages) metrics.monthly_whatsapp_messages = parseInt(baselineForm.monthly_whatsapp_messages)
      if (baselineForm.avg_response_time_hours) metrics.avg_response_time_hours = parseFloat(baselineForm.avg_response_time_hours)
      if (baselineForm.customer_count) metrics.customer_count = parseInt(baselineForm.customer_count)
      if (baselineForm.dormant_customer_percent) metrics.dormant_customer_percent = parseFloat(baselineForm.dormant_customer_percent)
      if (baselineForm.staff_count) metrics.staff_count = parseInt(baselineForm.staff_count)
      if (baselineForm.monthly_missed_messages) metrics.monthly_missed_messages = parseInt(baselineForm.monthly_missed_messages)
      if (baselineForm.audit_total_annual_leakage) metrics.audit_total_annual_leakage = parseFloat(baselineForm.audit_total_annual_leakage)
      if (baselineForm.notes) metrics.notes = baselineForm.notes

      const res = await fetch('/api/admin/baselines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(metrics),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to save baseline')
      }
      toast.success('Baseline saved')
      fetchBaselines()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save baseline')
      console.error(err)
    } finally {
      setBaselineSaving(false)
    }
  }

  // ── Render Guards ──────────────────────────────────────────

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!client) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background gap-4">
        <p className="text-muted-foreground">Client not found</p>
        <Button variant="outline" onClick={() => router.push('/admin/clients')}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to Clients
        </Button>
      </div>
    )
  }

  // ── Helpers ────────────────────────────────────────────────

  const formatNumber = (n: number | null) => {
    if (n == null) return '—'
    return n.toLocaleString()
  }

  const formatCurrency = (n: number | null) => {
    if (n == null) return '—'
    return '₦' + n.toLocaleString()
  }

  const formatPercent = (n: number | null) => {
    if (n == null) return '—'
    return (n >= 0 ? '+' : '') + n.toFixed(1) + '%'
  }

  // ── Main Render ────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" size="sm" onClick={() => router.push('/admin/clients')} className="mb-3">
            <ArrowLeft className="mr-1 h-4 w-4" /> Back to Clients
          </Button>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{client.business_name || client.name}</h1>
              <div className="mt-1 flex items-center gap-2">
                <Badge className={TIER_COLORS[client.subscription_tier] || TIER_COLORS.free}>
                  {client.subscription_tier}
                </Badge>
                <Badge variant="outline">{client.subscription_status}</Badge>
                {client.whatsapp ? (
                  <Badge className="bg-emerald-500/20 text-emerald-400">
                    <Wifi className="mr-1 h-3 w-3" /> WhatsApp Connected
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-muted-foreground">
                    <WifiOff className="mr-1 h-3 w-3" /> WhatsApp Not Connected
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right mr-2">
                <p className="text-sm text-muted-foreground">Onboarding</p>
                <div className="flex items-center gap-2">
                  <Progress value={client.onboarding_progress} className="h-2 w-24" />
                  <span className="text-sm font-medium text-foreground">{client.onboarding_progress}%</span>
                </div>
              </div>

              {/* Resend Welcome Email Button */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-blue-500/30 text-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
                    disabled={resendingEmail}
                    title="Resend welcome email"
                  >
                    {resendingEmail ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Mail className="h-4 w-4" />
                    )}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-card border-border">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-foreground">Resend Welcome Email</AlertDialogTitle>
                    <AlertDialogDescription className="text-muted-foreground">
                      This will generate a <strong className="text-foreground">new temporary password</strong> and send a welcome email to <strong className="text-foreground">{client.client_email}</strong>. The previous password will stop working.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="border-border">Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleResendWelcome}
                      className="bg-blue-600 text-white hover:bg-blue-700"
                    >
                      {resendingEmail ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</>
                      ) : (
                        <><Mail className="mr-2 h-4 w-4" /> Resend Welcome Email</>
                      )}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              {/* Impersonate Button */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-amber-500/30 text-amber-500 hover:bg-amber-500/10 hover:text-amber-400"
                    disabled={impersonating}
                    title="Login as client"
                  >
                    {impersonating ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <LogIn className="h-4 w-4" />
                    )}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-card border-border">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-foreground">Login as Client</AlertDialogTitle>
                    <AlertDialogDescription className="text-muted-foreground">
                      You will be logged into <strong className="text-foreground">{client.business_name || client.name}</strong>&apos;s account in a new tab. This action is logged for security.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="border-border">Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleImpersonate}
                      className="bg-amber-600 text-white hover:bg-amber-700"
                    >
                      {impersonating ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Opening...</>
                      ) : (
                        <><LogIn className="mr-2 h-4 w-4" /> Login as Client</>
                      )}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              {/* Delete Button */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-red-500/30 text-red-500 hover:bg-red-500/10 hover:text-red-400"
                    disabled={deleting}
                    title="Delete client"
                  >
                    {deleting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-card border-border">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-foreground">Delete Client Permanently</AlertDialogTitle>
                    <AlertDialogDescription className="text-muted-foreground">
                      Are you sure you want to permanently delete <strong className="text-foreground">{client.business_name || client.name}</strong> and all their data? This includes contacts, conversations, campaigns, WhatsApp configuration, and all associated records. <strong>This cannot be undone.</strong>
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="border-border">Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={deleteClient}
                      className="bg-red-600 text-white hover:bg-red-700"
                    >
                      {deleting ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Deleting...</>
                      ) : (
                        <><Trash2 className="mr-2 h-4 w-4" /> Delete Permanently</>
                      )}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-1 rounded-lg border border-border bg-muted/30 p-1">
          {TABS.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* ═══════════════════════════════════════════════════════
            Overview Tab
           ═══════════════════════════════════════════════════════ */}
        {activeTab === 'overview' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground text-sm">Business Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Business:</span>
                  <span className="text-foreground">{client.business_name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Industry:</span>
                  <span className="text-foreground capitalize">{client.industry || 'Not set'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Size:</span>
                  <span className="text-foreground">{client.business_size || 'Not set'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Address:</span>
                  <span className="text-foreground">{client.client_address || 'Not provided'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">CAC Status:</span>
                  <Badge variant="outline">{client.cac_status}</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground text-sm">Owner Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Name:</span>
                  <span className="text-foreground">{client.owner?.full_name || 'Unknown'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Email:</span>
                  <span className="text-foreground">{client.client_email || client.owner?.email || 'Not set'}</span>
                </div>
                {client.business_email && (
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Business Email:</span>
                    <span className="text-foreground">{client.business_email}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="text-foreground">{client.client_phone || 'Not provided'}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground text-sm">Subscription</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Tier</span>
                  <Badge className={TIER_COLORS[client.subscription_tier] || TIER_COLORS.free}>
                    {client.subscription_tier}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant="outline">{client.subscription_status}</Badge>
                </div>
                {client.assigned_package && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Package</span>
                    <span className="text-foreground">{client.assigned_package}</span>
                  </div>
                )}
                {client.package_start_date && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Package Start</span>
                    <span className="text-foreground">{new Date(client.package_start_date).toLocaleDateString()}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground text-sm">Key Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Contacts</span>
                  <span className="text-foreground font-medium">{client.contact_count}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Onboarding</span>
                  <span className="text-foreground">{client.onboarding_completed}/{client.onboarding_total} tasks</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Provisioned</span>
                  <span className="text-foreground">
                    {client.provisioned_at ? new Date(client.provisioned_at).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Created</span>
                  <span className="text-foreground">{new Date(client.created_at).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════
            Onboarding Tab
           ═══════════════════════════════════════════════════════ */}
        {activeTab === 'onboarding' && (
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-foreground">Onboarding Tasks</CardTitle>
              <CardDescription>
                {client.onboarding_completed} of {client.onboarding_total} tasks completed
              </CardDescription>
              <Progress value={client.onboarding_progress} className="h-2 mt-2" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-lg border border-border p-3 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {task.status === 'completed' ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                      ) : task.status === 'in_progress' ? (
                        <TrendingUp className="h-5 w-5 text-blue-400 shrink-0" />
                      ) : task.status === 'skipped' ? (
                        <SkipForward className="h-5 w-5 text-muted-foreground shrink-0" />
                      ) : (
                        <Clock className="h-5 w-5 text-muted-foreground shrink-0" />
                      )}
                      <div>
                        <p className={`text-sm font-medium ${
                          task.status === 'completed' ? 'text-muted-foreground line-through' : 'text-foreground'
                        }`}>
                          {task.task_title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <Badge className={`text-[10px] px-1.5 py-0 ${CATEGORY_COLORS[task.task_category] || 'bg-muted text-muted-foreground'}`}>
                            {task.task_category}
                          </Badge>
                          {task.completed_at && (
                            <span className="text-[10px] text-muted-foreground">
                              Completed {new Date(task.completed_at).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {task.status === 'pending' && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateTaskStatus(task.id, 'in_progress')}
                            title="Start"
                          >
                            <Play className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateTaskStatus(task.id, 'skipped')}
                            title="Skip"
                          >
                            <SkipForward className="h-3.5 w-3.5" />
                          </Button>
                        </>
                      )}
                      {task.status === 'in_progress' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateTaskStatus(task.id, 'completed')}
                          title="Complete"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        </Button>
                      )}
                      {(task.status === 'completed' || task.status === 'skipped') && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateTaskStatus(task.id, 'pending')}
                          title="Reset"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* ═══════════════════════════════════════════════════════
            Baselines Tab
           ═══════════════════════════════════════════════════════ */}
        {activeTab === 'baselines' && (
          <div className="space-y-6">
            {/* ROI Comparison Card */}
            {roiComparison && (
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <TrendingUp className="h-5 w-5 text-emerald-400" />
                    ROI Comparison
                  </CardTitle>
                  <CardDescription>
                    Comparing onboarding baseline ({new Date(roiComparison.onboarding.captured_at).toLocaleDateString()}) to latest snapshot ({new Date(roiComparison.latest.captured_at).toLocaleDateString()}) — {roiComparison.daysBetween} days
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {roiComparison.comparisons.map((c) => (
                      <div
                        key={c.metric}
                        className={`rounded-lg border p-3 ${
                          c.improved
                            ? 'border-emerald-500/30 bg-emerald-500/5'
                            : c.change === 0 || c.change == null
                            ? 'border-border bg-muted/30'
                            : 'border-red-500/30 bg-red-500/5'
                        }`}
                      >
                        <p className="text-xs text-muted-foreground mb-1">{c.label}</p>
                        <div className="flex items-end justify-between">
                          <div>
                            <span className="text-sm text-muted-foreground">{formatNumber(c.before)}</span>
                            <span className="text-muted-foreground mx-1">→</span>
                            <span className="text-sm font-medium text-foreground">{formatNumber(c.after)}</span>
                          </div>
                          {c.percentChange != null && (
                            <div className={`flex items-center gap-0.5 text-xs font-medium ${
                              c.improved ? 'text-emerald-400' : c.change === 0 ? 'text-muted-foreground' : 'text-red-400'
                            }`}>
                              {c.improved ? (
                                <ArrowUpRight className="h-3 w-3" />
                              ) : c.change === 0 ? (
                                <Minus className="h-3 w-3" />
                              ) : (
                                <ArrowDownRight className="h-3 w-3" />
                              )}
                              {formatPercent(c.percentChange)}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Baseline Entry Form */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Plus className="h-5 w-5 text-primary" />
                  Record Baseline Metrics
                </CardTitle>
                <CardDescription>
                  Enter self-reported metrics from the client. These are captured at onboarding and compared over time.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Monthly Revenue (₦)</Label>
                    <Input
                      type="number"
                      value={baselineForm.monthly_revenue}
                      onChange={(e) => setBaselineForm((p) => ({ ...p, monthly_revenue: e.target.value }))}
                      placeholder="e.g. 5000000"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Customer Count</Label>
                    <Input
                      type="number"
                      value={baselineForm.customer_count}
                      onChange={(e) => setBaselineForm((p) => ({ ...p, customer_count: e.target.value }))}
                      placeholder="e.g. 500"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">WhatsApp Messages/Month</Label>
                    <Input
                      type="number"
                      value={baselineForm.monthly_whatsapp_messages}
                      onChange={(e) => setBaselineForm((p) => ({ ...p, monthly_whatsapp_messages: e.target.value }))}
                      placeholder="e.g. 2000"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Avg Response Time (hours)</Label>
                    <Input
                      type="number"
                      step="0.5"
                      value={baselineForm.avg_response_time_hours}
                      onChange={(e) => setBaselineForm((p) => ({ ...p, avg_response_time_hours: e.target.value }))}
                      placeholder="e.g. 4.5"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Dormant Customers (%)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={baselineForm.dormant_customer_percent}
                      onChange={(e) => setBaselineForm((p) => ({ ...p, dormant_customer_percent: e.target.value }))}
                      placeholder="e.g. 35"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Staff Count</Label>
                    <Input
                      type="number"
                      value={baselineForm.staff_count}
                      onChange={(e) => setBaselineForm((p) => ({ ...p, staff_count: e.target.value }))}
                      placeholder="e.g. 12"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Missed Messages/Month</Label>
                    <Input
                      type="number"
                      value={baselineForm.monthly_missed_messages}
                      onChange={(e) => setBaselineForm((p) => ({ ...p, monthly_missed_messages: e.target.value }))}
                      placeholder="e.g. 150"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">Annual Revenue Leakage (₦)</Label>
                    <Input
                      type="number"
                      value={baselineForm.audit_total_annual_leakage}
                      onChange={(e) => setBaselineForm((p) => ({ ...p, audit_total_annual_leakage: e.target.value }))}
                      placeholder="e.g. 12000000"
                      className="bg-muted border-border"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Notes</Label>
                  <Input
                    value={baselineForm.notes}
                    onChange={(e) => setBaselineForm((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="Any additional context..."
                    className="bg-muted border-border"
                  />
                </div>
                <div className="flex justify-end">
                  <Button onClick={saveBaseline} disabled={baselineSaving}>
                    {baselineSaving ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</>
                    ) : (
                      <><Save className="mr-2 h-4 w-4" /> Save Baseline</>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Existing Baselines */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground">Baseline History</CardTitle>
                <CardDescription>
                  {baselines.length} baseline{baselines.length !== 1 ? 's' : ''} recorded
                </CardDescription>
              </CardHeader>
              <CardContent>
                {baselinesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : baselines.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-8 text-center">
                    No baselines recorded yet. Use the form above to capture the first baseline.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {baselines.map((bl) => (
                      <div key={bl.id} className="rounded-lg border border-border p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {bl.capture_type}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(bl.captured_at).toLocaleString()}
                            </span>
                          </div>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4 text-xs">
                          {bl.monthly_revenue != null && (
                            <div>
                              <span className="text-muted-foreground">Revenue: </span>
                              <span className="text-foreground font-medium">{formatCurrency(bl.monthly_revenue)}</span>
                            </div>
                          )}
                          {bl.customer_count != null && (
                            <div>
                              <span className="text-muted-foreground">Customers: </span>
                              <span className="text-foreground font-medium">{formatNumber(bl.customer_count)}</span>
                            </div>
                          )}
                          {bl.monthly_whatsapp_messages != null && (
                            <div>
                              <span className="text-muted-foreground">WA Msgs: </span>
                              <span className="text-foreground font-medium">{formatNumber(bl.monthly_whatsapp_messages)}</span>
                            </div>
                          )}
                          {bl.avg_response_time_hours != null && (
                            <div>
                              <span className="text-muted-foreground">Resp Time: </span>
                              <span className="text-foreground font-medium">{bl.avg_response_time_hours}h</span>
                            </div>
                          )}
                          {bl.dormant_customer_percent != null && (
                            <div>
                              <span className="text-muted-foreground">Dormant: </span>
                              <span className="text-foreground font-medium">{bl.dormant_customer_percent}%</span>
                            </div>
                          )}
                          {bl.staff_count != null && (
                            <div>
                              <span className="text-muted-foreground">Staff: </span>
                              <span className="text-foreground font-medium">{bl.staff_count}</span>
                            </div>
                          )}
                          {bl.monthly_missed_messages != null && (
                            <div>
                              <span className="text-muted-foreground">Missed: </span>
                              <span className="text-foreground font-medium">{formatNumber(bl.monthly_missed_messages)}</span>
                            </div>
                          )}
                          {bl.audit_total_annual_leakage != null && (
                            <div>
                              <span className="text-muted-foreground">Leakage: </span>
                              <span className="text-foreground font-medium">{formatCurrency(bl.audit_total_annual_leakage)}</span>
                            </div>
                          )}
                          {bl.platform_contact_count != null && (
                            <div>
                              <span className="text-muted-foreground">Platform Contacts: </span>
                              <span className="text-foreground font-medium">{formatNumber(bl.platform_contact_count)}</span>
                            </div>
                          )}
                          {bl.platform_message_volume != null && (
                            <div>
                              <span className="text-muted-foreground">Platform Msgs: </span>
                              <span className="text-foreground font-medium">{formatNumber(bl.platform_message_volume)}</span>
                            </div>
                          )}
                          {bl.platform_automation_count != null && (
                            <div>
                              <span className="text-muted-foreground">Automations: </span>
                              <span className="text-foreground font-medium">{bl.platform_automation_count}</span>
                            </div>
                          )}
                        </div>
                        {bl.notes && (
                          <p className="mt-2 text-xs text-muted-foreground italic">{bl.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════
            Activity Tab
           ═══════════════════════════════════════════════════════ */}
        {activeTab === 'activity' && (
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-foreground">Provisioning Log</CardTitle>
              <CardDescription>Recent actions and changes for this client</CardDescription>
            </CardHeader>
            <CardContent>
              {logs.length === 0 ? (
                <p className="text-sm text-muted-foreground py-8 text-center">No activity recorded yet</p>
              ) : (
                <div className="space-y-3">
                  {logs.map((log) => (
                    <div key={log.id} className="flex items-start gap-3 rounded-lg border border-border/50 p-3">
                      <Activity className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{log.action.replace(/_/g, ' ')}</p>
                        {log.details && Object.keys(log.details).length > 0 && (
                          <pre className="mt-1 text-xs text-muted-foreground overflow-x-auto">
                            {JSON.stringify(log.details, null, 2)}
                          </pre>
                        )}
                        <p className="text-[10px] text-muted-foreground mt-1">
                          {new Date(log.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* ═══════════════════════════════════════════════════════
            Settings Tab
           ═══════════════════════════════════════════════════════ */}
        {activeTab === 'settings' && (
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-foreground">Client Settings</CardTitle>
              <CardDescription>Edit business details, subscription, and package</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">Business Name</Label>
                  <Input
                    value={editForm.business_name}
                    onChange={(e) => setEditForm((p) => ({ ...p, business_name: e.target.value }))}
                    className="bg-muted border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Industry</Label>
                  <Input
                    value={editForm.industry}
                    onChange={(e) => setEditForm((p) => ({ ...p, industry: e.target.value }))}
                    className="bg-muted border-border"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">Subscription Tier</Label>
                  <select
                    value={editForm.subscription_tier}
                    onChange={(e) => setEditForm((p) => ({ ...p, subscription_tier: e.target.value }))}
                    className="flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground"
                  >
                    <option value="free">Free</option>
                    <option value="starter">Starter</option>
                    <option value="professional">Professional</option>
                    <option value="business">Business</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Subscription Status</Label>
                  <select
                    value={editForm.subscription_status}
                    onChange={(e) => setEditForm((p) => ({ ...p, subscription_status: e.target.value }))}
                    className="flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground"
                  >
                    <option value="active">Active</option>
                    <option value="trialing">Trial</option>
                    <option value="past_due">Past Due</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">Owner Email</Label>
                  <Input
                    value={editForm.client_email}
                    onChange={(e) => setEditForm((p) => ({ ...p, client_email: e.target.value }))}
                    className="bg-muted border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Business Email</Label>
                  <Input
                    type="email"
                    value={editForm.business_email}
                    onChange={(e) => setEditForm((p) => ({ ...p, business_email: e.target.value }))}
                    placeholder="info@business.com"
                    className="bg-muted border-border"
                  />
                  <p className="text-xs text-muted-foreground">General business contact email</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">Phone</Label>
                  <Input
                    value={editForm.client_phone}
                    onChange={(e) => setEditForm((p) => ({ ...p, client_phone: e.target.value }))}
                    className="bg-muted border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Business Size</Label>
                  <Input
                    value={editForm.business_size}
                    onChange={(e) => setEditForm((p) => ({ ...p, business_size: e.target.value }))}
                    className="bg-muted border-border"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Address</Label>
                <Input
                  value={editForm.client_address}
                  onChange={(e) => setEditForm((p) => ({ ...p, client_address: e.target.value }))}
                  className="bg-muted border-border"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Assigned Package</Label>
                <select
                  value={editForm.assigned_package}
                  onChange={(e) => setEditForm((p) => ({ ...p, assigned_package: e.target.value }))}
                  className="flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground"
                >
                  <option value="">No Package</option>
                  <option value="pkg1_reactivation">Package 1: Reactivation</option>
                  <option value="pkg2_online_presence">Package 2: Online Presence</option>
                  <option value="pkg3_growth_engine">Package 3: Growth Engine</option>
                  <option value="full_programme">Full Programme</option>
                  <option value="unicorn_programme">Unicorn Programme</option>
                </select>
              </div>

              <div className="flex justify-end pt-4 border-t border-border">
                <Button onClick={saveSettings} disabled={saving}>
                  {saving ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</>
                  ) : (
                    <><Save className="mr-2 h-4 w-4" /> Save Changes</>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
