export interface LeakageSolution {
  solution: string
  bgeFeature: string
  talkingPoint: string
}

export const LEAKAGE_TO_SOLUTION: Record<string, LeakageSolution> = {
  'Response Leakage': {
    solution: 'AI Chatbot + Auto-routing + Response time alerts',
    bgeFeature: 'AI Settings \u2192 Chatbot + Automations \u2192 Response routing',
    talkingPoint:
      'Your team misses {missRate}% of messages. Our AI responds instantly 24/7.',
  },
  'Knowledge Leakage': {
    solution: 'Centralized CRM \u2014 all conversations in one place',
    bgeFeature: 'Inbox + Contacts + Conversation history',
    talkingPoint:
      'When staff leave, customer relationships stay. Everything is in one system.',
  },
  'Follow-Up Leakage': {
    solution: 'Automated follow-up sequences + Pipeline tracking',
    bgeFeature: 'Automations \u2192 Follow-up flows + Pipeline \u2192 Deal tracking',
    talkingPoint:
      '{warmLeads} warm leads per month get no follow-up. Automation fixes this.',
  },
  'Data Leakage': {
    solution: 'AI-powered conversation insights + Customer tagging',
    bgeFeature: 'AI Insights + Tags + Custom fields',
    talkingPoint:
      'Your WhatsApp conversations contain insights worth \u20a6{value} that nobody captures.',
  },
  'Dormant Customer Leakage': {
    solution: 'Reactivation campaigns (5-phase automated sequence)',
    bgeFeature: 'Campaigns \u2192 Reactivation + Segments \u2192 Dormant',
    talkingPoint:
      '{dormantPercent}% of your customers are dormant. Our 5-phase sequence brings them back.',
  },
  'Payment Leakage': {
    solution: 'Payment reminders + Invoice tracking',
    bgeFeature: 'Invoicing + Automations \u2192 Payment reminders',
    talkingPoint:
      '\u20a6{value} in promised payments never complete. Automated reminders fix this.',
  },
  'Intelligence Leakage': {
    solution: 'Trust Score analysis + Competitive monitoring',
    bgeFeature: 'Trust Score + AI Insights + Segments',
    talkingPoint:
      '{comparisonRate}% of customers are comparing you to competitors. We help you see this.',
  },
}

export function getRecommendedPackage(totalAnnualLeakage: number): {
  key: string
  name: string
  reason: string
} {
  if (totalAnnualLeakage >= 50_000_000) {
    return {
      key: 'full_programme',
      name: 'Full Programme (\u20a68.5M)',
      reason:
        'Your leakage exceeds \u20a650M/year \u2014 you need the complete system.',
    }
  }
  if (totalAnnualLeakage >= 20_000_000) {
    return {
      key: 'pkg3_growth_engine',
      name: 'Package 3: Growth Engine (\u20a64.5M)',
      reason:
        'Significant leakage across multiple areas requires comprehensive automation.',
    }
  }
  if (totalAnnualLeakage >= 10_000_000) {
    return {
      key: 'pkg2_online_presence',
      name: 'Package 2: Online Presence (\u20a63.2M)',
      reason:
        'Moderate leakage \u2014 online presence + automation will capture most of this.',
    }
  }
  return {
    key: 'pkg1_reactivation',
    name: 'Package 1: Reactivation (\u20a62.3M)',
    reason:
      'Start with reactivation to recover dormant revenue, then expand.',
  }
}

export function interpolateTalkingPoint(
  template: string,
  values: Record<string, string | number>,
): string {
  let result = template
  for (const [key, val] of Object.entries(values)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), String(val))
  }
  return result
}
