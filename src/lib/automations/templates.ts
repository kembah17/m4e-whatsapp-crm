import type {
  AutomationStepConfig,
  AutomationStepType,
  AutomationTriggerConfig,
  AutomationTriggerType,
} from '@/types'

export type TemplateSlug =
  | 'welcome_message'
  | 'out_of_office'
  | 'lead_qualifier'
  | 'follow_up_reminder'
  // Industry workflow bundle automations
  | 'payment_reminder'
  | 'delivery_notification'
  | 'appointment_reminder_24h'
  | 'review_request'
  | 'dormant_reactivation'
  | 'new_enquiry_auto_assign'
  | 'vip_alert'
  | 'overdue_payment_escalation'
  | 'booking_confirmation'
  | 'post_checkout_feedback'
  | 'sunset_campaign'
  // Churn archetype campaign templates
  | 'churn_product_fit'
  | 'churn_price_objection'
  | 'churn_competitor'
  // Human-in-the-loop escalation
  | 'high_value_escalation'
  // Industry-flexible reactivation (dynamic)
  | 'industry_reactivation'
  | 'industry_reactivation_wave2'
  // Data enrichment campaigns
  | 'collect_missing_email'
  | 'collect_missing_phone'
  // Cross-channel dual-channel campaign templates
  | 'email_bounce_whatsapp_followup'
  | 'email_opened_whatsapp_nudge'
  | 'whatsapp_failed_email_fallback'
  | 'email_clicked_whatsapp_offer'

export interface TemplateStepSeed {
  step_type: AutomationStepType
  step_config: AutomationStepConfig
  branch?: 'yes' | 'no' | null
  /** Index (within this seed list) of the Condition parent, if nested. */
  parent_index?: number | null
}

export interface AutomationTemplateDefinition {
  slug: TemplateSlug
  name: string
  description: string
  trigger_type: AutomationTriggerType
  trigger_config: AutomationTriggerConfig
  steps: TemplateStepSeed[]
}

