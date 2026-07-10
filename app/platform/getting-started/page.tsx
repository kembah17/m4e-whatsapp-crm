import { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Get Started with the Customer Reactivation Manager | Marketing4Effect',
  description:
    'Set up your WhatsApp-first CRM platform. Learn about Meta Business Verification, WhatsApp API setup, and CRM pricing plans. Start managing customer relationships today.',
  openGraph: {
    title: 'Get Started with the Customer Reactivation Manager',
    description:
      'Everything you need to set up your WhatsApp-first CRM. Meta verification, API setup, and pricing — all explained.',
  },
}

/* ------------------------------------------------------------------ */
/* JSON-LD Schema                                                      */
/* ------------------------------------------------------------------ */

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://marketing4effect.vercel.app',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Platform',
      item: 'https://marketing4effect.vercel.app/platform',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Getting Started',
      item: 'https://marketing4effect.vercel.app/platform/getting-started',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const verificationRequirements = [
  {
    title: 'Facebook Business Page',
    description: 'An active Facebook Business Page for your company. If you don\u2019t have one, we\u2019ll help you create it during onboarding.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    title: 'CAC Certificate',
    description: 'Your Corporate Affairs Commission registration document. Meta requires this to verify your business identity in Nigeria.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    title: 'Business Email & Phone',
    description: 'A business email address and phone number that match your CAC registration. Used for verification codes during the process.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    title: 'Business Website',
    description: 'A live website with your business name and contact details. If you don\u2019t have one yet, our Online Presence package can help.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
]

const apiSetupSteps = [
  {
    step: '01',
    title: 'Meta Business Verification',
    description: 'We submit your CAC certificate and business details to Meta for verification. This typically takes 24\u201372 hours. M4E handles the entire submission process.',
    duration: '24\u201372 hours',
  },
  {
    step: '02',
    title: 'WhatsApp Business Account Creation',
    description: 'Once verified, we create your official WhatsApp Business Account and connect it to the Cloud API. Your existing number or a new provisioned number can be used.',
    duration: '1\u20132 hours',
  },
  {
    step: '03',
    title: 'Message Template Approval',
    description: 'We design and submit your campaign message templates to Meta for approval. Templates must follow WhatsApp\u2019s content policies. Most are approved within 24 hours.',
    duration: '24 hours',
  },
  {
    step: '04',
    title: 'CRM Configuration & Testing',
    description: 'Your Customer Reactivation Manager is configured with your branding, chatbot knowledge base, and campaign templates. We run test messages before going live.',
    duration: '1\u20132 days',
  },
]

const pricingTiers = [
  {
    name: 'Starter',
    price: '\u20A650,000',
    period: '/month',
    contacts: 'Up to 1,000 contacts',
    description: 'Perfect for small businesses starting their customer reactivation journey.',
    features: [
      'WhatsApp Business inbox',
      'Basic campaign templates',
      'Contact import tools',
      'Monthly performance reports',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    price: '\u20A6120,000',
    period: '/month',
    contacts: 'Up to 10,000 contacts',
    description: 'For growing businesses that need AI-powered automation and deeper insights.',
    features: [
      'Everything in Starter',
      'AI-powered chatbot',
      'Advanced campaign builder',
      'Customer segmentation',
      'Real-time analytics dashboard',
      'Priority WhatsApp support',
    ],
    popular: true,
  },
  {
    name: 'Business',
    price: '\u20A6250,000',
    period: '/month',
    contacts: 'Unlimited contacts',
    description: 'Enterprise-grade features for businesses with multiple branches and high volume.',
    features: [
      'Everything in Professional',
      'Multi-branch management',
      'Dedicated account manager',
      'Custom chatbot flows',
      'API access & integrations',
      'SLA guarantee',
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Page Component                                                      */
/* ------------------------------------------------------------------ */

export default function PlatformGettingStartedPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ============================================================ */}
      {/* HERO                                                         */}
      {/* ============================================================ */}
      <section className="section-dark pt-32 pb-20 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              CRM Platform Setup
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              Get Started with the{' '}
              <span className="gradient-text-light">Customer Reactivation Manager</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mx-auto mb-8">
              Your WhatsApp-first CRM platform, purpose-built for Nigerian businesses.
              Here\u2019s everything you need to know to get set up and running.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-gold">
                Talk to Us
              </Link>
              <Link href="/platform" className="btn-outline">
                Explore Platform Features
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* META BUSINESS VERIFICATION                                   */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Step 1: Verification
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Meta Business{' '}
                <span className="gradient-text">Verification Requirements</span>
              </h2>
              <p className="text-lg text-neutral-600 mt-4 max-w-2xl mx-auto">
                Before you can use the WhatsApp Business API, Meta requires your business
                to be verified. We handle the submission \u2014 you just provide these documents.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {verificationRequirements.map((req, i) => (
              <ScrollReveal key={i}>
                <div className="bg-white border border-neutral-200/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500 mb-4">
                    {req.icon}
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2 font-heading">
                    {req.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {req.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                M4E handles the entire verification process for you \u2014 typically approved in 24\u201372 hours
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* WHATSAPP API SETUP PROCESS                                   */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Step 2: API Setup
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                WhatsApp API{' '}
                <span className="gradient-text-light">Setup Process</span>
              </h2>
              <p className="text-lg text-neutral-300 mt-4 max-w-2xl mx-auto">
                From verification to your first campaign \u2014 here\u2019s the technical
                setup process. We manage every step.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {apiSetupSteps.map((step, i) => (
              <ScrollReveal key={i}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-white/20 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white font-bold text-lg">
                        {step.step}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                        <h3 className="text-xl font-bold text-white font-heading">
                          {step.title}
                        </h3>
                        <span className="inline-block px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-medium whitespace-nowrap">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-neutral-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* PRICING TIERS REMINDER                                       */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                CRM Pricing
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Choose Your{' '}
                <span className="gradient-text">Plan</span>
              </h2>
              <p className="text-lg text-neutral-600 mt-4 max-w-2xl mx-auto">
                Standalone CRM pricing for businesses that want the platform without a
                full marketing package. CRM access is included free with any M4E service package.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingTiers.map((tier, i) => (
              <ScrollReveal key={i}>
                <div className={`relative bg-white border rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col ${
                  tier.popular
                    ? 'border-primary-500/40 ring-1 ring-primary-500/20'
                    : 'border-neutral-200/60'
                }`}>
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-500 text-white text-xs font-medium uppercase tracking-wider">
                      Most Popular
                    </span>
                  )}
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-neutral-900 font-heading mb-1">
                      {tier.name}
                    </h3>
                    <p className="text-sm text-neutral-500 mb-4">{tier.contacts}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-neutral-900">{tier.price}</span>
                      <span className="text-neutral-500 text-sm">{tier.period}</span>
                    </div>
                    <p className="text-sm text-neutral-600 mt-3">{tier.description}</p>
                  </div>
                  <ul className="space-y-3 flex-1">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-neutral-700">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className={`block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${
                        tier.popular
                          ? 'bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-500/25'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      }`}
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-10 text-center">
              <p className="text-neutral-600">
                Need a detailed feature comparison?{' '}
                <Link href="/pricing#pricing-cards" className="text-primary-500 font-semibold hover:underline">
                  View full pricing page \u2192
                </Link>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* WHATSAPP API COSTS                                           */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Good to Know
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                WhatsApp API{' '}
                <span className="gradient-text-light">Messaging Costs</span>
              </h2>
              <p className="text-lg text-neutral-300 mt-4 max-w-2xl mx-auto">
                WhatsApp Business API uses per-conversation pricing set by Meta.
                These costs are separate from your CRM subscription.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                <div className="text-2xl font-bold text-white mb-1 font-heading">\u20A645\u2013\u20A675</div>
                <div className="text-sm text-accent-400 font-medium mb-2">Marketing</div>
                <p className="text-xs text-neutral-400">Promotional messages, offers, product announcements</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                <div className="text-2xl font-bold text-white mb-1 font-heading">\u20A620\u2013\u20A635</div>
                <div className="text-sm text-accent-400 font-medium mb-2">Utility</div>
                <p className="text-xs text-neutral-400">Order updates, appointment reminders, account alerts</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                <div className="text-2xl font-bold text-green-400 mb-1 font-heading">Free</div>
                <div className="text-sm text-accent-400 font-medium mb-2">Service</div>
                <p className="text-xs text-neutral-400">Customer-initiated support conversations (first 1,000/month)</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <p className="text-sm text-neutral-500 text-center mt-8">
              Prices are per conversation (24-hour window), billed by Meta. Rates may vary.
              M4E does not add any markup to WhatsApp messaging costs.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CTA                                                          */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28 bg-gradient-to-b from-indigo-950 to-neutral-950">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              Ready to Set Up Your{' '}
              <span className="gradient-text-light">CRM?</span>
            </h2>
            <p className="text-lg leading-relaxed text-neutral-300 mb-10 max-w-xl mx-auto">
              Talk to our team about getting your Customer Reactivation Manager
              configured and connected. We\u2019ll guide you through every step.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-gold">
                Talk to Us
              </Link>
              <Link href="/platform" className="btn-outline">
                Explore Platform Features
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
