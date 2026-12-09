/**
 * Industry-Flexible Reactivation Campaign Configuration
 *
 * Each industry gets unique dormant thresholds, wave timing, messaging,
 * and seasonal triggers based on real business cycles.
 *
 * Messaging is written in Nigerian business English — warm, professional,
 * and contextually appropriate for each industry.
 */

// ── Types ────────────────────────────────────────────────────

export interface ReactivationPhase {
  delayDays: number
  message: string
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
      },
      urgency: {
        delayDays: 16,
        message:
          "{{name}}, our complimentary strategy sessions are filling up fast this month. We have a few slots remaining and wanted to make sure you don't miss out. Reply BOOK to secure your spot before they're taken.",
      },
      sunset: {
        delayDays: 22,
        message:
          "Hi {{name}}, this is our last outreach. We value the professional relationship we built and don't want to clutter your messages. Reply STAY to keep receiving our industry insights and service updates. Wishing you continued success!",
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
      },
    },
  },
}

// ── Wave 2 Message Overrides ────────────────────────────────
// Wave 2 uses more direct, value-focused messaging for deeper dormancy

const WAVE2_OVERRIDES: Record<string, Partial<IndustryReactivationConfig['phases']>> = {
  restaurant: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, it's really been a long time! We've completely refreshed our menu and our customers are loving it. We'd hate for you to miss out. Can we tempt you with something delicious today?",
    },
    offer: {
      delayDays: 5,
      message:
        "{{name}}, because we truly miss your patronage — here's our best offer: 20% off your next order plus free delivery. This is a one-time deal, valid for 5 days only. Reply ORDER to enjoy!",
    },
  },
  retail: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, it's been quite some time! We've had a major restock and our store looks completely different. Many of your favourite items are back in stock with new additions. We'd love to see you again!",
    },
    offer: {
      delayDays: 7,
      message:
        "{{name}}, here's our best comeback offer — 15% off your entire purchase plus a free gift on orders above ₦20,000. Valid for 7 days only. Reply SHOP to take advantage!",
    },
  },
  hotel: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, we've been thinking about our valued guests and you came to mind. It's been a while! We've completed major renovations and the experience is better than ever. We'd love to welcome you back.",
    },
    offer: {
      delayDays: 8,
      message:
        "{{name}}, exclusive VIP offer — book a 2-night stay and get the 3rd night absolutely free. Plus a complimentary breakfast for your entire stay. Valid for 21 days. Reply BOOK to reserve!",
    },
  },
  healthcare: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, it's been quite a while since your last visit. We just want to check — are you keeping well? Regular check-ups are important and we've added new diagnostic services that make visits quicker and more thorough.",
    },
    offer: {
      delayDays: 10,
      message:
        "{{name}}, your health is our priority. We're offering a comprehensive wellness package at 25% off for returning patients — includes full blood work, vitals check, and a doctor consultation. Reply WELLNESS to book.",
    },
  },
  logistics: {
    checkIn: {
      delayDays: 0,
      message:
        "Hi {{name}}, it's been a while since your last shipment. We've significantly upgraded our fleet and tracking capabilities. Our delivery times are now the fastest they've ever been. Got anything that needs moving?",
    },
    offer: {
      delayDays: 6,
      message:
        "{{name}}, welcome back deal — 20% off your next 5 shipments, no minimum order. Plus priority handling on all your packages. Valid for 7 days. Reply SHIP to activate!",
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