export const AUTOMATION_TEMPLATES: Record<TemplateSlug, AutomationTemplateDefinition> = {
  welcome_message: {
    slug: 'welcome_message',
    name: 'Welcome Message',
    description: 'Auto-reply to first-time contacts with a greeting.',
    // first_inbound_message (added in PR #33) catches both brand-new
    // contacts AND manually-added/imported contacts on their first-ever
    // reply, which is what a user setting up a "welcome" automation
    // almost always wants. new_contact_created would miss the
    // manually-imported case.
    trigger_type: 'first_inbound_message',
    trigger_config: {},
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi! 👋 Thanks for reaching out. We'll get back to you shortly.",
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 24, unit: 'hours' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: `Welcome to {{business_name}} — Here's What to Expect`,
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Welcome, {{contact_name}}! 👋</h2><p>Thank you for reaching out to <strong>{{business_name}}</strong>. We are thrilled to have you here!</p><p>Here is what you can expect from us:</p><ul><li>Quick responses to your enquiries</li><li>Personalised recommendations tailored to your needs</li><li>Exclusive updates and offers delivered straight to you</li></ul><p>If you have any questions or need assistance, simply reply to this email or reach out to us on WhatsApp. We are always happy to help.</p><p style="margin-top: 24px;">Warm regards,<br/>The {{business_name}} Team</p></div>',
          text_body: 'Welcome, {{contact_name}}! Thank you for reaching out to {{business_name}}. We are thrilled to have you here. Expect quick responses, personalised recommendations, and exclusive updates. Reply to this email or reach out on WhatsApp if you need anything. Warm regards, The {{business_name}} Team.',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' },
      },
    ],
  },
  out_of_office: {
    slug: 'out_of_office',
    name: 'Out of Office',
    description: 'Auto-reply during off-hours so nobody is left waiting.',
    trigger_type: 'new_message_received',
    trigger_config: {},
    steps: [
      {
        step_type: 'condition',
        step_config: {
          subject: 'time_of_day',
          operand: '18:00-09:00',
        },
      },
      {
        step_type: 'send_message',
        step_config: {
          text:
            "Thanks for your message! Our team is offline right now (9am–6pm) and will reply first thing tomorrow.",
        },
        parent_index: 0,
        branch: 'yes',
      },
    ],
  },
  lead_qualifier: {
    slug: 'lead_qualifier',
    name: 'Lead Qualifier',
    description: 'Ask qualification questions to filter inbound leads.',
    trigger_type: 'keyword_match',
    trigger_config: {
      keywords: ['pricing', 'quote', 'buy'],
      match_type: 'contains',
    },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text:
            "Great — happy to help with pricing! Quick question: roughly how many seats are you looking for?",
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 1, unit: 'hours' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Thanks for Your Interest — Next Steps',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Hi {{contact_name}},</h2><p>Thank you for your interest in <strong>{{business_name}}</strong>! We are glad you reached out.</p><p>Here is a quick summary of what we offer:</p><ul><li>Tailored solutions designed for your business needs</li><li>Competitive pricing with flexible packages</li><li>Dedicated support from our team</li></ul><p>We would love to learn more about what you are looking for. Simply reply to this email or send us a message on WhatsApp to get started.</p><p style="margin-top: 24px;">Looking forward to hearing from you,<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, thank you for your interest in {{business_name}}! We offer tailored solutions, competitive pricing, and dedicated support. Reply to this email or message us on WhatsApp to get started. Looking forward to hearing from you, The {{business_name}} Team.',
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 10, unit: 'minutes' },
      },
      {
        step_type: 'assign_conversation',
        step_config: { mode: 'round_robin' },
      },
    ],
  },
  follow_up_reminder: {
    slug: 'follow_up_reminder',
    name: 'Follow-up Reminder',
    description: 'Send a nudge if a contact has not replied within 24 hours.',
    trigger_type: 'new_message_received',
    trigger_config: {},
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 1, unit: 'days' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text:
            "Just circling back — did you have any other questions for us? Happy to help!",
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 4, unit: 'hours' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: `Just Following Up — We're Here to Help`,
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Hi {{contact_name}},</h2><p>We just wanted to follow up on our recent conversation. We noticed we have not heard back from you and wanted to make sure you have everything you need.</p><p>If you had any questions or need further information, we are here to help. Simply reply to this email or send us a message on WhatsApp.</p><p>We value your time and look forward to assisting you.</p><p style="margin-top: 24px;">Kind regards,<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, we just wanted to follow up on our recent conversation. If you had any questions or need further information, we are here to help. Simply reply to this email or message us on WhatsApp. Kind regards, The {{business_name}} Team.',
        },
      },
    ],
  },

  // ── Industry Workflow Bundle Automations ────────────────────

  payment_reminder: {
    slug: 'payment_reminder',
    name: 'Payment Reminder',
    description: 'Send a reminder when a payment has been pending for 24 hours. Ideal for invoices, school fees, or order payments.',
    trigger_type: 'time_based',
    trigger_config: { delay_hours: 24, condition: 'deal_stage_is_payment_pending' },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'Hi! Just a friendly reminder that your payment is still pending. Please complete your transfer and share the receipt so we can process your order. Thank you!',
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 2, unit: 'hours' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Payment Reminder — Your Order is Waiting',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Hi {{contact_name}},</h2><p>This is a friendly reminder that your payment is still pending with <strong>{{business_name}}</strong>.</p><p><strong>Payment Details:</strong></p><ul><li>Status: Pending</li><li>Please complete your transfer at your earliest convenience</li></ul><p>Once payment is made, kindly share your receipt so we can process your order promptly.</p><p>If you have already made the payment, please disregard this message. Should you have any questions about the payment process, do not hesitate to reach out.</p><p style="margin-top: 24px;">Thank you,<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, this is a friendly reminder that your payment is still pending with {{business_name}}. Please complete your transfer and share your receipt so we can process your order. If you have already paid, please disregard this message. Thank you, The {{business_name}} Team.',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' },
      },
    ],
  },

  delivery_notification: {
    slug: 'delivery_notification',
    name: 'Delivery Notification',
    description: 'Notify the customer when their order has been dispatched for delivery with rider details.',
    trigger_type: 'tag_added',
    trigger_config: { tag: 'dispatched' },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'Great news! Your order has been dispatched and is on its way. Our delivery rider will contact you shortly. Please ensure someone is available to receive it.',
        },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Your Order Has Been Dispatched!',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Your Order Has Been Dispatched! 🚚</h2><p>Hi {{contact_name}},</p><p>Great news! Your order from <strong>{{business_name}}</strong> has been dispatched and is on its way to you.</p><p><strong>What to expect:</strong></p><ul><li>Our delivery rider will contact you shortly with updates</li><li>Please ensure someone is available at the delivery address to receive the package</li><li>Delivery is typically completed within a few hours</li></ul><p>If you have any questions about your delivery, feel free to reply to this email or reach out to us on WhatsApp.</p><p style="margin-top: 24px;">Thank you for shopping with us!<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, great news! Your order from {{business_name}} has been dispatched and is on its way. Our delivery rider will contact you shortly. Please ensure someone is available to receive it. Thank you for shopping with us! The {{business_name}} Team.',
        },
      },
    ],
  },

  appointment_reminder_24h: {
    slug: 'appointment_reminder_24h',
    name: 'Appointment Reminder (24h)',
    description: 'Send a reminder 24 hours before a scheduled appointment, consultation, or site visit.',
    trigger_type: 'time_based',
    trigger_config: { delay_hours: -24, condition: 'appointment_scheduled' },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'Hello! This is a reminder that you have an appointment with us tomorrow. Please confirm your attendance by replying YES or let us know if you need to reschedule.',
        },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Reminder: Your Appointment Tomorrow',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Appointment Reminder 📅</h2><p>Hi {{contact_name}},</p><p>This is a friendly reminder that you have an appointment with <strong>{{business_name}}</strong> tomorrow.</p><p><strong>Please remember to:</strong></p><ul><li>Arrive on time or a few minutes early</li><li>Bring any relevant documents or information</li><li>Contact us if you need to reschedule</li></ul><p>To confirm your attendance, simply reply to this email with YES. If you need to reschedule, please let us know as soon as possible.</p><p style="margin-top: 24px;">We look forward to seeing you!<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, this is a reminder that you have an appointment with {{business_name}} tomorrow. Please confirm by replying YES or let us know if you need to reschedule. We look forward to seeing you! The {{business_name}} Team.',
        },
      },
    ],
  },

  review_request: {
    slug: 'review_request',
    name: 'Review Request',
    description: 'Ask for a review or rating 24 hours after successful delivery or service completion.',
    trigger_type: 'tag_added',
    trigger_config: { tag: 'delivered' },
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 1, unit: 'days' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: 'Hi! How was your experience with us? Reply with a number from 1 (poor) to 5 (excellent) — your feedback helps us improve.',
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 48, unit: 'hours' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Your Review Means a Lot to Us',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Your Review Means a Lot to Us ⭐</h2><p>Hi {{contact_name}},</p><p>We hope you are enjoying your experience with <strong>{{business_name}}</strong>. Your opinion truly matters to us and helps other customers make informed decisions.</p><p>Would you mind taking a moment to leave us a review? Here is how:</p><ul><li>Share what you loved about your experience</li><li>Mention any specific products or services that stood out</li><li>Rate us on a scale of 1 to 5 stars</li></ul><p>As a thank you for your time, we may have a special surprise waiting for our reviewers!</p><p>Simply reply to this email with your review, or click the link we shared on WhatsApp.</p><p style="margin-top: 24px;">With gratitude,<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, we hope you are enjoying your experience with {{business_name}}. Would you mind leaving us a review? Share what you loved, mention standout products or services, and rate us 1 to 5 stars. As a thank you, we may have a special surprise for reviewers! Simply reply to this email. With gratitude, The {{business_name}} Team.',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' },
      },
    ],
  },

  /** @deprecated Use buildIndustryReactivationTemplate() for industry-specific reactivation */
  dormant_reactivation: {
    slug: 'dormant_reactivation',
    name: 'Dormant Contact Reactivation',
    description:
      'Re-engage contacts inactive for 60+ days with a proven 5-phase dual-channel win-back sequence: check-in → value reminder → limited-time offer → urgency → sunset.',
    trigger_type: 'time_based',
    trigger_config: { delay_days: 60, condition: 'no_interaction' },
    steps: [
      // ── Phase 1 (Day 0): Personalised check-in ──────────────
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi {{name}}, we noticed it's been a while since we last connected. We hope all is well! We've made some improvements we think you'll love. Would you like to hear what's new?",
        },
      },
      // Phase 1 Email: Richer welcome-back content
      {
        step_type: 'send_email' as AutomationStepType,
        step_config: {
          subject: "We miss you, {{name}}! Here's what's new",
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Hello {{name}},</h2><p>It has been a while since we last connected, and we wanted to reach out personally.</p><p>We have been busy making improvements that we think you will appreciate:</p><ul><li>Faster response times across all channels</li><li>New features based on customer feedback</li><li>Enhanced service quality and reliability</li></ul><p>We would love to reconnect and show you what has changed. Simply reply to this email or send us a WhatsApp message to get started.</p><p style="margin-top: 24px;">Warm regards,<br/>The Team</p></div>',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: reactivation-started
      },
      // ── Check if contact replied → stop if yes ─────────────
      {
        step_type: 'wait',
        step_config: { amount: 3, unit: 'days' },
      },
      {
        step_type: 'condition',
        step_config: {
          subject: 'message_content',
          operand: '', // any reply from contact
        },
      },
      // Branch YES → contact replied, stop sequence
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: reactivation-replied
        parent_index: 4,
        branch: 'yes',
      },
      // Branch NO → no reply, continue to Phase 2
      // ── Phase 2 (Day 3): Value reminder (WhatsApp only) ─────
      {
        step_type: 'send_message',
        step_config: {
          text: "Since your last visit, we've added new features and services that other customers are already benefiting from. Here's what you're missing out on — reply HELLO to get a quick update.",
        },
        parent_index: 4,
        branch: 'no',
      },
      // ── Phase 3 (Day 7): Limited-time win-back offer ────────
      {
        step_type: 'wait',
        step_config: { amount: 4, unit: 'days' },
        parent_index: 4,
        branch: 'no',
      },
      {
        step_type: 'send_message',
        step_config: {
          text: "We'd love to welcome you back! As a valued customer, here's an exclusive offer just for you — valid for the next 7 days only. Reply OFFER to claim it before it expires.",
        },
        parent_index: 4,
        branch: 'no',
      },
      // Phase 3 Email: Detailed offer with rich formatting
      {
        step_type: 'send_email' as AutomationStepType,
        step_config: {
          subject: 'Your exclusive welcome-back offer is inside, {{name}}',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Welcome Back, {{name}}!</h2><p>We have prepared something special just for you as a valued returning customer:</p><div style="background: #f8f9fa; border-left: 4px solid #e6b800; padding: 16px; margin: 16px 0; border-radius: 4px;"><h3 style="margin: 0 0 8px 0; color: #1a1a2e;">Exclusive Returning Customer Offer</h3><p style="margin: 0; font-size: 16px;">Valid for the next <strong>7 days only</strong></p></div><p>Here is why customers are coming back:</p><ul><li>Improved service quality and faster delivery</li><li>New products and features you will love</li><li>Dedicated support for returning customers</li></ul><p>Simply reply to this email or send us a WhatsApp message with OFFER to claim yours.</p><p style="margin-top: 24px;">Best regards,<br/>The Team</p></div>',
        },
        parent_index: 4,
        branch: 'no',
      },
      // ── Phase 4 (Day 10): Urgency reminder (WhatsApp only) ──
      {
        step_type: 'wait',
        step_config: { amount: 3, unit: 'days' },
        parent_index: 4,
        branch: 'no',
      },
      {
        step_type: 'send_message',
        step_config: {
          text: "Just a heads-up — your exclusive offer expires in 4 days. We don't want you to miss out. Reply OFFER to claim it now.",
        },
        parent_index: 4,
        branch: 'no',
      },
      // ── Phase 5 (Day 14): Sunset — binary choice ────────────
      {
        step_type: 'wait',
        step_config: { amount: 4, unit: 'days' },
        parent_index: 4,
        branch: 'no',
      },
      {
        step_type: 'send_message',
        step_config: {
          text: "This is our last message to you. We respect your time and don't want to send messages you don't find useful. Reply STAY to keep hearing from us, or we'll remove you from our list. Either way, we wish you all the best!",
        },
        parent_index: 4,
        branch: 'no',
      },
      // Phase 5 Email: Farewell with easy re-subscribe
      {
        step_type: 'send_email' as AutomationStepType,
        step_config: {
          subject: 'Before we say goodbye, {{name}}...',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">We are saying goodbye, {{name}}</h2><p>We have not heard from you in a while, and we respect your time. This will be our last message unless you would like to stay connected.</p><p>If you would like to continue receiving updates from us, simply:</p><ul><li>Reply to this email with <strong>STAY</strong></li><li>Send us a WhatsApp message</li></ul><p>If we do not hear from you, we will remove you from our contact list — no hard feelings at all.</p><p>It has been a pleasure serving you, and our door is always open if you would like to reconnect in the future.</p><p style="margin-top: 24px;">All the best,<br/>The Team</p></div>',
        },
        parent_index: 4,
        branch: 'no',
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: reactivation-sunset
        parent_index: 4,
        branch: 'no',
      },
    ],
  },
  new_enquiry_auto_assign: {
    slug: 'new_enquiry_auto_assign',
    name: 'Auto-Assign New Enquiries',
    description: 'Automatically assign new enquiries to team members using round-robin distribution.',
    trigger_type: 'first_inbound_message',
    trigger_config: {},
    steps: [
      {
        step_type: 'assign_conversation',
        step_config: { mode: 'round_robin' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: 'Thanks for reaching out! A team member has been assigned and will respond shortly.',
        },
      },
    ],
  },

  vip_alert: {
    slug: 'vip_alert',
    name: 'VIP Customer Alert',
    description: 'Alert the business owner or manager when a high-value VIP customer sends a message.',
    trigger_type: 'tag_added',
    trigger_config: { tag: 'vip' },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'VIP ALERT: A high-value customer has just messaged. Please prioritise this conversation.',
        },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'VIP Alert: High-Value Customer Activity',
          html_body: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">🚨 VIP Customer Alert</h2><p>Hi {{contact_name}},</p><p>This is an automated alert from <strong>{{business_name}}</strong> to notify you of high-value customer activity that requires immediate attention.</p><p><strong>Action Required:</strong></p><ul><li>A VIP customer has initiated contact</li><li>Please prioritise this conversation immediately</li><li>Review the customer's history and previous interactions</li><li>Ensure a personalised and prompt response</li></ul><p>VIP customers represent significant revenue and loyalty. A swift, thoughtful response can strengthen this valuable relationship.</p><p style="margin-top: 24px;">— {{business_name}} Automation System</p></div>`,
          text_body: 'VIP ALERT from {{business_name}}. A high-value customer has initiated contact. Please prioritise this conversation immediately. Review the customer history and ensure a personalised, prompt response. VIP customers represent significant revenue and loyalty.',
        },
      },
    ],
  },

  overdue_payment_escalation: {
    slug: 'overdue_payment_escalation',
    name: 'Overdue Payment Escalation',
    description: 'Escalate payments that are overdue by 7+ days with a firmer reminder and internal notification.',
    trigger_type: 'time_based',
    trigger_config: { delay_days: 7, condition: 'payment_overdue' },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'Hello. This is a reminder that your payment of the outstanding balance is now 7 days overdue. Please arrange payment at your earliest convenience to avoid any service disruption. If you have already paid, kindly share your payment receipt.',
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 4, unit: 'hours' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Important: Payment Overdue — Action Required',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Important: Payment Overdue ⚠️</h2><p>Hi {{contact_name}},</p><p>This is an important notice from <strong>{{business_name}}</strong> regarding your outstanding payment.</p><p><strong>Payment Status:</strong> Overdue (7+ days)</p><p>We kindly request that you arrange payment at your earliest convenience to avoid any disruption to your service. Here are your options:</p><ul><li>Bank transfer to our account (details provided previously)</li><li>Contact us for alternative payment arrangements</li><li>If you have already paid, please share your payment receipt</li></ul><p>We understand that delays can happen, and we are here to help find a solution that works for you. Please do not hesitate to reach out if you need to discuss payment terms.</p><p style="margin-top: 24px;">Kind regards,<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, this is an important notice from {{business_name}} regarding your outstanding payment. Your payment is overdue by 7+ days. Please arrange payment at your earliest convenience to avoid service disruption. Contact us for alternative payment arrangements or share your receipt if already paid. Kind regards, The {{business_name}} Team.',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' },
      },
    ],
  },

  booking_confirmation: {
    slug: 'booking_confirmation',
    name: 'Booking Confirmation',
    description: 'Send an automatic confirmation when a booking, reservation, or appointment is confirmed.',
    trigger_type: 'tag_added',
    trigger_config: { tag: 'booking-confirmed' },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: 'Your booking has been confirmed! We look forward to seeing you. If you need to make any changes, please let us know at least 24 hours in advance.',
        },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Booking Confirmed — Details Inside',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Booking Confirmed ✅</h2><p>Hi {{contact_name}},</p><p>Your booking with <strong>{{business_name}}</strong> has been confirmed! We are looking forward to seeing you.</p><p><strong>Important information:</strong></p><ul><li>Please arrive on time for your scheduled booking</li><li>If you need to make any changes, let us know at least 24 hours in advance</li><li>Cancellations within 24 hours may be subject to our cancellation policy</li></ul><p>If you have any questions or special requests, feel free to reply to this email or contact us on WhatsApp.</p><p style="margin-top: 24px;">See you soon!<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, your booking with {{business_name}} has been confirmed! Please arrive on time. If you need to make changes, let us know at least 24 hours in advance. See you soon! The {{business_name}} Team.',
        },
      },
    ],
  },

  post_checkout_feedback: {
    slug: 'post_checkout_feedback',
    name: 'Post-Checkout Feedback',
    description: 'Request feedback after a hotel checkout, event completion, or service delivery.',
    trigger_type: 'tag_added',
    trigger_config: { tag: 'checked-out' },
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 2, unit: 'hours' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: 'Thank you for choosing us! We hope you had a wonderful experience. We would love to hear your feedback. What did you enjoy most, and is there anything we could improve?',
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 24, unit: 'hours' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: `How Was Your Experience? We'd Love to Hear`,
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">How Was Your Experience? 🌟</h2><p>Hi {{contact_name}},</p><p>Thank you for choosing <strong>{{business_name}}</strong>! We hope you had a wonderful experience with us.</p><p>We would love to hear your feedback — it helps us serve you even better. Please take a moment to share your thoughts:</p><ul><li><strong>What did you enjoy most?</strong></li><li><strong>Is there anything we could improve?</strong></li><li><strong>How would you rate your overall experience?</strong> (1 = Poor, 5 = Excellent)</li></ul><p>Simply reply to this email with your feedback. Every response is read and appreciated.</p><p style="margin-top: 24px;">Thank you for your time,<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, thank you for choosing {{business_name}}! We hope you had a wonderful experience. We would love to hear your feedback. What did you enjoy most? Is there anything we could improve? How would you rate your experience from 1 to 5? Simply reply to this email. Thank you, The {{business_name}} Team.',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' },
      },
    ],
  },

  sunset_campaign: {
    slug: 'sunset_campaign',
    name: 'Sunset Campaign',
    description:
      'Gracefully remove unresponsive contacts who completed the full 5-phase reactivation sequence without responding. Gives a final 48-hour window before marking as churned.',
    trigger_type: 'tag_added',
    trigger_config: { tag: 'reactivation-sunset' },
    steps: [
      // Wait 7 days after reactivation phase 5
      {
        step_type: 'wait',
        step_config: { amount: 7, unit: 'days' },
      },
      // Send final removal notice
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi {{name}}, we have not heard from you in a while and we respect your time. We are removing you from our messaging list. If you would like to stay connected, simply reply STAY within 48 hours and we will keep you on our list. We wish you all the best!",
        },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: `We Miss You — Here's What's New`,
          html_body: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">We Miss You — Here's What's New</h2><p>Hi {{contact_name}},</p><p>It has been a while since we last connected, and we wanted to reach out one more time from <strong>{{business_name}}</strong>.</p><p>A lot has changed since your last visit:</p><ul><li>New products and services tailored to your needs</li><li>Improved customer experience and faster delivery</li><li>Exclusive offers for returning customers</li></ul><p>We respect your time and do not want to send messages you do not find valuable. If you would like to stay connected, simply reply <strong>STAY</strong> to this email within 48 hours.</p><p>If we do not hear from you, we will remove you from our list — no hard feelings at all. We wish you all the best!</p><p style="margin-top: 24px;">Warm regards,<br/>The {{business_name}} Team</p></div>`,
          text_body: 'Hi {{contact_name}}, it has been a while since we last connected. A lot has changed at {{business_name}} — new products, improved experience, and exclusive offers for returning customers. Reply STAY within 48 hours to stay connected. If we do not hear from you, we will remove you from our list. We wish you all the best! Warm regards, The {{business_name}} Team.',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: sunset_confirmed
      },
      // Wait 48 hours for reply
      {
        step_type: 'wait',
        step_config: { amount: 48, unit: 'hours' },
      },
      // Check if contact replied
      {
        step_type: 'condition',
        step_config: {
          subject: 'message_content',
          operand: '', // any reply
        },
      },
      // Branch YES: contact replied — save from sunset
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: saved_from_sunset
        parent_index: 4,
        branch: 'yes',
      },
      // Branch NO: no reply — mark as churned
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: churned
        parent_index: 4,
        branch: 'no',
      },
    ],
  },


  // ── Churn Archetype Campaign Templates ─────────────────────
  churn_product_fit: {
    slug: 'churn_product_fit',
    name: 'Churn Recovery: Product-Fit Drift',
    description: 'Product update announcement sequence for contacts who churned due to product-fit issues.',
    trigger_type: 'tag_added',
    trigger_config: { tag_id: '' }, // tag: churn_product_fit_drift
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi {{name}}! 🚀 We have been busy building features our customers asked for. Here is what is new:\n\n✅ [Feature 1]\n✅ [Feature 2]\n✅ [Feature 3]\n\nWe would love to show you how these changes address the challenges you faced. Would you be open to a quick 10-minute walkthrough?",
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 3, unit: 'days' },
      },
      {
        step_type: 'condition',
        step_config: {
          subject: 'message_content',
          operand: '',
        },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi {{name}}, just following up on the product updates we shared. We have also added [specific improvement] based on feedback from customers like you. No pressure — just wanted to make sure you knew. Reply YES if you would like a demo!",
        },
        parent_index: 2,
        branch: 'no',
      },
    ],
  },

  churn_price_objection: {
    slug: 'churn_price_objection',
    name: 'Churn Recovery: Price Objection Win-Back',
    description: 'Limited-time win-back offer sequence for price-sensitive churned contacts.',
    trigger_type: 'tag_added',
    trigger_config: { tag_id: '' }, // tag: churn_price_objection
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi {{name}}! 💰 We value the relationship we built and want to make things work. For the next 7 days, we are offering a special returning-customer rate:\n\n🎁 [X]% off your first 3 months back\n\nThis is our way of saying we appreciate you. Interested? Just reply YES and we will set it up.",
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 3, unit: 'days' },
      },
      {
        step_type: 'condition',
        step_config: {
          subject: 'message_content',
          operand: '',
        },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi {{name}}, just a reminder — your special returning-customer offer expires in 4 days. We have also introduced a new flexible plan that might be a better fit for your budget. Want to hear about it?",
        },
        parent_index: 2,
        branch: 'no',
      },
    ],
  },

  churn_competitor: {
    slug: 'churn_competitor',
    name: 'Churn Recovery: Competitor Win-Back',
    description: 'Value reminder + direct outreach sequence for contacts lost to competitors.',
    trigger_type: 'tag_added',
    trigger_config: { tag_id: '' }, // tag: churn_competitor_poaching
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi {{name}}! We noticed you have been exploring other options and we completely understand. Before you make a final decision, here is what makes us different:\n\n🔒 [Unique value prop 1]\n📊 [Unique value prop 2]\n🤝 [Unique value prop 3]\n\nWe would love 15 minutes to show you what we have been working on. No sales pitch — just an honest conversation. Interested?",
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 2, unit: 'days' },
      },
      {
        step_type: 'condition',
        step_config: {
          subject: 'message_content',
          operand: '',
        },
      },
      {
        step_type: 'assign_conversation',
        step_config: {
          mode: 'round_robin' as const,
          escalation_context: true,
        } as Record<string, unknown>,
        parent_index: 2,
        branch: 'no',
      },
    ],
  },

  // ── Human-in-the-Loop Escalation ───────────────────────────
  high_value_escalation: {
    slug: 'high_value_escalation',
    name: 'High-Value Contact Escalation',
    description: 'Auto-assign dormant high-value contacts to account owner with context briefing.',
    trigger_type: 'contact_updated',
    trigger_config: {},
    steps: [
      {
        step_type: 'condition',
        step_config: {
          subject: 'contact_field',
          operand: 'total_spent',
          value: '>500000',
        },
      },
      {
        step_type: 'assign_conversation',
        step_config: {
          assign_to: 'account_owner',
          escalation_context: true,
        } as Record<string, unknown>,
        branch: 'yes',
        parent_index: 0,
      },
    ],
  },

  // ── Data Enrichment Campaigns ──

  collect_missing_email: {
    slug: 'collect_missing_email',
    name: 'Collect Missing Email',
    description:
      'Send a WhatsApp message to contacts without email addresses, asking them to share their email for better service.',
    trigger_type: 'segment_entered',
    trigger_config: { segment: 'missing_email' },
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 1, unit: 'days' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: `Hi {{contact_name}}! 👋 We're improving how we share updates and exclusive offers with you. Could you share your email address? Just reply with your email and we'll add it to your profile. Thank you!`,
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: email-requested
      },
    ],
  },

  collect_missing_phone: {
    slug: 'collect_missing_phone',
    name: 'Collect Missing Phone',
    description:
      'Send an email to contacts without phone numbers, asking them to share their WhatsApp number.',
    trigger_type: 'segment_entered',
    trigger_config: { segment: 'missing_phone' },
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 1, unit: 'days' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Stay Connected — Share Your WhatsApp Number',
          html_body: '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Hi {{contact_name}},</h2><p>We would love to stay connected with you on WhatsApp for faster updates, exclusive offers, and personalised support.</p><p>Could you share your WhatsApp number with us? Simply reply to this email with your number and we will add it to your profile.</p><p>With WhatsApp, you will get:</p><ul><li>Instant order updates and delivery notifications</li><li>Quick responses to your questions</li><li>Exclusive deals sent directly to you</li></ul><p>Thank you for being a valued customer of {{business_name}}!</p><p style="margin-top: 24px;">Warm regards,<br/>The {{business_name}} Team</p></div>',
          text_body: 'Hi {{contact_name}}, we would love to connect with you on WhatsApp for faster updates and exclusive offers. Please reply with your WhatsApp number. Thank you!',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: phone-requested
      },
    ],
  },


  // -- Cross-channel dual-channel campaign templates ----------

  email_bounce_whatsapp_followup: {
    slug: 'email_bounce_whatsapp_followup',
    name: 'Email Bounce → WhatsApp Followup',
    description:
      'When an email bounces, automatically send the same information via WhatsApp as a fallback channel.',
    trigger_type: 'email_bounced',
    trigger_config: {},
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 5, unit: 'minutes' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi! We tried to send you an email but it couldn't be delivered. Here's the information via WhatsApp instead - we want to make sure you don't miss anything important. If you have an updated email address, please share it with us!",
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: email-bounced
      },
    ],
  },

  email_opened_whatsapp_nudge: {
    slug: 'email_opened_whatsapp_nudge',
    name: 'Email Opened → WhatsApp Nudge',
    description:
      'When a contact opens an email but does not reply within 24 hours, send a gentle WhatsApp nudge to encourage engagement.',
    trigger_type: 'email_opened',
    trigger_config: {},
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 24, unit: 'hours' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi! We noticed you checked out our recent email. Just wanted to follow up in case you had any questions or needed more details. Feel free to reply here - we're happy to help!",
        },
      },
    ],
  },

  whatsapp_failed_email_fallback: {
    slug: 'whatsapp_failed_email_fallback',
    name: 'WhatsApp Failed → Email Fallback',
    description:
      'When a WhatsApp message fails to deliver, automatically send the same content via email as a fallback.',
    trigger_type: 'whatsapp_failed',
    trigger_config: {},
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 10, unit: 'minutes' },
      },
      {
        step_type: 'send_email',
        step_config: {
          subject: 'Message from {{business_name}}',
          html_body:
            '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;"><h2 style="color: #1a1a2e;">Hi {{contact_name}},</h2><p>We tried to reach you on WhatsApp but the message could not be delivered. Here is the information we wanted to share with you:</p><p>If you have any questions, feel free to reply to this email or reach out to us directly.</p><p style="margin-top: 24px;">Best regards,<br/>The {{business_name}} Team</p></div>',
          text_body:
            'Hi {{contact_name}}, we tried to reach you on WhatsApp but the message could not be delivered. Please reply to this email if you need any assistance. - The {{business_name}} Team',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: whatsapp-failed-email-sent
      },
    ],
  },

  email_clicked_whatsapp_offer: {
    slug: 'email_clicked_whatsapp_offer',
    name: 'Email Link Clicked → WhatsApp Offer',
    description:
      'When a contact clicks a link in an email, send a personalized WhatsApp message with a relevant offer based on their demonstrated interest.',
    trigger_type: 'email_clicked',
    trigger_config: {},
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 2, unit: 'hours' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text: 'Hi! We noticed you were interested in what we shared in our recent email. We have something special for you - reply "YES" and we will send you an exclusive offer just for you!',
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' }, // tag: email-click-engaged
      },
    ],
  },
}


