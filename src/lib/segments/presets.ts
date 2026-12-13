/**
 * Pre-built segment templates for common business use cases.
 *
 * Each template provides ready-to-use segment rules that users can
 * apply with one click instead of building rules from scratch.
 */

export interface SegmentTemplate {
  id: string
  name: string
  icon: string
  description: string
  category: 'engagement' | 'lifecycle' | 'value' | 'industry' | 'churn'
  rules: SegmentRule[]
}

export interface SegmentRule {
  field: string
  operator: string
  value: string | number | boolean
}

export const SEGMENT_TEMPLATES: SegmentTemplate[] = [
  // ── Engagement Segments ────────────────────────────────────
  {
    id: 'active_last_30',
    name: 'Active Last 30 Days',
    icon: '⚡',
    description: 'Contacts who interacted within the last 30 days',
    category: 'engagement',
    rules: [
      { field: 'last_interaction_at', operator: 'within_days', value: 30 },
    ],
  },
  {
    id: 'dormant_60_plus',
    name: 'Dormant 60+ Days',
    icon: '💤',
    description: 'Contacts with no interaction for over 60 days',
    category: 'engagement',
    rules: [
      { field: 'last_interaction_at', operator: 'older_than_days', value: 60 },
    ],
  },
  {
    id: 'dormant_90_plus',
    name: 'Dormant 90+ Days',
    icon: '❄️',
    description: 'Contacts with no interaction for over 90 days — reactivation candidates',
    category: 'engagement',
    rules: [
      { field: 'last_interaction_at', operator: 'older_than_days', value: 90 },
    ],
  },
  {
    id: 'never_responded',
    name: 'Never Responded',
    icon: '🚫',
    description: 'Contacts who received messages but never replied',
    category: 'engagement',
    rules: [
      { field: 'messages_received', operator: 'greater_than', value: 0 },
      { field: 'messages_sent', operator: 'equals', value: 0 },
    ],
  },
  {
    id: 'highly_engaged',
    name: 'Highly Engaged',
    icon: '🔥',
    description: 'Contacts with 5+ interactions in the last 30 days',
    category: 'engagement',
    rules: [
      { field: 'interaction_count_30d', operator: 'greater_than', value: 5 },
    ],
  },

  // ── Lifecycle Segments ─────────────────────────────────────
  {
    id: 'new_contacts_7d',
    name: 'New This Week',
    icon: '🆕',
    description: 'Contacts added in the last 7 days',
    category: 'lifecycle',
    rules: [
      { field: 'created_at', operator: 'within_days', value: 7 },
    ],
  },
  {
    id: 'new_contacts_30d',
    name: 'New This Month',
    icon: '📅',
    description: 'Contacts added in the last 30 days',
    category: 'lifecycle',
    rules: [
      { field: 'created_at', operator: 'within_days', value: 30 },
    ],
  },
  {
    id: 'has_email',
    name: 'Has Email Address',
    icon: '📧',
    description: 'Contacts with a valid email for multi-channel outreach',
    category: 'lifecycle',
    rules: [
      { field: 'email', operator: 'is_not_empty', value: true },
    ],
  },
  {
    id: 'missing_email',
    name: 'Missing Email',
    icon: '⚠️',
    description: 'Contacts without email — collect during next interaction',
    category: 'lifecycle',
    rules: [
      { field: 'email', operator: 'is_empty', value: true },
    ],
  },
  {
    id: 'missing_phone',
    name: 'Missing Phone/WhatsApp',
    icon: '📱',
    description: 'Contacts without phone number — collect via email',
    category: 'lifecycle',
    rules: [
      { field: 'phone', operator: 'is_empty', value: true },
    ],
  },
  {
    id: 'opted_out',
    name: 'Opted Out',
    icon: '🛑',
    description: 'Contacts who opted out of communications',
    category: 'lifecycle',
    rules: [
      { field: 'opted_out', operator: 'equals', value: true },
    ],
  },

  // ── Value Segments ────────────────────────────────────────
  {
    id: 'high_value',
    name: 'High-Value Customers',
    icon: '💎',
    description: 'Customers with total purchases above average',
    category: 'value',
    rules: [
      { field: 'total_purchase_value', operator: 'greater_than', value: 100000 },
    ],
  },
  {
    id: 'repeat_buyers',
    name: 'Repeat Buyers',
    icon: '🔄',
    description: 'Customers with 2+ purchases',
    category: 'value',
    rules: [
      { field: 'purchase_count', operator: 'greater_than', value: 1 },
    ],
  },
  {
    id: 'one_time_buyers',
    name: 'One-Time Buyers',
    icon: '1️⃣',
    description: 'Customers who bought once but never returned',
    category: 'value',
    rules: [
      { field: 'purchase_count', operator: 'equals', value: 1 },
      { field: 'last_purchase_at', operator: 'older_than_days', value: 60 },
    ],
  },
  {
    id: 'at_risk',
    name: 'At-Risk Customers',
    icon: '🚨',
    description: 'Previously active buyers who have gone quiet',
    category: 'value',
    rules: [
      { field: 'purchase_count', operator: 'greater_than', value: 0 },
      { field: 'last_interaction_at', operator: 'older_than_days', value: 45 },
    ],
  },

  // ── Industry-Specific Segments ────────────────────────────
  {
    id: 'birthday_this_month',
    name: 'Birthday This Month',
    icon: '🎂',
    description: 'Contacts with birthdays this month — send special offers',
    category: 'industry',
    rules: [
      { field: 'birthday_month', operator: 'equals', value: 'current_month' },
    ],
  },
  {
    id: 'location_lagos',
    name: 'Lagos Contacts',
    icon: '📍',
    description: 'Contacts located in Lagos',
    category: 'industry',
    rules: [
      { field: 'city', operator: 'equals', value: 'Lagos' },
    ],
  },
  {
    id: 'location_abuja',
    name: 'Abuja Contacts',
    icon: '📍',
    description: 'Contacts located in Abuja',
    category: 'industry',
    rules: [
      { field: 'city', operator: 'equals', value: 'Abuja' },
    ],
  },
  {
    id: 'vip_customers',
    name: 'VIP Customers',
    icon: '⭐',
    description: 'Top customers by purchase value and frequency',
    category: 'value',
    rules: [
      { field: 'purchase_count', operator: 'greater_than', value: 3 },
      { field: 'total_purchase_value', operator: 'greater_than', value: 500000 },
    ],
  },
  // ── Industry Workflow Bundle Segments ─────────────────────
  {
    id: 'high_value_customers',
    name: 'High-Value Customers',
    icon: '💰',
    description: 'Customers with total purchases exceeding ₦500,000',
    category: 'value',
    rules: [
      { field: 'total_purchase_value', operator: 'greater_than', value: 500000 },
    ],
  },
  {
    id: 'pending_payments',
    name: 'Pending Payments',
    icon: '⏳',
    description: 'Contacts with outstanding invoices or unpaid balances',
    category: 'value',
    rules: [
      { field: 'outstanding_balance', operator: 'greater_than', value: 0 },
    ],
  },
  {
    id: 'event_leads',
    name: 'Event & Catering Leads',
    icon: '🎉',
    description: 'Contacts tagged with event, catering, or party interest',
    category: 'industry',
    rules: [
      { field: 'tags', operator: 'contains', value: 'event' },
    ],
  },
  {
    id: 'property_seekers',
    name: 'Property Seekers',
    icon: '🏠',
    description: 'Contacts actively looking for property to buy or rent',
    category: 'industry',
    rules: [
      { field: 'tags', operator: 'contains', value: 'property-seeker' },
    ],
  },
  {
    id: 'appointment_no_shows',
    name: 'Appointment No-Shows',
    icon: '❌',
    description: 'Contacts who missed scheduled appointments without cancelling',
    category: 'engagement',
    rules: [
      { field: 'tags', operator: 'contains', value: 'no-show' },
    ],
  },
  {
    id: 'referral_sources',
    name: 'Referral Sources',
    icon: '🤝',
    description: 'Contacts who have referred other customers to the business',
    category: 'value',
    rules: [
      { field: 'referral_count', operator: 'greater_than', value: 0 },
    ],
  },
  {
    id: 'seasonal_buyers',
    name: 'Seasonal Buyers',
    icon: '📆',
    description: 'Contacts who purchase during specific periods like holidays, back-to-school, or festive seasons',
    category: 'industry',
    rules: [
      { field: 'tags', operator: 'contains', value: 'seasonal-buyer' },
    ],
  },
  {
    id: 'repeat_customers',
    name: 'Repeat Customers (3+)',
    icon: '🔄',
    description: 'Contacts with three or more completed purchases',
    category: 'value',
    rules: [
      { field: 'purchase_count', operator: 'greater_than', value: 2 },
    ],
  },

  // ── Inactivity Score Segments ──────────────────────────────
  {
    id: 'high_inactivity',
    name: 'High Inactivity Score (75+)',
    icon: '📉',
    description: 'Contacts with inactivity score above 75 — likely lost, consider sunset',
    category: 'engagement',
    rules: [{ field: 'inactivity_score', operator: 'greater_than', value: 75 }],
  },
  {
    id: 'cooling_contacts',
    name: 'Cooling Contacts (26-50)',
    icon: '🌡️',
    description: 'Contacts showing early signs of disengagement — intervene now',
    category: 'engagement',
    rules: [{ field: 'inactivity_score', operator: 'between', value: '26,50' }],
  },

  // ── Churn Archetype Segments ───────────────────────────────
  {
    id: 'churn_product_fit_drift',
    name: 'Churn: Product-Fit Drift',
    icon: '🔄',
    description: 'Contacts who churned due to product no longer fitting their needs',
    category: 'churn',
    rules: [{ field: 'churn_archetype', operator: 'equals', value: 'product_fit_drift' }],
  },
  {
    id: 'churn_price_objection',
    name: 'Churn: Price Objection',
    icon: '💰',
    description: 'Contacts who churned due to price sensitivity or competitor pricing',
    category: 'churn',
    rules: [{ field: 'churn_archetype', operator: 'equals', value: 'price_objection' }],
  },
  {
    id: 'churn_competitor_poaching',
    name: 'Churn: Competitor Poaching',
    icon: '🏴‍☠️',
    description: 'Contacts lost to competitors — export requests, competitor mentions',
    category: 'churn',
    rules: [{ field: 'churn_archetype', operator: 'equals', value: 'competitor_poaching' }],
  },
  {
    id: 'churn_natural_lifecycle',
    name: 'Churn: Natural Lifecycle',
    icon: '🍂',
    description: 'Contacts with natural end of engagement — seasonal or project-based',
    category: 'churn',
    rules: [{ field: 'churn_archetype', operator: 'equals', value: 'natural_lifecycle' }],
  },
  {
    id: 'churn_other',
    name: 'Churn: Unclassified',
    icon: '❓',
    description: 'Contacts with unclassified churn reason — requires manual review',
    category: 'churn',
    rules: [{ field: 'churn_archetype', operator: 'equals', value: 'other' }],
  },

]

