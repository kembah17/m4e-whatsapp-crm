/**
 * Email Template Presets
 *
 * 15 professional email templates extracted from hardcoded content across
 * the codebase. Each uses inline CSS for email client compatibility,
 * M4E brand colors (#1B1F3B, #C9A84C), and {{variable}} placeholders.
 */

import type { EmailTemplateCategory } from '@/types/email-templates'

export interface EmailTemplatePreset {
  name: string
  category: EmailTemplateCategory
  subject: string
  html_body: string
  text_body: string
  variables: string[]
}

// ── Shared HTML wrapper ─────────────────────────────────────
const wrap = (inner: string) => `<div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #333; line-height: 1.6;">
  <div style="background: #1B1F3B; padding: 24px 32px; border-radius: 8px 8px 0 0; text-align: center;">
    {{business_logo_html}}
    <h1 style="color: #C9A84C; margin: 0; font-size: 22px;">{{business_name}}</h1>
  </div>
  <div style="padding: 32px; background: #ffffff; border: 1px solid #e5e7eb; border-top: none;">
    ${inner}
  </div>
  <div style="padding: 16px 32px; background: #f9fafb; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px; text-align: center;">
    <p style="margin: 0; font-size: 12px; color: #9ca3af;">Sent by {{business_name}} &bull; Reply to this email to get in touch</p>
  </div>
</div>`

// ── Reactivation Templates ──────────────────────────────────

