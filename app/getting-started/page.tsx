import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Getting Started — Your Growth Journey Starts Here',
  description:
    'Three steps to transform your business: Take a free WhatsApp audit, book a business technology review, and prepare for onboarding. See your 10-day timeline and what to expect.',
  openGraph: {
    title: 'Getting Started with Marketing4Effect',
    description:
      'Your growth journey in three steps: Audit, Review, Onboard. Discover what WhatsApp is costing you, get a personalised growth plan, and launch in 10 days.',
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
      name: 'Getting Started',
      item: 'https://marketing4effect.vercel.app/getting-started',
    },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Get Started with Marketing4Effect',
  description:
    'A 10-day onboarding process to set up your Business Growth Engine \u2014 invoicing, debt tracking, customer management \u2014 and launch your first reactivation campaign with Marketing4Effect.',
  totalTime: 'P10D',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Welcome & Discovery',
      text: 'Day 1-2: Strategy call, business discovery, access setup, and onboarding kickoff.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Data & Configuration',
      text: 'Day 3-5: Customer database import, CRM setup, invoice and debt book configuration, inventory setup, WhatsApp Business API configuration, and campaign template selection.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Testing & Refinement',
      text: 'Day 6-8: Test messages, chatbot training, campaign flow review, and final adjustments.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Launch',
      text: 'Day 9-10: First campaign goes live, real-time monitoring, and performance tracking begins.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const requirements = [
  {
    title: 'CAC Certificate',
    description: 'Your Corporate Affairs Commission registration certificate. Required for Meta Business Verification.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    title: 'Business Logo',
    description: 'A high-resolution version of your business logo for WhatsApp profile and campaign materials.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
      </svg>
    ),
  },
  {
    title: 'Phone Number',
    description: 'A dedicated business phone number for WhatsApp Business API. You can use your existing number or we provision one.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    title: 'Customer Database',
    description: 'Your existing customer contacts in any format \u2014 spreadsheet, phone contacts, WhatsApp list, or even a photo of your customer notebook.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
  },
  {
    title: 'Product / Service List',
    description: 'A list of your products or services with pricing. This powers your AI chatbot and campaign personalisation.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
  },
  {
    title: 'Business Email',
    description: 'An active business email address for Meta Business Verification and campaign notifications.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
]

const timelineSteps = [
  {
    days: 'Day 1\u20132',
    title: 'Welcome & Discovery',
    description: 'Strategy call, business deep-dive, access setup, and onboarding kickoff. We learn your business inside out.',
    color: 'from-primary-500 to-primary-600',
  },
  {
    days: 'Day 3\u20135',
    title: 'Data & Configuration',
    description: 'Customer database import, CRM setup, invoice system and debt book configuration, inventory tracking setup, WhatsApp Business API configuration, and campaign template selection.',
    color: 'from-secondary-500 to-primary-500',
  },
  {
    days: 'Day 6\u20138',
    title: 'Testing & Refinement',
    description: 'Test messages sent, chatbot trained on your business, invoice templates reviewed, campaign flows tested, and final adjustments made.',
    color: 'from-accent-500 to-secondary-500',
  },
  {
    days: 'Day 9\u201310',
    title: 'Launch',
    description: 'Your first reactivation campaign goes live. Real-time monitoring begins. Your business dashboard \u2014 campaigns, invoices, debts, and customer activity \u2014 is fully activated.',
    color: 'from-green-500 to-accent-500',
  },
]

const m4eHandles = [
  'Meta Business Verification',
  'WhatsApp Business API setup',
  'CRM configuration & branding',
  'Invoice system & debt book setup',
  'Inventory tracking configuration',
  'Campaign template design',
  'AI chatbot training',
  'Database import & cleaning',
  'Message template approval',
  'Ongoing campaign & operations management',
]

const youProvide = [
  'CAC Certificate',
  'Business logo (high-res)',
  'Phone number for WhatsApp',
  'Customer database (any format)',
  'Product/service list with pricing',
  'Business email address',
  'Brand preferences & tone guidance',
  'Approval on campaign messages',
]

/* ------------------------------------------------------------------ */
/* Page Component                                                      */
/* ------------------------------------------------------------------ */