export function getSegmentTemplate(id: string): SegmentTemplate | undefined {
  return SEGMENT_TEMPLATES.find((t) => t.id === id)
}

export function getSegmentTemplatesByCategory(
  category: SegmentTemplate['category']
): SegmentTemplate[] {
  return SEGMENT_TEMPLATES.filter((t) => t.category === category)
}


import {
  getReactivationSegmentThreshold,
  getIndustryReactivationConfig,
} from '../campaigns/industry-reactivation-config'

/**
 * Build industry-specific dormant segment presets.
 * Returns segments with the correct dormancy threshold for the given industry.
 *
 * For example, restaurant gets `dormant_30_plus` instead of the generic `dormant_60_plus`.
 */
export function buildIndustryDormantSegments(
  industry: string,
): SegmentTemplate[] {
  const config = getIndustryReactivationConfig(industry)
  const wave1Threshold = config.dormantThresholdDays
  const wave2Threshold = config.wave2ThresholdDays

  const wave1: SegmentTemplate = {
    id: `dormant_${wave1Threshold}_plus`,
    name: `Dormant ${wave1Threshold}+ Days`,
    icon: '💤',
    description: `Contacts with no interaction for over ${wave1Threshold} days — Wave 1 reactivation candidates`,
    category: 'engagement',
    rules: [
      { field: 'last_interaction_at', operator: 'older_than_days', value: wave1Threshold },
    ],
  }

  const wave2: SegmentTemplate = {
    id: `dormant_${wave2Threshold}_plus`,
    name: `Dormant ${wave2Threshold}+ Days (Deep)`,
    icon: '❄️',
    description: `Contacts with no interaction for over ${wave2Threshold} days — Wave 2 deep reactivation candidates`,
    category: 'engagement',
    rules: [
      { field: 'last_interaction_at', operator: 'older_than_days', value: wave2Threshold },
    ],
  }

  return [wave1, wave2]
}
