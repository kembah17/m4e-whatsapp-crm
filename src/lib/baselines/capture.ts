import { supabaseAdmin } from '@/lib/ecommerce/admin-client'

// ── Types ────────────────────────────────────────────────────

export interface ManualMetrics {
  monthly_revenue?: number
  monthly_whatsapp_messages?: number
  avg_response_time_hours?: number
  customer_count?: number
  dormant_customer_percent?: number
  staff_count?: number
  monthly_missed_messages?: number
  audit_total_annual_leakage?: number
  audit_results?: Record<string, unknown>
  notes?: string
}

export interface BaselineRecord {
  id: string
  account_id: string
  captured_at: string
  capture_type: string
  metrics: Record<string, unknown>
  monthly_revenue: number | null
  monthly_whatsapp_messages: number | null
  avg_response_time_hours: number | null
  customer_count: number | null
  dormant_customer_percent: number | null
  staff_count: number | null
  monthly_missed_messages: number | null
  audit_total_annual_leakage: number | null
  audit_results: Record<string, unknown> | null
  platform_contact_count: number | null
  platform_avg_response_time_seconds: number | null
  platform_message_volume: number | null
  platform_automation_count: number | null
  notes: string | null
  created_by: string | null
}

export interface MetricComparison {
  metric: string
  label: string
  before: number | null
  after: number | null
  change: number | null
  percentChange: number | null
  improved: boolean
}

export interface ROIComparison {
  onboarding: BaselineRecord
  latest: BaselineRecord
  daysBetween: number
  comparisons: MetricComparison[]
}

// ── Capture Functions ────────────────────────────────────────

export async function captureOnboardingBaseline(
  accountId: string,
  manualMetrics: ManualMetrics,
  createdBy?: string
): Promise<BaselineRecord> {
  const db = supabaseAdmin()

  const { data, error } = await db
    .from('client_baselines')
    .upsert(
      {
        account_id: accountId,
        capture_type: 'onboarding',
        monthly_revenue: manualMetrics.monthly_revenue ?? null,
        monthly_whatsapp_messages: manualMetrics.monthly_whatsapp_messages ?? null,
        avg_response_time_hours: manualMetrics.avg_response_time_hours ?? null,
        customer_count: manualMetrics.customer_count ?? null,
        dormant_customer_percent: manualMetrics.dormant_customer_percent ?? null,
        staff_count: manualMetrics.staff_count ?? null,
        monthly_missed_messages: manualMetrics.monthly_missed_messages ?? null,
        audit_total_annual_leakage: manualMetrics.audit_total_annual_leakage ?? null,
        audit_results: manualMetrics.audit_results ?? null,
        notes: manualMetrics.notes ?? null,
        created_by: createdBy || null,
      },
      { onConflict: 'account_id,capture_type,captured_at' }
    )
    .select()
    .single()

  if (error) throw error
  return data as BaselineRecord
}

export async function captureAutoMetrics(
  accountId: string
): Promise<BaselineRecord> {
  const db = supabaseAdmin()

  // Get platform metrics in parallel
  const [contactCount, messageVolume, automationCount] = await Promise.all([
    db
      .from('contacts')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId),
    db
      .from('messages')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId),
    db
      .from('automations')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId)
      .eq('is_active', true),
  ])

  // Update the latest onboarding baseline with platform metrics
  const { data, error } = await db
    .from('client_baselines')
    .update({
      platform_contact_count: contactCount.count || 0,
      platform_message_volume: messageVolume.count || 0,
      platform_automation_count: automationCount.count || 0,
    })
    .eq('account_id', accountId)
    .eq('capture_type', 'onboarding')
    .order('captured_at', { ascending: false })
    .limit(1)
    .select()
    .single()

  if (error) throw error
  return data as BaselineRecord
}