export default function GettingStartedPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, howToSchema]) }}
      />

      {/* ============================================================ */}
      {/* 1. HERO (dark)                                               */}
      {/* ============================================================ */}
      <section className="section-dark pt-40 pb-20 md:pb-28 md:pt-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/stock/getting-started-hero.jpg" alt="Business consultation meeting" fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121228]/80 via-[#121228]/60 to-[#121228]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121228]/90 via-transparent to-[#121228]/20" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              Getting Started
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              Your Growth Journey{' '}
              <span className="gradient-text-light">Starts Here</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mx-auto mb-4">
              Three simple steps to transform how your business operates and grows:
            </p>

            {/* 3-step overview */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-accent-500/20 border border-accent-500/30 flex items-center justify-center text-accent-400 text-sm font-bold">1</span>
                <span className="text-neutral-200 font-medium">Audit</span>
              </div>
              <svg className="hidden sm:block w-6 h-6 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-accent-500/20 border border-accent-500/30 flex items-center justify-center text-accent-400 text-sm font-bold">2</span>
                <span className="text-neutral-200 font-medium">Review</span>
              </div>
              <svg className="hidden sm:block w-6 h-6 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-accent-500/20 border border-accent-500/30 flex items-center justify-center text-accent-400 text-sm font-bold">3</span>
                <span className="text-neutral-200 font-medium">Onboard</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/audit" className="btn-gold">
                Take the Free WhatsApp Audit
              </Link>
              <Link href="/book" className="btn-outline">
                Book a FREE Business Technology Review
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. STEP 1: WhatsApp Audit (light)                            */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">1</span>
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700">Step 1</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900 mb-4">
              Discover What WhatsApp Is{' '}
              <span className="gradient-text">Costing You</span>
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed mb-8 max-w-3xl">
              Our free self-service WhatsApp audit takes less than 3 minutes and reveals exactly where your business is leaking revenue through WhatsApp. No signup required.
            </p>

            <div className="bg-white border border-neutral-200/60 rounded-2xl p-8 shadow-sm mb-8">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 font-heading">The audit checks for 7 types of revenue leakage:</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  'Unanswered messages and missed enquiries',
                  'Lost voice note intelligence',
                  'Scattered customer data across devices',
                  'Manual follow-up failures',
                  'Dormant customer neglect',
                  'Invoice and payment tracking gaps',
                  'Staff departure data loss risk',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-neutral-700">
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-neutral-500 italic mb-6">
              Your audit results will show you exactly where revenue is leaking \u2014 and what to do about it.
            </p>

            <Link href="/audit" className="btn-gold">
              Start Your Free Audit
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. STEP 2: Business Technology Review (dark)                  */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary-500 to-primary-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">2</span>
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500">Step 2</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-4">
              Book a FREE{' '}
              <span className="gradient-text-light">Business Technology Review</span>
            </h2>
            <p className="text-lg text-neutral-300 leading-relaxed mb-8 max-w-3xl">
              A 30-minute consultation where we verify your audit findings, assess your business readiness, and recommend the right package for your situation. No pitch. No pressure. Just strategy.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  icon: '\ud83d\udd0d',
                  title: 'Business Deep-Dive',
                  description: 'We understand your current situation, challenges, and goals.',
                },
                {
                  icon: '\ud83d\uddfa\ufe0f',
                  title: 'Custom Strategy Map',
                  description: 'A tailored roadmap showing how to streamline operations and reactivate dormant customers.',
                },
                {
                  icon: '\ud83d\udcb0',
                  title: 'ROI Projection',
                  description: 'We estimate the revenue hiding in your existing customer database.',
                },
              ].map((card, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300">
                  <span className="text-3xl mb-4 block">{card.icon}</span>
                  <h3 className="text-lg font-bold text-white mb-2 font-heading">{card.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{card.description}</p>
                </div>
              ))}
            </div>

            <p className="text-neutral-400 italic mb-6">
              After your audit, this is where we turn findings into a concrete growth plan for your business.
            </p>

            <Link href="/book" className="btn-gold">
              Book a FREE Business Technology Review
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. STEP 3: Requirements Checklist (light)                    */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-6 justify-center">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-500 to-secondary-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">3</span>
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700">Step 3</span>
            </div>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Prepare for{' '}
                <span className="gradient-text">Onboarding</span>
              </h2>
              <p className="text-lg text-neutral-600 mt-4 max-w-2xl mx-auto">
                Once your review is complete and you choose a package, here is what you will need ready.
                Don&apos;t worry if you don&apos;t have everything polished \u2014 we help you prepare each item during onboarding.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requirements.map((req, i) => (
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
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. Two Paths to Get Connected (dark)                         */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                WhatsApp Number Options
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Choose Your{' '}
                <span className="gradient-text-light">WhatsApp Connection</span>
              </h2>
              <p className="text-lg text-neutral-300 mt-4 max-w-2xl mx-auto">
                Choose the option that works best for your business. Both deliver
                the same powerful WhatsApp Business API capabilities.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-400 mb-6">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-heading">
                  Use Your Own Number
                </h3>
                <p className="text-neutral-400 mb-6 leading-relaxed">
                  Keep your existing business phone number. Your customers already know it,
                  and all your WhatsApp history stays intact with Meta&apos;s Coexistence feature.
                </p>
                <ul className="space-y-3">
                  {[
                    'Customers recognise your number instantly',
                    'Existing WhatsApp Business App keeps working',
                    'Seamless transition \u2014 no disruption',
                    'We handle the API migration for you',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-neutral-300">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
                    Recommended for most businesses
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center text-accent-400 mb-6">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-heading">
                  M4E Provisioned Number
                </h3>
                <p className="text-neutral-400 mb-6 leading-relaxed">
                  We set up a brand-new dedicated business number for your WhatsApp campaigns.
                  Ideal if you want to keep personal and business messaging completely separate.
                </p>
                <ul className="space-y-3">
                  {[
                    'Clean, dedicated business line',
                    'No impact on personal WhatsApp',
                    'Professional from day one',
                    'Full setup handled by M4E team',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-neutral-300">
                      <svg className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <span className="inline-block px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-medium">
                    Great for new businesses
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. 10-Day Timeline (light)                                   */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Onboarding Timeline
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Your{' '}
                <span className="gradient-text">10-Day Onboarding</span> Timeline
              </h2>
              <p className="text-lg text-neutral-600 mt-4 max-w-2xl mx-auto">
                From signup to your first live reactivation campaign in just 10 business days.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-green-500 hidden md:block" />

            <div className="space-y-8">
              {timelineSteps.map((step, i) => (
                <ScrollReveal key={i}>
                  <div className="flex gap-6 md:gap-8 items-start">
                    <div className="flex-shrink-0 relative z-10">
                      <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                        <span className="text-white font-bold text-sm md:text-base">{i + 1}</span>
                      </div>
                    </div>
                    <div className="bg-white border border-neutral-200/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex-1">
                      <span className="text-xs uppercase tracking-[2px] font-medium text-accent-700 mb-1 block">
                        {step.days}
                      </span>
                      <h3 className="text-xl font-bold text-neutral-900 mb-2 font-heading">
                        {step.title}
                      </h3>
                      <p className="text-neutral-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. What We Handle vs What You Provide (dark)                 */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Division of Labour
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                What <span className="gradient-text-light">We Handle</span> vs What{' '}
                <span className="gradient-text-light">You Provide</span>
              </h2>
              <p className="text-lg text-neutral-300 mt-4 max-w-2xl mx-auto">
                We do the heavy lifting. You provide the essentials only you have.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white font-heading">M4E Handles</h3>
                </div>
                <ul className="space-y-3">
                  {m4eHandles.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-neutral-300">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white font-heading">You Provide</h3>
                </div>
                <ul className="space-y-3">
                  {youProvide.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-neutral-300">
                      <svg className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. Data Protection (light)                                   */}
      {/* ============================================================ */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Your Data Is{' '}
                <span className="gradient-text">Protected</span>
              </h2>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-4">
              <div className="shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-600 leading-relaxed mb-2">
                  All customer data you share during onboarding is handled in full compliance with the Nigeria Data Protection Regulation (NDPR) and the Nigeria Data Protection Act 2023. We encrypt your data at rest and in transit, never share it with third parties, and you retain full ownership and portability rights at all times.
                </p>
                <Link href="/privacy" className="text-sm text-accent-600 hover:text-accent-700 font-medium underline underline-offset-2">
                  Read our Privacy Policy &rarr;
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 9. Bottom CTA (dark gradient)                                */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28 bg-gradient-to-b from-indigo-950 to-neutral-950">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              Ready to{' '}
              <span className="gradient-text-light">Start?</span>
            </h2>
            <p className="text-lg leading-relaxed text-neutral-300 mb-10 max-w-xl mx-auto">
              Begin with a free WhatsApp audit to see what is possible, or book a FREE Business Technology Review to get a personalised growth plan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/audit" className="btn-gold">
                Take the Free WhatsApp Audit
              </Link>
              <Link href="/book" className="btn-outline">
                Book a FREE Business Technology Review
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