import {
  getIndustryReactivationConfig,
  getIndustryReactivationWave2Config,
} from '../campaigns/industry-reactivation-config'

/**
 * Build an industry-specific reactivation automation template (Wave 1).
 * Generates a 5-phase dual-channel win-back sequence with timing and messaging
 * tailored to the industry's business cycle. Phases 1, 3, and 5 include
 * optional email steps alongside WhatsApp for richer engagement.
 */
export function buildIndustryReactivationTemplate(
  industry: string,
): AutomationTemplateDefinition {
  const config = getIndustryReactivationConfig(industry)
  const steps: TemplateStepSeed[] = []

  // Phase 1 (Day 0): Personalised check-in
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.checkIn.message },
  })
  // Phase 1 Email (richer content, sent same day)
  if (config.phases.checkIn.emailSubject) {
    steps.push({
      step_type: 'send_email' as AutomationStepType,
      step_config: {
        subject: config.phases.checkIn.emailSubject,
        html_body: config.phases.checkIn.emailBody ?? '',
      },
    })
  }
  steps.push({
    step_type: 'add_tag',
    step_config: { tag_id: '' }, // tag: reactivation-started
  })

  // Check if contact replied -> stop if yes
  steps.push({
    step_type: 'wait',
    step_config: { amount: config.phases.valueReminder.delayDays, unit: 'days' },
  })
  const conditionIndex = steps.length
  steps.push({
    step_type: 'condition',
    step_config: {
      subject: 'message_content',
      operand: '', // any reply from contact
    },
  })

  // Branch YES: contact replied, tag and stop
  steps.push({
    step_type: 'add_tag',
    step_config: { tag_id: '' }, // tag: reactivation-replied
    parent_index: conditionIndex,
    branch: 'yes',
  })

  // Branch NO: Phase 2 Value reminder (WhatsApp only)
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.valueReminder.message },
    parent_index: conditionIndex,
    branch: 'no',
  })

  // Phase 3: Limited-time win-back offer
  steps.push({
    step_type: 'wait',
    step_config: {
      amount: config.phases.offer.delayDays - config.phases.valueReminder.delayDays,
      unit: 'days',
    },
    parent_index: conditionIndex,
    branch: 'no',
  })
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.offer.message },
    parent_index: conditionIndex,
    branch: 'no',
  })
  // Phase 3 Email (detailed offer with images and CTA)
  if (config.phases.offer.emailSubject) {
    steps.push({
      step_type: 'send_email' as AutomationStepType,
      step_config: {
        subject: config.phases.offer.emailSubject,
        html_body: config.phases.offer.emailBody ?? '',
      },
      parent_index: conditionIndex,
      branch: 'no',
    })
  }

  // Phase 4: Urgency reminder (WhatsApp only)
  steps.push({
    step_type: 'wait',
    step_config: {
      amount: config.phases.urgency.delayDays - config.phases.offer.delayDays,
      unit: 'days',
    },
    parent_index: conditionIndex,
    branch: 'no',
  })
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.urgency.message },
    parent_index: conditionIndex,
    branch: 'no',
  })

  // Phase 5: Sunset
  steps.push({
    step_type: 'wait',
    step_config: {
      amount: config.phases.sunset.delayDays - config.phases.urgency.delayDays,
      unit: 'days',
    },
    parent_index: conditionIndex,
    branch: 'no',
  })
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.sunset.message },
    parent_index: conditionIndex,
    branch: 'no',
  })
  // Phase 5 Email (farewell with easy re-subscribe)
  if (config.phases.sunset.emailSubject) {
    steps.push({
      step_type: 'send_email' as AutomationStepType,
      step_config: {
        subject: config.phases.sunset.emailSubject,
        html_body: config.phases.sunset.emailBody ?? '',
      },
      parent_index: conditionIndex,
      branch: 'no',
    })
  }
  steps.push({
    step_type: 'add_tag',
    step_config: { tag_id: '' }, // tag: reactivation-sunset
    parent_index: conditionIndex,
    branch: 'no',
  })

  return {
    slug: 'industry_reactivation',
    name: `${config.industry} Dormant Reactivation`,
    description: `Re-engage ${config.industry.toLowerCase()} contacts inactive for ${config.dormantThresholdDays}+ days with a proven 5-phase dual-channel win-back sequence tailored to ${config.industry.toLowerCase()} business cycles.`,
    trigger_type: 'time_based',
    trigger_config: {
      delay_days: config.dormantThresholdDays,
      condition: 'no_interaction',
    },
    steps,
  }
}