const reactivationCheckIn: EmailTemplatePreset = {
  name: 'Reactivation: Check-In',
  category: 'reactivation',
  subject: 'We\'ve missed you, {{name}}! 👋',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Hello {{name}},</h2>
    <p>It has been a while since we last connected, and we wanted to reach out personally.</p>
    <p>We have been busy making improvements that we think you will appreciate:</p>
    <ul style="padding-left: 20px;">
      <li>Faster response times across all channels</li>
      <li>New features based on customer feedback</li>
      <li>Enhanced service quality and reliability</li>
    </ul>
    <p>We would love to reconnect and show you what has changed. Simply reply to this email or send us a WhatsApp message to get started.</p>
    <p style="margin-top: 24px;">Warm regards,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Hello {{name}},\n\nIt has been a while since we last connected, and we wanted to reach out personally.\n\nWe have been busy making improvements that we think you will appreciate:\n- Faster response times across all channels\n- New features based on customer feedback\n- Enhanced service quality and reliability\n\nWe would love to reconnect and show you what has changed. Simply reply to this email or send us a WhatsApp message to get started.\n\nWarm regards,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

const reactivationOffer: EmailTemplatePreset = {
  name: 'Reactivation: Special Offer',
  category: 'reactivation',
  subject: '🎁 A special offer just for you, {{name}}',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Welcome Back, {{name}}!</h2>
    <p>We have prepared something special just for you as a valued returning customer:</p>
    <div style="background: #fef9e7; border-left: 4px solid #C9A84C; padding: 16px; margin: 20px 0; border-radius: 4px;">
      <h3 style="margin: 0 0 8px 0; color: #1B1F3B;">Exclusive Returning Customer Offer</h3>
      <p style="margin: 0; font-size: 16px;">Valid for the next <strong>7 days only</strong></p>
    </div>
    <p>Here is why customers are coming back:</p>
    <ul style="padding-left: 20px;">
      <li>Improved service quality and faster delivery</li>
      <li>New products and features you will love</li>
      <li>Dedicated support for returning customers</li>
    </ul>
    <p>Simply reply to this email or send us a WhatsApp message with <strong>OFFER</strong> to claim yours.</p>
    <p style="margin-top: 24px;">Best regards,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Welcome Back, {{name}}!\n\nWe have prepared something special just for you as a valued returning customer.\n\nExclusive Returning Customer Offer — Valid for the next 7 days only\n\nHere is why customers are coming back:\n- Improved service quality and faster delivery\n- New products and features you will love\n- Dedicated support for returning customers\n\nSimply reply to this email or send us a WhatsApp message with OFFER to claim yours.\n\nBest regards,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

const reactivationSunset: EmailTemplatePreset = {
  name: 'Reactivation: Goodbye',
  category: 'reactivation',
  subject: 'Shall we keep in touch, {{name}}?',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">A Quick Note, {{name}}</h2>
    <p>This is our last message to you. We respect your time and don\u2019t want to send messages you don\u2019t find useful.</p>
    <p>If you\u2019d like to <strong>keep receiving</strong> our updates and special offers, simply:</p>
    <ul style="padding-left: 20px;">
      <li>📧 Reply to this email with <strong>STAY</strong></li>
      <li>📱 Or WhatsApp us with <strong>STAY</strong></li>
    </ul>
    <p>If we don\u2019t hear from you, we\u2019ll remove you from our contact list \u2014 no hard feelings at all.</p>
    <p>Thank you for being our customer. You\u2019re always welcome back! 🙏</p>
    <p style="margin-top: 24px;">All the best,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'A Quick Note, {{name}}\n\nThis is our last message to you. We respect your time and don\'t want to send messages you don\'t find useful.\n\nIf you\'d like to keep receiving our updates and special offers, simply:\n- Reply to this email with STAY\n- Or WhatsApp us with STAY\n\nIf we don\'t hear from you, we\'ll remove you from our contact list — no hard feelings at all.\n\nThank you for being our customer. You\'re always welcome back!\n\nAll the best,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

// ── Welcome Templates ───────────────────────────────────────

const welcomeNewCustomer: EmailTemplatePreset = {
  name: 'Welcome: New Customer',
  category: 'welcome',
  subject: 'Welcome to {{business_name}}, {{name}}! 🎉',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Welcome, {{name}}! 🎉</h2>
    <p>Thank you for choosing <strong>{{business_name}}</strong>. We\u2019re thrilled to have you on board!</p>
    <p>Here\u2019s what you can expect from us:</p>
    <ul style="padding-left: 20px;">
      <li>🚀 Fast, reliable service tailored to your needs</li>
      <li>💬 Quick responses via email and WhatsApp</li>
      <li>🎁 Exclusive offers and updates for our customers</li>
    </ul>
    <p>If you have any questions or need assistance, don\u2019t hesitate to reach out. We\u2019re here to help!</p>
    <p style="margin-top: 24px;">Welcome aboard,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Welcome, {{name}}!\n\nThank you for choosing {{business_name}}. We\'re thrilled to have you on board!\n\nHere\'s what you can expect from us:\n- Fast, reliable service tailored to your needs\n- Quick responses via email and WhatsApp\n- Exclusive offers and updates for our customers\n\nIf you have any questions or need assistance, don\'t hesitate to reach out. We\'re here to help!\n\nWelcome aboard,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

const welcomeOnboarding: EmailTemplatePreset = {
  name: 'Welcome: Onboarding Guide',
  category: 'welcome',
  subject: 'Getting started with {{business_name}} — your quick guide',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Let\u2019s Get You Started, {{name}}</h2>
    <p>Welcome to <strong>{{business_name}}</strong>! Here\u2019s a quick guide to help you make the most of our services:</p>
    <div style="background: #f0f4ff; padding: 16px; border-radius: 8px; margin: 20px 0;">
      <h3 style="margin: 0 0 12px 0; color: #1B1F3B;">Your First Steps</h3>
      <ol style="padding-left: 20px; margin: 0;">
        <li style="margin-bottom: 8px;"><strong>Explore our offerings</strong> — Browse our products and services</li>
        <li style="margin-bottom: 8px;"><strong>Save our contact</strong> — Add us on WhatsApp for quick support</li>
        <li style="margin-bottom: 8px;"><strong>Ask questions</strong> — Our team is ready to help anytime</li>
      </ol>
    </div>
    <p>Need help? Simply reply to this email and we\u2019ll get back to you promptly.</p>
    <p style="margin-top: 24px;">Cheers,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Let\'s Get You Started, {{name}}\n\nWelcome to {{business_name}}! Here\'s a quick guide to help you make the most of our services:\n\nYour First Steps:\n1. Explore our offerings — Browse our products and services\n2. Save our contact — Add us on WhatsApp for quick support\n3. Ask questions — Our team is ready to help anytime\n\nNeed help? Simply reply to this email and we\'ll get back to you promptly.\n\nCheers,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

// ── Nurture Templates ───────────────────────────────────────

const nurtureSocialProof: EmailTemplatePreset = {
  name: 'Nurture: Social Proof',
  category: 'nurture',
  subject: 'See what other businesses are achieving with {{business_name}}',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Hi {{name}},</h2>
    <p>We wanted to share some results that businesses like yours are seeing:</p>
    <div style="background: #f0fdf4; border-left: 4px solid #22c55e; padding: 16px; margin: 20px 0; border-radius: 4px;">
      <p style="margin: 0; font-size: 16px;">\u201cSince working with {{business_name}}, our customer retention improved by 40% and revenue grew by 25% in just 3 months.\u201d</p>
      <p style="margin: 8px 0 0 0; font-size: 13px; color: #6b7280;">\u2014 A satisfied customer</p>
    </div>
    <p>These results aren\u2019t unusual. Our approach focuses on:</p>
    <ul style="padding-left: 20px;">
      <li>Building stronger customer relationships</li>
      <li>Recovering lost revenue through smart reactivation</li>
      <li>Automating follow-ups so nothing falls through the cracks</li>
    </ul>
    <p>Ready to see similar results? Reply to this email and let\u2019s chat.</p>
    <p style="margin-top: 24px;">Best,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Hi {{name}},\n\nWe wanted to share some results that businesses like yours are seeing:\n\n"Since working with {{business_name}}, our customer retention improved by 40% and revenue grew by 25% in just 3 months."\n— A satisfied customer\n\nThese results aren\'t unusual. Our approach focuses on:\n- Building stronger customer relationships\n- Recovering lost revenue through smart reactivation\n- Automating follow-ups so nothing falls through the cracks\n\nReady to see similar results? Reply to this email and let\'s chat.\n\nBest,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

const nurtureValueAdd: EmailTemplatePreset = {
  name: 'Nurture: Top Tips',
  category: 'nurture',
  subject: '3 quick tips to grow your business, {{name}}',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Hi {{name}},</h2>
    <p>Here are 3 quick tips that our most successful customers swear by:</p>
    <div style="margin: 20px 0;">
      <div style="padding: 12px 16px; background: #fef3c7; border-radius: 8px; margin-bottom: 12px;">
        <strong>1. Respond within 5 minutes</strong><br/>
        <span style="font-size: 14px; color: #6b7280;">Customers who get a fast reply are 4x more likely to buy.</span>
      </div>
      <div style="padding: 12px 16px; background: #dbeafe; border-radius: 8px; margin-bottom: 12px;">
        <strong>2. Follow up after every purchase</strong><br/>
        <span style="font-size: 14px; color: #6b7280;">A simple thank-you message increases repeat purchases by 30%.</span>
      </div>
      <div style="padding: 12px 16px; background: #dcfce7; border-radius: 8px;">
        <strong>3. Reactivate dormant customers</strong><br/>
        <span style="font-size: 14px; color: #6b7280;">It costs 5x less to win back an old customer than acquire a new one.</span>
      </div>
    </div>
    <p>Want help implementing these? We\u2019re just a reply away.</p>
    <p style="margin-top: 24px;">Cheers,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Hi {{name}},\n\nHere are 3 quick tips that our most successful customers swear by:\n\n1. Respond within 5 minutes — Customers who get a fast reply are 4x more likely to buy.\n2. Follow up after every purchase — A simple thank-you message increases repeat purchases by 30%.\n3. Reactivate dormant customers — It costs 5x less to win back an old customer than acquire a new one.\n\nWant help implementing these? We\'re just a reply away.\n\nCheers,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

// ── Promotion Templates ─────────────────────────────────────

const promotionSeasonal: EmailTemplatePreset = {
  name: 'Promotion: Seasonal Sale',
  category: 'promotion',
  subject: '🔥 Limited-time offer for you, {{name}}!',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Special Offer, {{name}}! 🔥</h2>
    <p>We\u2019re running an exclusive promotion and we didn\u2019t want you to miss out:</p>
    <div style="background: linear-gradient(135deg, #1B1F3B 0%, #2d3561 100%); color: #ffffff; padding: 24px; border-radius: 8px; margin: 20px 0; text-align: center;">
      <p style="margin: 0; font-size: 14px; color: #C9A84C; text-transform: uppercase; letter-spacing: 2px;">Limited Time Only</p>
      <p style="margin: 8px 0; font-size: 32px; font-weight: bold; color: #C9A84C;">SPECIAL DISCOUNT</p>
      <p style="margin: 0; font-size: 14px; color: #d1d5db;">Don\u2019t miss this opportunity</p>
    </div>
    <p>This offer is available for a limited time only. Here\u2019s what you get:</p>
    <ul style="padding-left: 20px;">
      <li>Exclusive pricing not available anywhere else</li>
      <li>Priority service and support</li>
      <li>Bonus perks for early action</li>
    </ul>
    <p>Reply to this email or WhatsApp us to claim your offer before it expires!</p>
    <p style="margin-top: 24px;">Don\u2019t miss out,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Special Offer, {{name}}!\n\nWe\'re running an exclusive promotion and we didn\'t want you to miss out.\n\nLIMITED TIME ONLY — SPECIAL DISCOUNT\n\nThis offer is available for a limited time only. Here\'s what you get:\n- Exclusive pricing not available anywhere else\n- Priority service and support\n- Bonus perks for early action\n\nReply to this email or WhatsApp us to claim your offer before it expires!\n\nDon\'t miss out,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

const promotionVIP: EmailTemplatePreset = {
  name: 'Promotion: VIP Exclusive',
  category: 'promotion',
  subject: '👑 VIP access: exclusive offer for {{name}}',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">You\u2019re a VIP, {{name}} 👑</h2>
    <p>As one of our most valued customers, we\u2019re giving you <strong>early access</strong> to something special.</p>
    <div style="border: 2px solid #C9A84C; padding: 20px; border-radius: 8px; margin: 20px 0;">
      <h3 style="margin: 0 0 8px 0; color: #C9A84C;">VIP Early Access</h3>
      <p style="margin: 0;">You\u2019re getting this offer <strong>before anyone else</strong>. This is our way of saying thank you for your loyalty.</p>
    </div>
    <p>Your VIP benefits include:</p>
    <ul style="padding-left: 20px;">
      <li>🥇 First access to new products and services</li>
      <li>💰 Best pricing reserved for loyal customers</li>
      <li>🎯 Priority support whenever you need it</li>
    </ul>
    <p>Simply reply to claim your VIP offer. It\u2019s reserved just for you.</p>
    <p style="margin-top: 24px;">With appreciation,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'You\'re a VIP, {{name}}!\n\nAs one of our most valued customers, we\'re giving you early access to something special.\n\nVIP Early Access — You\'re getting this offer before anyone else. This is our way of saying thank you for your loyalty.\n\nYour VIP benefits include:\n- First access to new products and services\n- Best pricing reserved for loyal customers\n- Priority support whenever you need it\n\nSimply reply to claim your VIP offer. It\'s reserved just for you.\n\nWith appreciation,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

// ── Follow-up Templates ─────────────────────────────────────

const followUpThankYou: EmailTemplatePreset = {
  name: 'Follow-up: Post-Purchase Thank You',
  category: 'follow_up',
  subject: 'Thank you for your purchase, {{name}}! 🙏',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Thank You, {{name}}! 🙏</h2>
    <p>We truly appreciate your recent purchase from <strong>{{business_name}}</strong>.</p>
    <p>Your support means the world to us, and we want to make sure you\u2019re completely satisfied.</p>
    <div style="background: #f0f4ff; padding: 16px; border-radius: 8px; margin: 20px 0;">
      <h3 style="margin: 0 0 8px 0; color: #1B1F3B;">Quick Check-In</h3>
      <p style="margin: 0;">How was your experience? We\u2019d love to hear from you:</p>
      <ul style="padding-left: 20px; margin: 8px 0 0 0;">
        <li>😊 <strong>Great</strong> — Reply with GREAT</li>
        <li>😐 <strong>Could be better</strong> — Reply with IMPROVE</li>
        <li>😟 <strong>Had an issue</strong> — Reply with HELP</li>
      </ul>
    </div>
    <p>We read every response and will get back to you personally.</p>
    <p style="margin-top: 24px;">Thank you again,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Thank You, {{name}}!\n\nWe truly appreciate your recent purchase from {{business_name}}.\n\nYour support means the world to us, and we want to make sure you\'re completely satisfied.\n\nHow was your experience? We\'d love to hear from you:\n- Great — Reply with GREAT\n- Could be better — Reply with IMPROVE\n- Had an issue — Reply with HELP\n\nWe read every response and will get back to you personally.\n\nThank you again,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

const followUpFeedback: EmailTemplatePreset = {
  name: 'Follow-up: Feedback Request',
  category: 'feedback',
  subject: 'Quick question, {{name}} — how are we doing?',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Hi {{name}},</h2>
    <p>We\u2019re always looking to improve, and your opinion matters most to us.</p>
    <p>Could you take a moment to share your experience with <strong>{{business_name}}</strong>?</p>
    <div style="background: #fef9e7; padding: 16px; border-radius: 8px; margin: 20px 0; text-align: center;">
      <p style="margin: 0 0 12px 0; font-weight: bold;">How would you rate your experience?</p>
      <p style="margin: 0; font-size: 28px;">⭐⭐⭐⭐⭐</p>
      <p style="margin: 8px 0 0 0; font-size: 13px; color: #6b7280;">Reply with a number from 1-5</p>
    </div>
    <p>Your feedback helps us serve you better. Every response is read by our team.</p>
    <p style="margin-top: 24px;">Thank you,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Hi {{name}},\n\nWe\'re always looking to improve, and your opinion matters most to us.\n\nCould you take a moment to share your experience with {{business_name}}?\n\nHow would you rate your experience? (Reply with a number from 1-5)\n⭐⭐⭐⭐⭐\n\nYour feedback helps us serve you better. Every response is read by our team.\n\nThank you,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

// ── Notification Templates ──────────────────────────────────

const notificationAppointment: EmailTemplatePreset = {
  name: 'Notification: Appointment Reminder',
  category: 'appointment',
  subject: 'Reminder: Your appointment is tomorrow, {{name}}',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Appointment Reminder 📅</h2>
    <p>Hi {{name}}, this is a friendly reminder about your upcoming appointment:</p>
    <div style="background: #f0f4ff; border: 1px solid #bfdbfe; padding: 20px; border-radius: 8px; margin: 20px 0;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 4px 0; color: #6b7280; width: 100px;">Business:</td><td style="padding: 4px 0; font-weight: bold;">{{business_name}}</td></tr>
        <tr><td style="padding: 4px 0; color: #6b7280;">Date:</td><td style="padding: 4px 0; font-weight: bold;">{{appointment_date}}</td></tr>
        <tr><td style="padding: 4px 0; color: #6b7280;">Time:</td><td style="padding: 4px 0; font-weight: bold;">{{appointment_time}}</td></tr>
      </table>
    </div>
    <p>Need to reschedule? Simply reply to this email or WhatsApp us and we\u2019ll sort it out.</p>
    <p style="margin-top: 24px;">See you soon,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Appointment Reminder\n\nHi {{name}}, this is a friendly reminder about your upcoming appointment:\n\nBusiness: {{business_name}}\nDate: {{appointment_date}}\nTime: {{appointment_time}}\n\nNeed to reschedule? Simply reply to this email or WhatsApp us and we\'ll sort it out.\n\nSee you soon,\nThe {{business_name}} Team',
  variables: ['name', 'business_name', 'appointment_date', 'appointment_time'],
}

const notificationPayment: EmailTemplatePreset = {
  name: 'Notification: Payment Received',
  category: 'payment',
  subject: 'Payment confirmed ✅ Thank you, {{name}}!',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Payment Confirmed ✅</h2>
    <p>Hi {{name}}, we\u2019ve received your payment. Thank you!</p>
    <div style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 20px; border-radius: 8px; margin: 20px 0;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 4px 0; color: #6b7280; width: 100px;">Amount:</td><td style="padding: 4px 0; font-weight: bold; font-size: 18px;">{{amount}}</td></tr>
        <tr><td style="padding: 4px 0; color: #6b7280;">Date:</td><td style="padding: 4px 0;">{{payment_date}}</td></tr>
        <tr><td style="padding: 4px 0; color: #6b7280;">Reference:</td><td style="padding: 4px 0; font-family: monospace;">{{reference}}</td></tr>
      </table>
    </div>
    <p>If you have any questions about this payment, please don\u2019t hesitate to reach out.</p>
    <p style="margin-top: 24px;">Thank you for your business,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Payment Confirmed\n\nHi {{name}}, we\'ve received your payment. Thank you!\n\nAmount: {{amount}}\nDate: {{payment_date}}\nReference: {{reference}}\n\nIf you have any questions about this payment, please don\'t hesitate to reach out.\n\nThank you for your business,\nThe {{business_name}} Team',
  variables: ['name', 'business_name', 'amount', 'payment_date', 'reference'],
}

// ── General Templates ───────────────────────────────────────

const generalAnnouncement: EmailTemplatePreset = {
  name: 'General: Business Update',
  category: 'general',
  subject: 'Important update from {{business_name}}',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Hi {{name}},</h2>
    <p>We have an important update to share with you:</p>
    <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e5e7eb;">
      <p style="margin: 0; font-size: 16px;">{{announcement_text}}</p>
    </div>
    <p>We\u2019re committed to keeping you informed and providing the best possible service.</p>
    <p>If you have any questions, simply reply to this email.</p>
    <p style="margin-top: 24px;">Best regards,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Hi {{name}},\n\nWe have an important update to share with you:\n\n{{announcement_text}}\n\nWe\'re committed to keeping you informed and providing the best possible service.\n\nIf you have any questions, simply reply to this email.\n\nBest regards,\nThe {{business_name}} Team',
  variables: ['name', 'business_name', 'announcement_text'],
}

const generalNewsletter: EmailTemplatePreset = {
  name: 'General: Monthly Newsletter',
  category: 'general',
  subject: '📬 Your monthly update from {{business_name}}',
  html_body: wrap(`<h2 style="color: #1B1F3B; margin-top: 0;">Monthly Update 📬</h2>
    <p>Hi {{name}}, here\u2019s what\u2019s been happening at <strong>{{business_name}}</strong>:</p>
    <div style="margin: 20px 0;">
      <div style="border-bottom: 1px solid #e5e7eb; padding: 16px 0;">
        <h3 style="margin: 0 0 4px 0; color: #1B1F3B;">🆕 What\u2019s New</h3>
        <p style="margin: 0; color: #6b7280;">Share your latest products, services, or improvements here.</p>
      </div>
      <div style="border-bottom: 1px solid #e5e7eb; padding: 16px 0;">
        <h3 style="margin: 0 0 4px 0; color: #1B1F3B;">💡 Tip of the Month</h3>
        <p style="margin: 0; color: #6b7280;">Share a helpful tip or insight relevant to your customers.</p>
      </div>
      <div style="padding: 16px 0;">
        <h3 style="margin: 0 0 4px 0; color: #1B1F3B;">🎉 Coming Soon</h3>
        <p style="margin: 0; color: #6b7280;">Tease upcoming offers, events, or features.</p>
      </div>
    </div>
    <p>Thank you for being part of the {{business_name}} community!</p>
    <p style="margin-top: 24px;">Until next time,<br/><strong>The {{business_name}} Team</strong></p>`),
  text_body: 'Monthly Update\n\nHi {{name}}, here\'s what\'s been happening at {{business_name}}:\n\nWhat\'s New:\nShare your latest products, services, or improvements here.\n\nTip of the Month:\nShare a helpful tip or insight relevant to your customers.\n\nComing Soon:\nTease upcoming offers, events, or features.\n\nThank you for being part of the {{business_name}} community!\n\nUntil next time,\nThe {{business_name}} Team',
  variables: ['name', 'business_name'],
}

// ── Export ───────────────────────────────────────────────────

export const EMAIL_TEMPLATE_PRESETS: EmailTemplatePreset[] = [
  // Reactivation (3)
  reactivationCheckIn,
  reactivationOffer,
  reactivationSunset,
  // Welcome (2)
  welcomeNewCustomer,
  welcomeOnboarding,
  // Nurture (2)
  nurtureSocialProof,
  nurtureValueAdd,
  // Promotion (2)
  promotionSeasonal,
  promotionVIP,
  // Follow-up (2)
  followUpThankYou,
  followUpFeedback,
  // Notification (2)
  notificationAppointment,
  notificationPayment,
  // General (2)
  generalAnnouncement,
  generalNewsletter,
]
