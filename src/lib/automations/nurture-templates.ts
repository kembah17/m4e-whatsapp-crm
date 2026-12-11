export interface NurtureTouch {
  day: number
  name: string
  subject: string
  bodyTemplate: string
  channel: 'email' | 'whatsapp'
}

/**
 * Post-audit lead nurture sequence.
 * Triggered when a prospect completes the WhatsApp Leakage Audit on the website
 * and downloads their PDF report. The lead is sent to Brevo via /api/contact,
 * and this sequence defines the follow-up touches.
 *
 * Placeholders: {name}, {businessName}, {totalLeakage}, {monthlyLeakage},
 * {topLeakageType}, {topLeakageAmount}, {topLeakageTalkingPoint},
 * {topLeakageSolution}, {industry}
 */
export const POST_AUDIT_NURTURE_SEQUENCE: NurtureTouch[] = [
  {
    day: 0,
    name: 'WhatsApp Thank You',
    subject: '',
    channel: 'whatsapp',
    bodyTemplate: `Hi {name}, thank you for completing the WhatsApp Leakage Audit for {businessName}!

Your results show an annual leakage of ₦{totalLeakage}. We've sent a detailed breakdown to your email.

The good news? Every naira of that leakage is recoverable.

Reply REVIEW to discuss your results with our team.`,
  },
  {
    day: 0,
    name: 'Thank You',
    subject: 'Your WhatsApp Leakage Audit Results',
    channel: 'email',
    bodyTemplate: `Hi {name},

Thank you for completing the WhatsApp Leakage Audit for {businessName}.

Your results show a total annual leakage of ₦{totalLeakage}. That’s money your business is losing through inefficient WhatsApp operations.

The good news? Every naira of that leakage is recoverable with the right systems in place.

We’ve saved your detailed report — you can review it anytime.

Best regards,
The Marketing4Effect Team`,
  },
  {
    day: 2,
    name: 'Social Proof',
    subject: 'How a Lagos retailer recovered ₦4.2M in leaked revenue',
    channel: 'email',
    bodyTemplate: `Hi {name},

Two days ago, you discovered that {businessName} is losing ₦{totalLeakage} annually through WhatsApp leakage.

You’re not alone. A Lagos-based retail business had similar numbers. Within 90 days of implementing our Business Growth Engine, they:

• Recovered 29% of dormant customers
• Reduced response time from 4 hours to under 2 minutes
• Increased monthly revenue by 23%

The difference? They stopped treating WhatsApp as just a messaging app and started treating it as a business system.

Want to see how this applies to {industry} businesses like yours?

Reply to this email and we’ll show you.

Best,
Marketing4Effect Team`,
  },
  {
    day: 5,
    name: 'Top Leakage Focus',
    subject: '{topLeakageType} is costing {businessName} the most',
    channel: 'email',
    bodyTemplate: `Hi {name},

Looking at your audit results, your biggest area of leakage is {topLeakageType}, costing {businessName} approximately ₦{topLeakageAmount} per year.

Here’s what that means in practical terms:
{topLeakageTalkingPoint}

Our Business Growth Engine addresses this specifically through:
{topLeakageSolution}

This isn’t theoretical — it’s a system that’s already working for Nigerian businesses in your industry.

Would you like a free 30-minute Business Technology Review to see exactly how we’d fix this for {businessName}?

Book here: https://marketing4effect.com/contact?utm_source=nurture&utm_medium=email&utm_campaign=post_audit_day5

Best,
Marketing4Effect Team`,
  },
  {
    day: 10,
    name: 'WhatsApp BTR Reminder',
    subject: '',
    channel: 'whatsapp',
    bodyTemplate: `Hi {name}, just sent you an email about a free Business Technology Review for {businessName}.

In 45 minutes, we'll show you exactly how to recover the ₦{totalLeakage} your audit revealed.

Reply BOOK to schedule yours — only 5 slots available this week.`,
  },
  {
    day: 10,
    name: 'BTR Invitation',
    subject: 'Free Business Technology Review for {businessName}',
    channel: 'email',
    bodyTemplate: `Hi {name},

I wanted to personally invite you to a complimentary Business Technology Review (BTR) for {businessName}.

In this 45-minute session, we’ll:

1. Review your WhatsApp Leakage Audit results in detail
2. Map each leakage area to specific solutions
3. Show you a live demo of the Business Growth Engine
4. Create a custom recovery plan for {businessName}
5. Calculate your expected ROI within 90 days

There’s no obligation — even if you decide not to work with us, you’ll walk away with actionable insights.

Book your free BTR: https://marketing4effect.com/contact?utm_source=nurture&utm_medium=email&utm_campaign=post_audit_day10

Spaces are limited to 5 per week.

Best regards,
Marketing4Effect Team`,
  },
  {
    day: 20,
    name: 'Urgency',
    subject: 'Your audit results expire in 10 days',
    channel: 'email',
    bodyTemplate: `Hi {name},

Your WhatsApp Leakage Audit results for {businessName} will expire in 10 days.

Since you completed the audit, your business has potentially lost another ₦{monthlyLeakage} in WhatsApp leakage.

That’s not a number we made up — it’s based on the data you provided.

Before your results expire, I’d encourage you to:

→ Book a free Business Technology Review
→ See exactly how we’d recover that revenue
→ Get a custom implementation plan

Book now: https://marketing4effect.com/contact?utm_source=nurture&utm_medium=email&utm_campaign=post_audit_day20

After 30 days, we’ll need to re-run the audit as your business metrics may have changed.

Don’t let another month of leakage go unaddressed.

Best,
Marketing4Effect Team`,
  },
]

/**
 * Interpolate placeholders in a nurture template body.
 */
export function interpolateNurtureTemplate(
  template: string,
  data: Record<string, string>,
): string {
  let result = template
  for (const [key, value] of Object.entries(data)) {
    result = result.replace(new RegExp(`\{${key}\}`, 'g'), value)
  }
  return result
}

/**
 * Get the nurture touch for a specific day.
 */
export function getNurtureTouchByDay(day: number): NurtureTouch | undefined {
  return POST_AUDIT_NURTURE_SEQUENCE.find((t) => t.day === day)
}

/**
 * Get all nurture touches up to a given day (inclusive).
 */
export function getNurtureTouchesUpToDay(day: number): NurtureTouch[] {
  return POST_AUDIT_NURTURE_SEQUENCE.filter((t) => t.day <= day)
}