export async function capturePackageEndBaseline(
  accountId: string,
  createdBy?: string
): Promise<BaselineRecord> {
  const db = supabaseAdmin()

  // Capture all current platform metrics as a new snapshot
  const [contactCount, messageVolume, automationCount] = await Promise.all([
    db
      .from('contacts')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId),
    db
      .from('messages')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId),
    db
      .from('automations')
      .select('id', { count: 'exact', head: true })
      .eq('account_id', accountId)
      .eq('is_active', true),
  ])

  const { data, error } = await db
    .from('client_baselines')
    .insert({
      account_id: accountId,
      capture_type: 'package_end',
      platform_contact_count: contactCount.count || 0,
      platform_message_volume: messageVolume.count || 0,
      platform_automation_count: automationCount.count || 0,
      created_by: createdBy || null,
    })
    .select()
    .single()

  if (error) throw error
  return data as BaselineRecord
}

// ── ROI Comparison ───────────────────────────────────────────

function calcChange(
  label: string,
  metric: string,
  before: number | null,
  after: number | null,
  higherIsBetter = true
): MetricComparison {
  const change =
    before != null && after != null ? after - before : null
  const percentChange =
    before != null && after != null && before !== 0
      ? ((after - before) / Math.abs(before)) * 100
      : null
  const improved =
    change != null
      ? higherIsBetter
        ? change > 0
        : change < 0
      : false

  return { metric, label, before, after, change, percentChange, improved }
}

export async function generateROIComparison(
  accountId: string
): Promise<ROIComparison | null> {
  const db = supabaseAdmin()

  // Get onboarding baseline (earliest)
  const { data: onboarding } = await db
    .from('client_baselines')
    .select('*')
    .eq('account_id', accountId)
    .eq('capture_type', 'onboarding')
    .order('captured_at', { ascending: true })
    .limit(1)
    .single()

  // Get latest baseline (any type)
  const { data: latest } = await db
    .from('client_baselines')
    .select('*')
    .eq('account_id', accountId)
    .order('captured_at', { ascending: false })
    .limit(1)
    .single()

  if (!onboarding || !latest) return null

  // If onboarding and latest are the same record, no comparison possible
  if (onboarding.id === latest.id) return null

  const daysBetween = Math.round(
    (new Date(latest.captured_at).getTime() -
      new Date(onboarding.captured_at).getTime()) /
      (1000 * 60 * 60 * 24)
  )

  const comparisons: MetricComparison[] = [
    calcChange('Monthly Revenue', 'monthly_revenue', onboarding.monthly_revenue, latest.monthly_revenue, true),
    calcChange('Customer Count', 'customer_count', onboarding.customer_count, latest.customer_count, true),
    calcChange('WhatsApp Messages/mo', 'monthly_whatsapp_messages', onboarding.monthly_whatsapp_messages, latest.monthly_whatsapp_messages, true),
    calcChange('Avg Response Time (hrs)', 'avg_response_time_hours', onboarding.avg_response_time_hours, latest.avg_response_time_hours, false),
    calcChange('Dormant Customers %', 'dormant_customer_percent', onboarding.dormant_customer_percent, latest.dormant_customer_percent, false),
    calcChange('Missed Messages/mo', 'monthly_missed_messages', onboarding.monthly_missed_messages, latest.monthly_missed_messages, false),
    calcChange('Platform Contacts', 'platform_contact_count', onboarding.platform_contact_count, latest.platform_contact_count, true),
    calcChange('Platform Messages', 'platform_message_volume', onboarding.platform_message_volume, latest.platform_message_volume, true),
    calcChange('Active Automations', 'platform_automation_count', onboarding.platform_automation_count, latest.platform_automation_count, true),
    calcChange('Annual Revenue Leakage', 'audit_total_annual_leakage', onboarding.audit_total_annual_leakage, latest.audit_total_annual_leakage, false),
  ]

  return {
    onboarding: onboarding as BaselineRecord,
    latest: latest as BaselineRecord,
    daysBetween,
    comparisons: comparisons.filter((c) => c.before != null || c.after != null),
  }
}
