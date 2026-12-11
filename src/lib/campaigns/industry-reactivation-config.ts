/**
 * Industry-Flexible Reactivation Campaign Configuration
 *
 * Each industry gets unique dormant thresholds, wave timing, messaging,
 * and seasonal triggers based on real business cycles.
 *
 * Messaging is written in Nigerian business English — warm, professional,
 * and contextually appropriate for each industry.
 *
 * Dual-channel: WhatsApp (message) + Email (emailSubject/emailBody) for
 * Phases 1 (check-in), 3 (offer), and 5 (sunset). Email content is richer
 * with HTML formatting, bullet points, and visual structure.
 */

// ── Types ────────────────────────────────────────────────────

export interface ReactivationPhase {
  delayDays: number
  message: string
  /** Email subject line — only for phases with email (1, 3, 5). */
  emailSubject?: string
  /** Email HTML body — richer than WhatsApp with formatting. */
  emailBody?: string
}

export interface IndustryReactivationConfig {
  industry: string
  dormantThresholdDays: number
  wave2ThresholdDays: number
  phases: {
    checkIn: ReactivationPhase
    valueReminder: ReactivationPhase
    offer: ReactivationPhase
    urgency: ReactivationPhase
    sunset: ReactivationPhase
  }
  seasonalTriggers?: string[]
}

// ── Industry Configurations ─────────────────────────────────