/**
 * Build an industry-specific Wave 2 reactivation template.
 * Targets deeper dormancy with more aggressive messaging and offers.
 * Includes dual-channel email steps for phases 1, 3, and 5 when available.
 */
export function buildIndustryReactivationWave2Template(
  industry: string,
): AutomationTemplateDefinition {
  const config = getIndustryReactivationWave2Config(industry)
  const steps: TemplateStepSeed[] = []

  // Phase 1 (Day 0): Direct re-engagement
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.checkIn.message },
  })
  if (config.phases.checkIn.emailSubject) {
    steps.push({
      step_type: 'send_email' as AutomationStepType,
      step_config: {
        subject: config.phases.checkIn.emailSubject,
        html_body: config.phases.checkIn.emailBody ?? '',
      },
    })
  }
  steps.push({
    step_type: 'add_tag',
    step_config: { tag_id: '' }, // tag: reactivation-wave2-started
  })

  // Check if contact replied
  steps.push({
    step_type: 'wait',
    step_config: { amount: config.phases.valueReminder.delayDays, unit: 'days' },
  })
  const conditionIndex = steps.length
  steps.push({
    step_type: 'condition',
    step_config: {
      subject: 'message_content',
      operand: '',
    },
  })

  // Branch YES: replied
  steps.push({
    step_type: 'add_tag',
    step_config: { tag_id: '' }, // tag: reactivation-wave2-replied
    parent_index: conditionIndex,
    branch: 'yes',
  })

  // Branch NO: Value reminder
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.valueReminder.message },
    parent_index: conditionIndex,
    branch: 'no',
  })

  // Stronger offer
  steps.push({
    step_type: 'wait',
    step_config: {
      amount: config.phases.offer.delayDays - config.phases.valueReminder.delayDays,
      unit: 'days',
    },
    parent_index: conditionIndex,
    branch: 'no',
  })
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.offer.message },
    parent_index: conditionIndex,
    branch: 'no',
  })
  if (config.phases.offer.emailSubject) {
    steps.push({
      step_type: 'send_email' as AutomationStepType,
      step_config: {
        subject: config.phases.offer.emailSubject,
        html_body: config.phases.offer.emailBody ?? '',
      },
      parent_index: conditionIndex,
      branch: 'no',
    })
  }

  // Final urgency
  steps.push({
    step_type: 'wait',
    step_config: {
      amount: config.phases.urgency.delayDays - config.phases.offer.delayDays,
      unit: 'days',
    },
    parent_index: conditionIndex,
    branch: 'no',
  })
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.urgency.message },
    parent_index: conditionIndex,
    branch: 'no',
  })

  // Sunset
  steps.push({
    step_type: 'wait',
    step_config: {
      amount: config.phases.sunset.delayDays - config.phases.urgency.delayDays,
      unit: 'days',
    },
    parent_index: conditionIndex,
    branch: 'no',
  })
  steps.push({
    step_type: 'send_message',
    step_config: { text: config.phases.sunset.message },
    parent_index: conditionIndex,
    branch: 'no',
  })
  if (config.phases.sunset.emailSubject) {
    steps.push({
      step_type: 'send_email' as AutomationStepType,
      step_config: {
        subject: config.phases.sunset.emailSubject,
        html_body: config.phases.sunset.emailBody ?? '',
      },
      parent_index: conditionIndex,
      branch: 'no',
    })
  }
  steps.push({
    step_type: 'add_tag',
    step_config: { tag_id: '' }, // tag: reactivation-wave2-sunset
    parent_index: conditionIndex,
    branch: 'no',
  })

  return {
    slug: 'industry_reactivation_wave2',
    name: `${config.industry} Deep Reactivation (Wave 2)`,
    description: `Second-wave dual-channel reactivation for ${config.industry.toLowerCase()} contacts dormant ${config.dormantThresholdDays}+ days. More direct messaging with stronger offers for deeply disengaged contacts.`,
    trigger_type: 'time_based',
    trigger_config: {
      delay_days: config.dormantThresholdDays,
      condition: 'no_interaction',
    },
    steps,
  }
}

/**
 * Get a static automation template by slug.
 * For industry-specific reactivation, use buildIndustryReactivationTemplate() instead.
 */
export function getTemplate(
  slug: string,
  options?: { industry?: string },
): AutomationTemplateDefinition | null {
  // Dynamic templates — generated per industry
  if (slug === 'industry_reactivation') {
    return buildIndustryReactivationTemplate(options?.industry ?? 'default')
  }
  if (slug === 'industry_reactivation_wave2') {
    return buildIndustryReactivationWave2Template(options?.industry ?? 'default')
  }
  // Static templates
  return AUTOMATION_TEMPLATES[slug as TemplateSlug] ?? null
}