const INDUSTRY_CONFIGS: Record<string, IndustryReactivationConfig> = {
  restaurant: {
    industry: 'Restaurant',
    dormantThresholdDays: 30,
    wave2ThresholdDays: 60,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, it's been a while since your last order! Our chef has added some exciting new dishes to the menu — jollof rice perfection and some fresh small chops that our regulars can't stop talking about. Would you like to see what's new?",
        emailSubject: 'We\'ve missed you, {{name}}! New dishes await 🍽️',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2d5016;">Welcome Back, {{name}}! 🍽️</h2>
  <p>It's been a while since your last order and we've been busy in the kitchen!</p>
  <p>Our chef has added some exciting new dishes to the menu that our regulars can't stop talking about:</p>
  <ul>
    <li>🍚 <strong>Jollof Rice Perfection</strong> — our signature recipe, elevated</li>
    <li>🥘 <strong>Fresh Small Chops</strong> — perfect for any occasion</li>
    <li>🍖 <strong>New Grill Specials</strong> — smoky, tender, and irresistible</li>
  </ul>
  <p>We'd love to welcome you back to the table. Reply to this email or send us a WhatsApp message to see our full updated menu.</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 3,
        message:
          "{{name}}, just so you know — we now offer faster delivery to your area and our weekend specials have been a huge hit. Your favourite dishes are still here waiting for you. Reply MENU to get our latest offerings.",
      },
      offer: {
        delayDays: 5,
        message:
          "We miss having you, {{name}}! Here's something special — enjoy 15% off your next order when you place it within the next 5 days. Just reply ORDER to get started. No wahala, we'll sort you out!",
        emailSubject: '🎁 15% Off Your Next Order — Just for You, {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #c0392b;">A Special Treat Just for You, {{name}} 🎁</h2>
  <p>We truly miss having you as our customer, and we'd love to welcome you back!</p>
  <div style="background: #fef9e7; border-left: 4px solid #f39c12; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #f39c12;">Your Exclusive Offer</h3>
    <p style="font-size: 18px; margin: 0;"><strong>15% OFF</strong> your next order — valid for 5 days only!</p>
  </div>
  <p>Here's how to claim:</p>
  <ol>
    <li>Reply to this email or WhatsApp us with <strong>ORDER</strong></li>
    <li>Choose from our full menu including new dishes</li>
    <li>Enjoy your meal with the discount applied automatically</li>
  </ol>
  <p>No wahala — we'll sort you out! 😊</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 8,
        message:
          "Quick reminder, {{name}} — your 15% discount expires in 2 days. Our delivery riders are ready and your food will be fresh and hot. Don't miss out — reply ORDER now!",
      },
      sunset: {
        delayDays: 12,
        message:
          "Hi {{name}}, this is our last message. We don't want to disturb you if you're no longer interested. Reply STAY if you'd like to keep receiving our updates and special offers, otherwise we'll stop messaging. Thank you for being our customer!",
        emailSubject: 'Shall we keep in touch, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>A Quick Note, {{name}}</h2>
  <p>This is our last message to you. We respect your time and don't want to send messages you don't find useful.</p>
  <p>If you'd like to <strong>keep receiving</strong> our updates, special offers, and new menu announcements, simply:</p>
  <ul>
    <li>📧 Reply to this email with <strong>STAY</strong></li>
    <li>📱 Or WhatsApp us with <strong>STAY</strong></li>
  </ul>
  <p>If we don't hear from you, we'll remove you from our list — no hard feelings at all.</p>
  <p>Thank you for being our customer. You're always welcome back! 🙏</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['december', 'easter', 'ramadan', 'val_feb'],
  },

  retail: {
    industry: 'Retail',
    dormantThresholdDays: 45,
    wave2ThresholdDays: 90,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, we've missed you! We've just restocked with fresh arrivals we think you'll love. New collections are flying off the shelves and we wanted you to get first look. Want a quick peek at what's new in store?",
        emailSubject: 'Fresh arrivals just for you, {{name}} 🛍️',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #8e44ad;">We've Missed You, {{name}}! 🛍️</h2>
  <p>It's been a while and we've been busy restocking with amazing new arrivals!</p>
  <p>Here's what's new in store:</p>
  <ul>
    <li>✨ <strong>New Collections</strong> — fresh styles flying off the shelves</li>
    <li>🏷️ <strong>Expanded Product Range</strong> — more brands, more choices</li>
    <li>🚚 <strong>Improved Delivery</strong> — faster shipping to your area</li>
  </ul>
  <p>We wanted you to get first look before everyone else. Reply to this email or WhatsApp us to browse our latest catalogue.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 4,
        message:
          "{{name}}, since your last visit we've added new brands and expanded our product range. Other customers in your area are already enjoying the new stock. Reply NEW to see our latest arrivals and bestsellers.",
      },
      offer: {
        delayDays: 8,
        message:
          "Welcome back offer just for you, {{name}}! Get 10% off your next purchase — whether you shop in-store or order via WhatsApp. This offer is valid for 7 days only. Reply SHOP to browse or visit us today!",
        emailSubject: '🎉 10% Off Your Next Purchase — Welcome Back, {{name}}!',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #e74c3c;">Welcome Back, {{name}}! 🎉</h2>
  <p>We'd love to see you again, and here's a little something to sweeten the deal:</p>
  <div style="background: #fdebd0; border-left: 4px solid #e67e22; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #e67e22;">Your Exclusive Welcome Back Offer</h3>
    <p style="font-size: 18px; margin: 0;"><strong>10% OFF</strong> your next purchase — in-store or via WhatsApp!</p>
    <p style="margin: 5px 0 0 0; color: #666;">Valid for 7 days only</p>
  </div>
  <p><strong>How to redeem:</strong></p>
  <ol>
    <li>Reply to this email or WhatsApp us with <strong>SHOP</strong></li>
    <li>Browse our latest arrivals and bestsellers</li>
    <li>Your discount will be applied at checkout</li>
  </ol>
  <p>Don't miss out — some of our popular items are selling fast!</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 12,
        message:
          "{{name}}, your exclusive 10% discount expires in 3 days and some of our popular items are running low. Don't miss out — reply SHOP to place your order before stock finishes!",
      },
      sunset: {
        delayDays: 16,
        message:
          "Hi {{name}}, we respect your time and don't want to send messages you don't find useful. This is our last update — reply STAY to keep getting our offers and new arrival alerts, or we'll remove you from our list. We appreciate your past patronage!",
        emailSubject: 'Shall we keep you updated, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>One Last Thing, {{name}}</h2>
  <p>We respect your time and don't want to clutter your inbox with messages you don't find useful.</p>
  <p>This is our last update. If you'd like to <strong>keep receiving</strong>:</p>
  <ul>
    <li>🏷️ Exclusive offers and discounts</li>
    <li>✨ New arrival alerts</li>
    <li>🎁 Seasonal promotions</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> (via email or WhatsApp) and we'll keep you on our VIP list.</p>
  <p>If we don't hear from you, we'll remove you — no hard feelings. We appreciate your past patronage! 🙏</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['december', 'black_friday', 'back_to_school', 'easter'],
  },

  hotel: {
    industry: 'Hotel',
    dormantThresholdDays: 60,
    wave2ThresholdDays: 120,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, it's been a while since your last stay with us. We hope you're doing well! We've made some lovely upgrades to our rooms and facilities. Planning any trips soon? We'd love to welcome you back.",
        emailSubject: 'We\'ve upgraded — come see what\'s new, {{name}} 🏨',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #1a5276;">Welcome Back, {{name}}! 🏨</h2>
  <p>It's been a while since your last stay and we hope you're doing well!</p>
  <p>We've been busy making improvements you'll love:</p>
  <ul>
    <li>🛏️ <strong>Room Upgrades</strong> — new furnishings and premium bedding</li>
    <li>🍳 <strong>Enhanced Dining</strong> — expanded breakfast and dinner menus</li>
    <li>🏊 <strong>Facility Improvements</strong> — upgraded pool, gym, and lounge areas</li>
    <li>📶 <strong>Better Connectivity</strong> — high-speed WiFi throughout</li>
  </ul>
  <p>Whether you're planning a weekend getaway, business trip, or event, we'd love to welcome you back.</p>
  <p>Reply to this email or WhatsApp us to check availability and rates.</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 5,
        message:
          "{{name}}, our guests have been raving about our newly renovated spaces and improved services. Whether it's a weekend getaway, business trip, or event hosting — we've got something special waiting for you. Reply ROOMS to see our latest packages.",
      },
      offer: {
        delayDays: 10,
        message:
          "Exclusive for you, {{name}} — enjoy a complimentary room upgrade on your next booking with us. This special offer is valid for the next 14 days. Reply BOOK to reserve your dates or ask about our current rates!",
        emailSubject: '🎁 Complimentary Room Upgrade — Exclusive for You, {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #c0392b;">An Exclusive Offer for You, {{name}} 🎁</h2>
  <p>As a valued guest, we'd like to offer you something special on your next stay:</p>
  <div style="background: #eaf2f8; border-left: 4px solid #2980b9; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #2980b9;">Complimentary Room Upgrade</h3>
    <p style="font-size: 18px; margin: 0;">Book any room and get <strong>upgraded to the next category FREE</strong></p>
    <p style="margin: 5px 0 0 0; color: #666;">Valid for 14 days — subject to availability</p>
  </div>
  <p><strong>Perfect for:</strong></p>
  <ul>
    <li>🌴 Weekend getaways</li>
    <li>💼 Business trips</li>
    <li>🎉 Special celebrations</li>
    <li>👥 Event hosting</li>
  </ul>
  <p>Reply to this email or WhatsApp us with <strong>BOOK</strong> to reserve your dates!</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 18,
        message:
          "{{name}}, just a gentle reminder — your complimentary upgrade offer expires in 5 days. Our rooms fill up fast, especially on weekends. Secure your preferred dates now — reply BOOK to get started!",
      },
      sunset: {
        delayDays: 24,
        message:
          "Hi {{name}}, this will be our last message. We value the relationship we built during your previous stays. Reply STAY if you'd like to continue receiving our special rates and event invitations. Either way, you're always welcome here!",
        emailSubject: 'Staying in touch, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>A Final Note, {{name}}</h2>
  <p>This will be our last message. We truly value the relationship we built during your previous stays with us.</p>
  <p>If you'd like to <strong>continue receiving</strong>:</p>
  <ul>
    <li>💰 Special rates and exclusive packages</li>
    <li>🎉 Event invitations</li>
    <li>🆕 Facility updates and new offerings</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you on our guest list.</p>
  <p>Either way, you're always welcome here. We hope to see you again soon! 🙏</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['december', 'easter', 'summer_aug', 'val_feb'],
  },

  healthcare: {
    industry: 'Healthcare',
    dormantThresholdDays: 90,
    wave2ThresholdDays: 180,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, it's been a while since your last visit. Just checking in — is everything okay? Your health matters to us and we're here if you need to schedule a follow-up or routine check-up. How are you feeling?",
        emailSubject: 'Checking in on you, {{name}} — your health matters 💚',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #27ae60;">How Are You Doing, {{name}}? 💚</h2>
  <p>It's been a while since your last visit and we just wanted to check in.</p>
  <p>Your health is our priority, and regular check-ups help catch issues early. Here's what we've improved since your last visit:</p>
  <ul>
    <li>🏥 <strong>New Services</strong> — expanded diagnostic and specialist consultations</li>
    <li>⏰ <strong>Extended Hours</strong> — more convenient appointment times</li>
    <li>📱 <strong>Digital Records</strong> — easy access to your health history</li>
    <li>🩺 <strong>Preventive Care</strong> — comprehensive wellness packages</li>
  </ul>
  <p>If you need to schedule a follow-up or routine check-up, we're here for you. Reply to this email or WhatsApp us to book an appointment.</p>
  <p style="margin-top: 20px;">Wishing you good health,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 7,
        message:
          "{{name}}, we wanted to let you know we've added new services and extended our consultation hours to serve you better. Regular health check-ups help catch issues early. Reply BOOK to schedule a convenient appointment.",
      },
      offer: {
        delayDays: 14,
        message:
          "{{name}}, as a valued patient, we'd like to offer you a complimentary basic health screening on your next visit. This includes blood pressure, BMI, and blood sugar checks. Valid for the next 30 days — reply BOOK to schedule.",
        emailSubject: '🩺 Free Health Screening — Our Gift to You, {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #27ae60;">A Health Gift for You, {{name}} 🩺</h2>
  <p>As a valued patient, we'd like to offer you something special:</p>
  <div style="background: #eafaf1; border-left: 4px solid #27ae60; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #27ae60;">Complimentary Basic Health Screening</h3>
    <p style="margin: 0;">Includes:</p>
    <ul style="margin: 10px 0 0 0;">
      <li>Blood pressure check</li>
      <li>BMI measurement</li>
      <li>Blood sugar screening</li>
      <li>Brief wellness consultation</li>
    </ul>
    <p style="margin: 10px 0 0 0; color: #666;">Valid for 30 days</p>
  </div>
  <p>Prevention is always better (and cheaper) than cure. Book your screening today.</p>
  <p>Reply to this email or WhatsApp us with <strong>BOOK</strong> to schedule at your convenience.</p>
  <p style="margin-top: 20px;">Wishing you good health,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 25,
        message:
          "Friendly reminder, {{name}} — your complimentary health screening offer is still available for the next 2 weeks. Prevention is always better than cure. Reply BOOK to pick a date that works for you.",
      },
      sunset: {
        delayDays: 35,
        message:
          "Hi {{name}}, we understand life gets busy. This is our last reminder — reply STAY if you'd like to keep receiving health tips and appointment reminders from us. Your health records remain safely with us whenever you need them. Take care!",
        emailSubject: 'Your health records are safe with us, {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>A Final Note, {{name}}</h2>
  <p>We understand life gets busy. This is our last health reminder to you.</p>
  <p>If you'd like to <strong>keep receiving</strong>:</p>
  <ul>
    <li>💚 Health tips and wellness advice</li>
    <li>📅 Appointment reminders</li>
    <li>🩺 Special screening offers</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you on our care list.</p>
  <p><strong>Important:</strong> Your health records remain safely with us whenever you need them, regardless of your choice.</p>
  <p>Take care of yourself, {{name}}! 🙏</p>
  <p style="margin-top: 20px;">Wishing you good health,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['january_new_year', 'world_health_day_apr'],
  },

  real_estate: {
    industry: 'Real Estate',
    dormantThresholdDays: 90,
    wave2ThresholdDays: 180,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, hope you're doing well! It's been a while since we last spoke about your property search. The market has been moving and we've got some interesting new listings that match what you were looking for. Still in the market?",
        emailSubject: 'Property market update for you, {{name}} 🏠',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2c3e50;">Property Market Update, {{name}} 🏠</h2>
  <p>Hope you're doing well! It's been a while since we last spoke about your property search.</p>
  <p>The market has been moving and we've got some exciting updates:</p>
  <ul>
    <li>📈 <strong>Market Trends</strong> — prices in your preferred areas have shifted</li>
    <li>🏘️ <strong>New Listings</strong> — properties matching your criteria just came available</li>
    <li>💰 <strong>Investment Opportunities</strong> — high-yield options in emerging areas</li>
    <li>🤝 <strong>Recent Closings</strong> — we've helped several clients secure great deals</li>
  </ul>
  <p>Are you still in the market? Reply to this email or WhatsApp us for a personalised market update.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 7,
        message:
          "{{name}}, property prices in your preferred areas have shifted since we last connected. We've helped several clients close great deals recently and have insider knowledge on upcoming developments. Reply INFO to get a quick market update for your area.",
      },
      offer: {
        delayDays: 14,
        message:
          "{{name}}, we have an exclusive early-access list for new property launches before they hit the general market. As a valued contact, we'd like to add you to this priority list at no cost. Reply YES to get first access to premium listings.",
        emailSubject: '🔑 Priority Access to Premium Listings — Exclusive for {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2c3e50;">Exclusive Priority Access, {{name}} 🔑</h2>
  <p>We have something special for valued contacts like you:</p>
  <div style="background: #fef5e7; border-left: 4px solid #f39c12; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #f39c12;">Early-Access Property List</h3>
    <p style="margin: 0;">Get <strong>first access</strong> to new property launches before they hit the general market — at no cost to you.</p>
  </div>
  <p><strong>What you'll get:</strong></p>
  <ul>
    <li>🏗️ Pre-launch notifications for new developments</li>
    <li>📊 Insider market intelligence for your preferred areas</li>
    <li>💰 First-mover pricing advantages</li>
    <li>🤝 Priority viewing appointments</li>
  </ul>
  <p>Reply with <strong>YES</strong> to be added to our priority list.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 25,
        message:
          "Quick update, {{name}} — two properties matching your criteria just came on the market and they won't last long in this climate. If you're still interested, reply VIEW to get the details before they're gone.",
      },
      sunset: {
        delayDays: 35,
        message:
          "Hi {{name}}, we respect your time. This is our last property update — reply STAY if you'd like to keep receiving market insights and new listings from us. If your plans have changed, no worries at all. We wish you the very best!",
        emailSubject: 'Shall we keep sending property updates, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>One Last Update, {{name}}</h2>
  <p>We respect your time. This is our last property update to you.</p>
  <p>If you'd like to <strong>keep receiving</strong>:</p>
  <ul>
    <li>🏠 New property listings matching your criteria</li>
    <li>📊 Market insights and price trends</li>
    <li>🔑 Early access to premium launches</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you on our priority list.</p>
  <p>If your plans have changed, no worries at all. We wish you the very best! 🙏</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['january_new_year', 'q4_budget'],
  },

  professional_services: {
    industry: 'Professional Services',
    dormantThresholdDays: 60,
    wave2ThresholdDays: 120,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, it's been a while since our last engagement. We hope your business is thriving! We've expanded our service offerings and have some insights that could be valuable for your operations. Would you like to catch up?",
        emailSubject: 'New capabilities and insights for {{name}} 💼',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2c3e50;">Good to Reconnect, {{name}} 💼</h2>
  <p>It's been a while since our last engagement and we hope your business is thriving!</p>
  <p>We've been busy expanding our capabilities:</p>
  <ul>
    <li>📊 <strong>New Service Offerings</strong> — expanded expertise to serve you better</li>
    <li>📈 <strong>Industry Insights</strong> — fresh data and strategies for your sector</li>
    <li>🤝 <strong>Client Success Stories</strong> — proven results from businesses like yours</li>
    <li>⚡ <strong>Faster Turnaround</strong> — improved processes for quicker delivery</li>
  </ul>
  <p>We'd love to catch up and share some insights that could be valuable for your operations.</p>
  <p>Reply to this email or WhatsApp us to schedule a quick chat.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 5,
        message:
          "{{name}}, we recently helped a client in a similar industry achieve remarkable results — 40% improvement in their operations. We've documented some strategies that could apply to your business too. Reply INSIGHTS to receive our latest case study.",
      },
      offer: {
        delayDays: 10,
        message:
          "{{name}}, as a valued client, we'd like to offer you a complimentary 30-minute strategy session to review your current challenges and identify quick wins. No obligations — just practical advice. Reply BOOK to schedule at your convenience.",
        emailSubject: '🎯 Free 30-Min Strategy Session — For {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2980b9;">Complimentary Strategy Session, {{name}} 🎯</h2>
  <p>As a valued client, we'd like to offer you something practical:</p>
  <div style="background: #eaf2f8; border-left: 4px solid #2980b9; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #2980b9;">Free 30-Minute Strategy Session</h3>
    <p style="margin: 0;">A focused review of your current challenges with actionable recommendations.</p>
  </div>
  <p><strong>What we'll cover:</strong></p>
  <ol>
    <li>Review your current operational challenges</li>
    <li>Identify quick wins you can implement immediately</li>
    <li>Share relevant case studies from your industry</li>
    <li>Outline a roadmap for measurable improvement</li>
  </ol>
  <p>No obligations — just practical advice from our team.</p>
  <p>Reply with <strong>BOOK</strong> to schedule at your convenience.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 16,
        message:
          "{{name}}, our complimentary strategy sessions are filling up fast this month. We have a few slots remaining and wanted to make sure you got one. Reply BOOK to secure your spot before they're taken.",
      },
      sunset: {
        delayDays: 22,
        message:
          "Hi {{name}}, this is our last outreach. We value the professional relationship we built and don't want to clutter your messages. Reply STAY to keep receiving our industry insights and service updates. Wishing you continued success!",
        emailSubject: 'Staying connected, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>A Professional Note, {{name}}</h2>
  <p>This is our last outreach. We value the professional relationship we've built and don't want to clutter your inbox.</p>
  <p>If you'd like to <strong>keep receiving</strong>:</p>
  <ul>
    <li>📊 Industry insights and market analysis</li>
    <li>📋 Service updates and new capabilities</li>
    <li>🎯 Exclusive strategy resources</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you on our insights list.</p>
  <p>Wishing you continued success! 🙏</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['january_new_year', 'q2_planning', 'q4_budget'],
  },

  agriculture: {
    industry: 'Agriculture',
    dormantThresholdDays: 90,
    wave2ThresholdDays: 180,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, hope the farm is doing well! It's been a while since we connected. The new planting season is approaching and we've sourced some excellent inputs and equipment that could boost your yield. How is your preparation going?",
        emailSubject: 'Season prep update for you, {{name}} 🌾',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #27ae60;">Season Update, {{name}} 🌾</h2>
  <p>Hope the farm is doing well! It's been a while since we connected.</p>
  <p>The new planting season is approaching and we've been preparing to support you:</p>
  <ul>
    <li>🌱 <strong>Premium Inputs</strong> — sourced excellent seeds and fertilizers</li>
    <li>🚜 <strong>Equipment</strong> — new tools and machinery available</li>
    <li>📊 <strong>Yield Data</strong> — insights from last season's top performers</li>
    <li>💰 <strong>Competitive Pricing</strong> — bulk discounts for early orders</li>
  </ul>
  <p>How is your preparation going? Reply to this email or WhatsApp us to discuss your needs for the coming season.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 7,
        message:
          "{{name}}, other farmers we work with have seen up to 30% better yields using our latest recommendations. We've also secured competitive prices on fertilizers and seeds for the coming season. Reply PRICES to get our current rate card.",
      },
      offer: {
        delayDays: 14,
        message:
          "Special offer for you, {{name}} — order your farming inputs before the season rush and get free delivery to your farm plus a 10% early-bird discount. This offer runs for the next 21 days. Reply ORDER to get started!",
        emailSubject: '🌱 10% Early-Bird Discount + Free Delivery — For {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #27ae60;">Early-Bird Season Offer, {{name}} 🌱</h2>
  <p>Get ahead of the season rush with this special offer:</p>
  <div style="background: #eafaf1; border-left: 4px solid #27ae60; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #27ae60;">Early-Bird Package</h3>
    <p style="font-size: 18px; margin: 0;"><strong>10% OFF</strong> all farming inputs + <strong>FREE delivery</strong> to your farm</p>
    <p style="margin: 5px 0 0 0; color: #666;">Valid for 21 days</p>
  </div>
  <p><strong>Available inputs:</strong></p>
  <ul>
    <li>🌾 Premium seeds — certified and high-yield varieties</li>
    <li>🧪 Fertilizers — NPK, urea, and organic options</li>
    <li>🛡️ Crop protection — herbicides and pesticides</li>
    <li>🚜 Equipment and tools</li>
  </ul>
  <p>Don't let the season catch you unprepared. Reply with <strong>ORDER</strong> to get started!</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 28,
        message:
          "{{name}}, the planting season is fast approaching and our early-bird prices end in 7 days. Stock on some popular items is already running low. Don't let the season catch you unprepared — reply ORDER to secure your supplies.",
      },
      sunset: {
        delayDays: 35,
        message:
          "Hi {{name}}, this is our last seasonal update. Reply STAY if you'd like to keep receiving planting calendars, market prices, and special offers from us. We're always here to support your farming success. God bless your harvest!",
        emailSubject: 'Shall we keep sending farm updates, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>One Last Update, {{name}}</h2>
  <p>This is our last seasonal update to you.</p>
  <p>If you'd like to <strong>keep receiving</strong>:</p>
  <ul>
    <li>📅 Planting calendars and season guides</li>
    <li>💰 Market prices and input rate cards</li>
    <li>🎁 Special offers and early-bird discounts</li>
    <li>📊 Yield improvement tips</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you on our farmer network.</p>
  <p>We're always here to support your farming success. God bless your harvest! 🙏🌾</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['march_planting', 'august_harvest', 'november_dry_season'],
  },

  manufacturing: {
    industry: 'Manufacturing',
    dormantThresholdDays: 60,
    wave2ThresholdDays: 120,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, it's been a while since your last order. We hope production is going smoothly on your end! We've expanded our product line and improved our turnaround times. Do you have any upcoming production needs we can help with?",
        emailSubject: 'Production capacity update for {{name}} 🏭',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2c3e50;">Production Update, {{name}} 🏭</h2>
  <p>It's been a while since your last order and we hope production is going smoothly on your end!</p>
  <p>We've made significant improvements:</p>
  <ul>
    <li>📦 <strong>Expanded Product Line</strong> — new items added to our catalogue</li>
    <li>⚡ <strong>Faster Turnaround</strong> — improved production capacity</li>
    <li>✅ <strong>Quality Upgrades</strong> — enhanced QC processes</li>
    <li>🚚 <strong>Better Logistics</strong> — more reliable delivery schedules</li>
  </ul>
  <p>Do you have any upcoming production needs we can help with? Reply to this email or WhatsApp us to discuss.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 5,
        message:
          "{{name}}, we've invested in new production capacity and can now handle larger orders with faster delivery. Several of our clients have consolidated their suppliers with us for better pricing and consistency. Reply CATALOGUE to see our updated product range.",
      },
      offer: {
        delayDays: 10,
        message:
          "{{name}}, as a returning customer, we'd like to offer you preferential pricing on your next bulk order — up to 12% off our standard rates for orders placed within the next 14 days. Reply QUOTE to get a custom quotation for your requirements.",
        emailSubject: '📦 Up to 12% Off Bulk Orders — Preferential Pricing for {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #e67e22;">Preferential Pricing for You, {{name}} 📦</h2>
  <p>As a valued returning customer, we'd like to offer you special rates:</p>
  <div style="background: #fef5e7; border-left: 4px solid #e67e22; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #e67e22;">Bulk Order Discount</h3>
    <p style="font-size: 18px; margin: 0;">Up to <strong>12% OFF</strong> standard rates on your next bulk order</p>
    <p style="margin: 5px 0 0 0; color: #666;">Valid for orders placed within 14 days</p>
  </div>
  <p><strong>Why consolidate with us:</strong></p>
  <ul>
    <li>💰 Better pricing on larger volumes</li>
    <li>✅ Consistent quality across all orders</li>
    <li>⚡ Priority production scheduling</li>
    <li>🚚 Reliable delivery timelines</li>
  </ul>
  <p>Reply with <strong>QUOTE</strong> to get a custom quotation for your requirements.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 18,
        message:
          "{{name}}, our preferential pricing offer closes in 5 days. Raw material costs are trending upward and we may need to adjust our rates soon. Lock in current prices now — reply QUOTE to get your custom quotation.",
      },
      sunset: {
        delayDays: 24,
        message:
          "Hi {{name}}, this is our final outreach. We value the business relationship we've built. Reply STAY to remain on our priority client list for special rates and new product announcements. We wish your business continued growth!",
        emailSubject: 'Staying on our priority list, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>A Final Note, {{name}}</h2>
  <p>This is our final outreach. We value the business relationship we've built over time.</p>
  <p>If you'd like to <strong>remain on our priority client list</strong> for:</p>
  <ul>
    <li>💰 Special rates and bulk discounts</li>
    <li>📦 New product announcements</li>
    <li>⚡ Priority production scheduling</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you as a priority client.</p>
  <p>We wish your business continued growth! 🙏</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['q1_planning', 'q3_restocking'],
  },

  logistics: {
    industry: 'Logistics',
    dormantThresholdDays: 45,
    wave2ThresholdDays: 90,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, we noticed it's been a while since your last shipment with us. We hope all is well! We've expanded our route network and improved our tracking system. Do you have any upcoming deliveries we can help with?",
        emailSubject: 'Route network expanded — shipping update for {{name}} 🚚',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2980b9;">Shipping Update, {{name}} 🚚</h2>
  <p>It's been a while since your last shipment and we hope all is well!</p>
  <p>We've made major improvements to serve you better:</p>
  <ul>
    <li>🗺️ <strong>Expanded Routes</strong> — more coverage across Nigeria</li>
    <li>📍 <strong>Real-Time Tracking</strong> — improved GPS tracking system</li>
    <li>⏱️ <strong>Faster Transit</strong> — reduced delivery times</li>
    <li>📊 <strong>96% On-Time Rate</strong> — industry-leading reliability</li>
  </ul>
  <p>Do you have any upcoming deliveries we can help with? Reply to this email or WhatsApp us for a quick quote.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 4,
        message:
          "{{name}}, we now cover more routes across Nigeria with faster transit times and real-time tracking. Our on-time delivery rate has improved to 96% this quarter. Reply ROUTES to see our updated coverage and rates.",
      },
      offer: {
        delayDays: 7,
        message:
          "Welcome back deal, {{name}} — enjoy 15% off your next 3 shipments when you book within the next 7 days. Whether it's local or interstate delivery, we've got you covered. Reply SHIP to get a quick quote!",
        emailSubject: '🚚 15% Off Your Next 3 Shipments — Welcome Back, {{name}}!',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #e74c3c;">Welcome Back Deal, {{name}} 🚚</h2>
  <p>We'd love to move your goods again! Here's a special offer:</p>
  <div style="background: #fdebd0; border-left: 4px solid #e67e22; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #e67e22;">Shipping Discount</h3>
    <p style="font-size: 18px; margin: 0;"><strong>15% OFF</strong> your next 3 shipments — local or interstate!</p>
    <p style="margin: 5px 0 0 0; color: #666;">Book within 7 days to qualify</p>
  </div>
  <p><strong>Our coverage includes:</strong></p>
  <ul>
    <li>🏙️ Same-city express delivery</li>
    <li>🛣️ Interstate shipping across Nigeria</li>
    <li>📦 Bulk and palletised cargo</li>
    <li>🔒 Insured and tracked shipments</li>
  </ul>
  <p>Reply with <strong>SHIP</strong> to get a quick quote!</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 10,
        message:
          "{{name}}, your shipping discount expires in 3 days. With the festive season approaching, booking early guarantees you priority handling and the best rates. Reply SHIP now to lock in your discount!",
      },
      sunset: {
        delayDays: 14,
        message:
          "Hi {{name}}, this is our last message. Reply STAY if you'd like to keep receiving our rate updates and service announcements. We're always ready to move your goods safely and on time. Thank you for your past business!",
        emailSubject: 'Shall we keep you posted on rates, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>One Last Note, {{name}}</h2>
  <p>This is our last message. We don't want to clutter your inbox.</p>
  <p>If you'd like to <strong>keep receiving</strong>:</p>
  <ul>
    <li>💰 Rate updates and special discounts</li>
    <li>🗺️ New route announcements</li>
    <li>📦 Service improvements and features</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you informed.</p>
  <p>We're always ready to move your goods safely and on time. Thank you for your past business! 🙏</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['december', 'easter', 'back_to_school'],
  },

  education: {
    industry: 'Education',
    dormantThresholdDays: 90,
    wave2ThresholdDays: 180,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, hope you're doing well! It's been a while since we last connected. A new academic term is approaching and we have exciting programmes and improvements to share. Are you or your ward considering enrolment for the coming session?",
        emailSubject: 'New academic session updates for {{name}} 🎓',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #8e44ad;">Academic Update, {{name}} 🎓</h2>
  <p>Hope you're doing well! A new academic term is approaching and we have exciting news to share.</p>
  <p>Here's what's new:</p>
  <ul>
    <li>📚 <strong>New Programmes</strong> — expanded course offerings</li>
    <li>🏫 <strong>Facility Upgrades</strong> — improved learning environment</li>
    <li>🏆 <strong>Outstanding Results</strong> — our students excelled last term</li>
    <li>👨‍🏫 <strong>Expert Faculty</strong> — new experienced instructors joined</li>
  </ul>
  <p>Are you or your ward considering enrolment for the coming session? Reply to this email or WhatsApp us for programme details.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 7,
        message:
          "{{name}}, we've introduced new courses, upgraded our facilities, and our students achieved outstanding results last term. Parents and students are already securing spots for next session. Reply PROGRAMMES to see what's available.",
      },
      offer: {
        delayDays: 14,
        message:
          "Special for returning families, {{name}} — enjoy an early registration discount of 10% on tuition fees when you enrol before the deadline. We also have flexible payment plans available. Reply ENROL to get started!",
        emailSubject: '🎓 10% Early Registration Discount — For {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #8e44ad;">Early Registration Offer, {{name}} 🎓</h2>
  <p>Special offer for returning families:</p>
  <div style="background: #f5eef8; border-left: 4px solid #8e44ad; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #8e44ad;">Early Registration Discount</h3>
    <p style="font-size: 18px; margin: 0;"><strong>10% OFF</strong> tuition fees when you enrol before the deadline</p>
    <p style="margin: 5px 0 0 0; color: #666;">Flexible payment plans also available</p>
  </div>
  <p><strong>Why enrol early:</strong></p>
  <ul>
    <li>💰 Save on tuition with the early-bird discount</li>
    <li>📋 Secure your preferred programme and class</li>
    <li>📅 Spread payments with flexible instalment plans</li>
    <li>🎁 Early registrants get priority for extracurricular activities</li>
  </ul>
  <p>Reply with <strong>ENROL</strong> to get started!</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 28,
        message:
          "{{name}}, our early registration discount closes in 7 days and popular classes are filling up. Don't let your ward miss out on their preferred programme. Reply ENROL to secure a spot while spaces remain.",
      },
      sunset: {
        delayDays: 35,
        message:
          "Hi {{name}}, this is our last academic update. Reply STAY if you'd like to keep receiving programme announcements, open day invitations, and scholarship opportunities from us. We wish you and your family all the best!",
        emailSubject: 'Shall we keep sending academic updates, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>One Last Update, {{name}}</h2>
  <p>This is our last academic update to you.</p>
  <p>If you'd like to <strong>keep receiving</strong>:</p>
  <ul>
    <li>📚 Programme announcements and new courses</li>
    <li>🏫 Open day invitations</li>
    <li>🎓 Scholarship opportunities</li>
    <li>📅 Registration deadlines and reminders</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you informed.</p>
  <p>We wish you and your family all the best! 🙏</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['january_new_term', 'may_new_term', 'september_new_term'],
  },

  marketing_agency: {
    industry: 'Marketing Agency',
    dormantThresholdDays: 60,
    wave2ThresholdDays: 120,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, it's been a while since our last project together. We hope your business is growing well! We've added new capabilities and have some fresh strategies that are delivering great results for our clients. Shall we catch up?",
        emailSubject: 'New strategies delivering results — update for {{name}} 🚀',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #e74c3c;">Let's Reconnect, {{name}} 🚀</h2>
  <p>It's been a while since our last project together and we hope your business is growing well!</p>
  <p>We've been busy adding new capabilities:</p>
  <ul>
    <li>📈 <strong>New Channels</strong> — expanded into platforms delivering 3x ROI</li>
    <li>🤖 <strong>AI-Powered Strategies</strong> — smarter targeting and automation</li>
    <li>📊 <strong>Proven Results</strong> — fresh case studies from clients like you</li>
    <li>⚡ <strong>Faster Execution</strong> — streamlined processes for quicker launches</li>
  </ul>
  <p>Shall we catch up? Reply to this email or WhatsApp us to schedule a quick chat.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 5,
        message:
          "{{name}}, we recently helped a client achieve 3x return on their marketing spend using our latest approach. We've also expanded into new channels that could work brilliantly for your brand. Reply RESULTS to see our recent case studies.",
      },
      offer: {
        delayDays: 10,
        message:
          "{{name}}, we'd love to work together again. Here's our offer — a complimentary marketing audit of your current campaigns with actionable recommendations, no strings attached. Reply AUDIT to schedule yours within the next 10 days.",
        emailSubject: '🎯 Free Marketing Audit — No Strings Attached, {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #e74c3c;">Complimentary Marketing Audit, {{name}} 🎯</h2>
  <p>We'd love to work together again. Here's what we're offering:</p>
  <div style="background: #fdedec; border-left: 4px solid #e74c3c; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #e74c3c;">Free Marketing Audit</h3>
    <p style="margin: 0;">A comprehensive review of your current campaigns with <strong>actionable recommendations</strong> — no strings attached.</p>
  </div>
  <p><strong>What the audit covers:</strong></p>
  <ol>
    <li>Current campaign performance analysis</li>
    <li>Competitor benchmarking</li>
    <li>Channel optimisation opportunities</li>
    <li>Quick wins you can implement immediately</li>
    <li>Strategic recommendations for growth</li>
  </ol>
  <p>Reply with <strong>AUDIT</strong> to schedule yours within the next 10 days.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 16,
        message:
          "{{name}}, our complimentary audit slots are almost full for this month. We have just a few remaining and wanted to make sure you got one. Reply AUDIT to claim your spot before they're gone.",
      },
      sunset: {
        delayDays: 22,
        message:
          "Hi {{name}}, this is our last outreach. We truly value the work we did together. Reply STAY to keep receiving our marketing insights, industry reports, and service updates. Wishing your business continued success!",
        emailSubject: 'Staying connected, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>A Final Note, {{name}}</h2>
  <p>This is our last outreach. We truly value the work we did together.</p>
  <p>If you'd like to <strong>keep receiving</strong>:</p>
  <ul>
    <li>📊 Marketing insights and industry reports</li>
    <li>🎯 Strategy tips and case studies</li>
    <li>🆕 Service updates and new capabilities</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> and we'll keep you on our insights list.</p>
  <p>Wishing your business continued success! 🙏</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
    seasonalTriggers: ['january_new_year', 'q2_planning', 'q4_budget'],
  },

  // ── Default / Custom fallback ─────────────────────────────
  default: {
    industry: 'Business',
    dormantThresholdDays: 60,
    wave2ThresholdDays: 120,
    phases: {
      checkIn: {
        delayDays: 0,
        message:
          "Hi {{name}}, we noticed it's been a while since we last connected. We hope all is well! We've made some improvements and have new offerings we think you'll find valuable. Would you like to hear what's new?",
        emailSubject: 'We\'ve got news for you, {{name}} 👋',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2c3e50;">Good to Reconnect, {{name}} 👋</h2>
  <p>It's been a while since we last connected and we hope all is well!</p>
  <p>We've been busy making improvements:</p>
  <ul>
    <li>✨ <strong>New Offerings</strong> — expanded products and services</li>
    <li>⚡ <strong>Better Service</strong> — faster response and delivery</li>
    <li>💡 <strong>Fresh Ideas</strong> — new solutions for your needs</li>
  </ul>
  <p>We'd love to reconnect and share what's new. Reply to this email or WhatsApp us anytime.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      valueReminder: {
        delayDays: 5,
        message:
          "{{name}}, since we last connected, we've been busy improving our services based on customer feedback. Other clients are already benefiting from these changes. Reply INFO to get a quick update on what's new.",
      },
      offer: {
        delayDays: 10,
        message:
          "We'd love to welcome you back, {{name}}! As a valued customer, here's an exclusive offer just for you — valid for the next 7 days only. Reply OFFER to claim it before it expires.",
        emailSubject: '🎁 Exclusive Offer Just for You, {{name}}',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #e74c3c;">Welcome Back, {{name}} 🎁</h2>
  <p>We'd love to welcome you back! As a valued customer, here's something special:</p>
  <div style="background: #fef9e7; border-left: 4px solid #f39c12; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #f39c12;">Your Exclusive Offer</h3>
    <p style="font-size: 18px; margin: 0;">A <strong>special deal</strong> just for returning customers — valid for 7 days only!</p>
  </div>
  <p>Reply to this email or WhatsApp us with <strong>OFFER</strong> to claim it before it expires.</p>
  <p>We look forward to serving you again!</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
      urgency: {
        delayDays: 16,
        message:
          "Just a heads-up, {{name}} — your exclusive offer expires in 3 days. We don't want you to miss out on this. Reply OFFER to claim it now!",
      },
      sunset: {
        delayDays: 22,
        message:
          "Hi {{name}}, this is our last message. We respect your time and don't want to send messages you don't find useful. Reply STAY to keep hearing from us, or we'll remove you from our list. Either way, we wish you all the best!",
        emailSubject: 'Shall we stay in touch, {{name}}?',
        emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2>One Last Message, {{name}}</h2>
  <p>We respect your time and don't want to send messages you don't find useful.</p>
  <p>This is our last message. If you'd like to <strong>keep hearing from us</strong>:</p>
  <ul>
    <li>📢 Updates and announcements</li>
    <li>🎁 Special offers and promotions</li>
    <li>💡 Tips and insights</li>
  </ul>
  <p>Simply reply with <strong>STAY</strong> (via email or WhatsApp).</p>
  <p>Either way, we wish you all the best! 🙏</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
      },
    },
  },
}

// ── Wave 2 Message Overrides ────────────────────────────────
// Wave 2 uses more direct, value-focused messaging for deeper dormancy
// Email content for Wave 2 overrides phases 1, 3, and 5 where applicable

const WAVE2_OVERRIDES: Record<string, Partial<IndustryReactivationConfig['phases']>> = {
  restaurant: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, it's really been a long time! We've completely refreshed our menu and our customers are loving it. We'd hate for you to miss out. Can we tempt you with something delicious today?",
      emailSubject: 'Our menu has completely changed, {{name}} 🍽️',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #c0392b;">It's Been Too Long, {{name}}! 🍽️</h2>
  <p>We've completely refreshed our menu and our customers are absolutely loving it!</p>
  <p>Here's what's new:</p>
  <ul>
    <li>🍚 <strong>Signature Dishes</strong> — completely reimagined classics</li>
    <li>🥘 <strong>Chef's Specials</strong> — new creations you won't find anywhere else</li>
    <li>🍰 <strong>Dessert Menu</strong> — sweet endings to every meal</li>
  </ul>
  <p>We'd hate for you to miss out. Can we tempt you with something delicious today?</p>
  <p>Reply to this email or WhatsApp us to see the full new menu!</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
    },
    offer: {
      delayDays: 5,
      message:
        "{{name}}, because we truly miss your patronage — here's our best offer: 20% off your next order plus free delivery. This is a one-time deal, valid for 5 days only. Reply ORDER to enjoy!",
      emailSubject: '🔥 20% Off + Free Delivery — Our Best Offer, {{name}}!',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #c0392b;">Our Best Offer Yet, {{name}} 🔥</h2>
  <p>Because we truly miss your patronage, here's something special:</p>
  <div style="background: #fef9e7; border-left: 4px solid #e74c3c; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #e74c3c;">One-Time Deal</h3>
    <p style="font-size: 18px; margin: 0;"><strong>20% OFF</strong> your next order + <strong>FREE delivery</strong></p>
    <p style="margin: 5px 0 0 0; color: #666;">Valid for 5 days only — one-time offer</p>
  </div>
  <p>Reply with <strong>ORDER</strong> to enjoy this deal!</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
    },
  },
  retail: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, it's been quite some time! We've had a major restock and our store looks completely different. Many of your favourite items are back in stock with new additions. We'd love to see you again!",
      emailSubject: 'Major restock — your favourites are back, {{name}} 🛍️',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #8e44ad;">Major Restock Alert, {{name}}! 🛍️</h2>
  <p>It's been quite some time and we've had a complete transformation!</p>
  <ul>
    <li>✨ <strong>Your Favourites</strong> — back in stock and better than ever</li>
    <li>🆕 <strong>New Additions</strong> — exciting brands and products</li>
    <li>🏷️ <strong>Better Prices</strong> — competitive rates across the board</li>
  </ul>
  <p>Our store looks completely different — we'd love to see you again!</p>
  <p>Reply to this email or WhatsApp us to browse our latest catalogue.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
    },
    offer: {
      delayDays: 7,
      message:
        "{{name}}, here's our best comeback offer — 15% off your entire purchase plus a free gift on orders above ₦20,000. Valid for 7 days only. Reply SHOP to take advantage!",
      emailSubject: '🎉 15% Off + Free Gift — Best Comeback Offer, {{name}}!',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #e74c3c;">Best Comeback Offer, {{name}} 🎉</h2>
  <div style="background: #fdebd0; border-left: 4px solid #e67e22; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #e67e22;">Double Deal</h3>
    <p style="font-size: 18px; margin: 0;"><strong>15% OFF</strong> your entire purchase + <strong>FREE gift</strong> on orders above ₦20,000</p>
    <p style="margin: 5px 0 0 0; color: #666;">Valid for 7 days only</p>
  </div>
  <p>Reply with <strong>SHOP</strong> to take advantage!</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
    },
  },
  hotel: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, we've been thinking about our valued guests and you came to mind. It's been a while! We've completed major renovations and the experience is better than ever. We'd love to welcome you back.",
      emailSubject: 'Major renovations complete — come experience the new us, {{name}} 🏨',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #1a5276;">We've Been Thinking of You, {{name}} 🏨</h2>
  <p>You came to mind as one of our valued guests. It's been a while!</p>
  <p>We've completed major renovations and the experience is better than ever:</p>
  <ul>
    <li>🛏️ <strong>Redesigned Rooms</strong> — luxury comfort throughout</li>
    <li>🍽️ <strong>New Restaurant</strong> — world-class dining experience</li>
    <li>🏊 <strong>Upgraded Facilities</strong> — pool, spa, and fitness centre</li>
  </ul>
  <p>We'd love to welcome you back. Reply to this email or WhatsApp us to check availability.</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
    },
    offer: {
      delayDays: 8,
      message:
        "{{name}}, exclusive VIP offer — book a 2-night stay and get the 3rd night absolutely free. Plus a complimentary breakfast for your entire stay. Valid for 21 days. Reply BOOK to reserve!",
      emailSubject: '🌟 Book 2 Nights, Get 3rd FREE + Breakfast — VIP Offer, {{name}}',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #c0392b;">Exclusive VIP Offer, {{name}} 🌟</h2>
  <div style="background: #eaf2f8; border-left: 4px solid #2980b9; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #2980b9;">Stay 2, Get 3</h3>
    <p style="font-size: 18px; margin: 0;">Book a 2-night stay and get the <strong>3rd night absolutely FREE</strong></p>
    <p style="margin: 5px 0 0 0;">Plus <strong>complimentary breakfast</strong> for your entire stay</p>
    <p style="margin: 5px 0 0 0; color: #666;">Valid for 21 days</p>
  </div>
  <p>Reply with <strong>BOOK</strong> to reserve your dates!</p>
  <p style="margin-top: 20px;">Warm regards,<br><strong>The Team</strong></p>
</div>`,
    },
  },
  healthcare: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, it's been quite a while since your last visit. We just want to check — are you keeping well? Regular check-ups are important and we've added new diagnostic services that make visits quicker and more thorough.",
      emailSubject: 'Are you keeping well, {{name}}? New diagnostic services available 💚',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #27ae60;">Checking In, {{name}} 💚</h2>
  <p>It's been quite a while since your last visit. We just want to check — are you keeping well?</p>
  <p>We've added new diagnostic services that make visits quicker and more thorough:</p>
  <ul>
    <li>🩺 <strong>Advanced Diagnostics</strong> — faster, more accurate results</li>
    <li>⏱️ <strong>Shorter Wait Times</strong> — streamlined appointment process</li>
    <li>📱 <strong>Digital Results</strong> — get your results on your phone</li>
  </ul>
  <p>Regular check-ups are important. Reply to this email or WhatsApp us to book an appointment.</p>
  <p style="margin-top: 20px;">Wishing you good health,<br><strong>The Team</strong></p>
</div>`,
    },
    offer: {
      delayDays: 10,
      message:
        "{{name}}, your health is our priority. We're offering a comprehensive wellness package at 25% off for returning patients — includes full blood work, vitals check, and a doctor consultation. Reply WELLNESS to book.",
      emailSubject: '🩺 25% Off Comprehensive Wellness Package — For {{name}}',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #27ae60;">Wellness Package Offer, {{name}} 🩺</h2>
  <p>Your health is our priority. Here's a special offer for returning patients:</p>
  <div style="background: #eafaf1; border-left: 4px solid #27ae60; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #27ae60;">Comprehensive Wellness Package</h3>
    <p style="font-size: 18px; margin: 0;"><strong>25% OFF</strong> — includes full blood work, vitals check, and doctor consultation</p>
  </div>
  <p>Reply with <strong>WELLNESS</strong> to book your appointment.</p>
  <p style="margin-top: 20px;">Wishing you good health,<br><strong>The Team</strong></p>
</div>`,
    },
  },
  logistics: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, it's been a while since your last shipment. We've significantly upgraded our fleet and tracking capabilities. Our delivery times are now the fastest they've ever been. Got anything that needs moving?",
      emailSubject: 'Fleet upgraded, fastest delivery times ever — {{name}} 🚚',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #2980b9;">Major Fleet Upgrade, {{name}} 🚚</h2>
  <p>It's been a while since your last shipment. We've made significant upgrades:</p>
  <ul>
    <li>🚛 <strong>New Fleet</strong> — modern vehicles for safer transport</li>
    <li>📍 <strong>Advanced Tracking</strong> — real-time GPS on every shipment</li>
    <li>⚡ <strong>Fastest Times Ever</strong> — record-breaking delivery speeds</li>
  </ul>
  <p>Got anything that needs moving? Reply to this email or WhatsApp us for a quote.</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
    },
    offer: {
      delayDays: 6,
      message:
        "{{name}}, welcome back deal — 20% off your next 5 shipments, no minimum order. Plus priority handling on all your packages. Valid for 7 days. Reply SHIP to activate!",
      emailSubject: '🔥 20% Off Next 5 Shipments + Priority Handling — {{name}}',
      emailBody: `<div style="font-family: sans-serif; color: #333; max-width: 600px;">
  <h2 style="color: #e74c3c;">Best Shipping Deal, {{name}} 🔥</h2>
  <div style="background: #fdebd0; border-left: 4px solid #e67e22; padding: 15px; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0; color: #e67e22;">Welcome Back Deal</h3>
    <p style="font-size: 18px; margin: 0;"><strong>20% OFF</strong> your next 5 shipments — no minimum order</p>
    <p style="margin: 5px 0 0 0;">Plus <strong>priority handling</strong> on all packages</p>
    <p style="margin: 5px 0 0 0; color: #666;">Valid for 7 days</p>
  </div>
  <p>Reply with <strong>SHIP</strong> to activate!</p>
  <p style="margin-top: 20px;">Best regards,<br><strong>The Team</strong></p>
</div>`,
    },
  },
}

// ── Public API ──────────────────────────────────────────────

/**
 * Get the reactivation config for a given industry.
 * Falls back to 'default' for unknown industries.
 */
export function getIndustryReactivationConfig(
  industry: string,
): IndustryReactivationConfig {
  const key = normalizeIndustryKey(industry)
  return INDUSTRY_CONFIGS[key] ?? INDUSTRY_CONFIGS.default
}

/**
 * Get the Wave 2 reactivation config for deeper dormancy.
 * Merges Wave 2 overrides on top of the base config.
 */
export function getIndustryReactivationWave2Config(
  industry: string,
): IndustryReactivationConfig {
  const base = getIndustryReactivationConfig(industry)
  const key = normalizeIndustryKey(industry)
  const overrides = WAVE2_OVERRIDES[key]

  return {
    ...base,
    dormantThresholdDays: base.wave2ThresholdDays,
    phases: {
      checkIn: overrides?.checkIn ?? base.phases.checkIn,
      valueReminder: overrides?.valueReminder ?? base.phases.valueReminder,
      offer: overrides?.offer ?? base.phases.offer,
      urgency: overrides?.urgency ?? base.phases.urgency,
      sunset: overrides?.sunset ?? base.phases.sunset,
    },
  }
}

/**
 * Get the dormant threshold in days for segment creation.
 */
export function getReactivationSegmentThreshold(industry: string): number {
  return getIndustryReactivationConfig(industry).dormantThresholdDays
}

/**
 * Get all available industry keys (for iteration/validation).
 */
export function getAvailableReactivationIndustries(): string[] {
  return Object.keys(INDUSTRY_CONFIGS).filter((k) => k !== 'default')
}

// ── Helpers ─────────────────────────────────────────────────

/**
 * Normalize industry name to config key.
 * Handles variations like 'Real Estate' → 'real_estate', 'Hotel' → 'hotel'.
 */
function normalizeIndustryKey(industry: string): string {
  const normalized = industry
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, '_')

  // Handle common aliases
  const aliases: Record<string, string> = {
    hotels: 'hotel',
    hospitality: 'hotel',
    restaurants: 'restaurant',
    food_service: 'restaurant',
    medical: 'healthcare',
    health: 'healthcare',
    clinic: 'healthcare',
    hospital: 'healthcare',
    property: 'real_estate',
    realty: 'real_estate',
    consulting: 'professional_services',
    legal: 'professional_services',
    accounting: 'professional_services',
    farming: 'agriculture',
    agribusiness: 'agriculture',
    shipping: 'logistics',
    courier: 'logistics',
    delivery: 'logistics',
    haulage: 'logistics',
    factory: 'manufacturing',
    production: 'manufacturing',
    school: 'education',
    university: 'education',
    training: 'education',
    agency: 'marketing_agency',
    digital_marketing: 'marketing_agency',
    ecommerce: 'retail',
    e_commerce: 'retail',
    shop: 'retail',
    store: 'retail',
  }

  return aliases[normalized] ?? normalized
}
