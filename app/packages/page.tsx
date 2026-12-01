import type { Metadata } from 'next'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const c = content.packages

export const metadata: Metadata = {
  title: 'Marketing Packages — Customer Reactivation, Online Presence & Growth Engine',
  description:
    'Three structured marketing packages for Nigerian businesses: Customer Reactivation to unlock dormant revenue, Online Presence to build your digital foundation, and Growth Engine for automated lead generation. Starting at \u20a62,000,000.',
}

/* ------------------------------------------------------------------ */
/*  Static data for new sections (not in content.ts yet)               */
/* ------------------------------------------------------------------ */

const journeySteps = [
  {
    step: '01',
    title: 'Book a Business Technology Review',
    description:
      'A free, no-obligation conversation where we audit your current operations — WhatsApp usage, customer database, payment tracking, and growth bottlenecks. You walk away with a clear picture of where you\u2019re losing money, whether you work with us or not.',
    duration: '45-60 minutes',
  },
  {
    step: '02',
    title: 'Receive Your Custom Growth Plan',
    description:
      'Based on the review, we build a tailored plan showing exactly which package addresses your most urgent revenue leakage, what results to expect, and the timeline. No generic proposals \u2014 every recommendation is specific to your business.',
    duration: 'Within 5 business days',
  },
  {
    step: '03',
    title: 'We Build and Launch Your Systems',
    description:
      'Our team handles everything \u2014 setup, configuration, data migration, and integration. You don\u2019t need a technical team. We work alongside your existing staff, training them as we go so the systems become part of how your business operates.',
    duration: '4-8 weeks per package',
  },
  {
    step: '04',
    title: 'Measure, Optimise, Compound',
    description:
      'Every package includes monthly performance reporting. We track what\u2019s working, fix what isn\u2019t, and continuously optimise. The goal isn\u2019t just to set up systems \u2014 it\u2019s to make them compound, so each month is better than the last.',
    duration: 'Ongoing',
  },
]

const comparisonRows = [
  {
    feature: 'Customer database audit and consolidation',
    diy: 'You export contacts from phones, spreadsheets, and notebooks manually',
    managed: 'We audit all sources, deduplicate, enrich, and import into a unified CRM',
  },
  {
    feature: 'WhatsApp operations setup',
    diy: 'You configure WhatsApp Business and quick replies yourself',
    managed: 'We set up WhatsApp Business API with automated workflows, routing, and analytics',
  },
  {
    feature: 'Customer reactivation campaigns',
    diy: 'You write and send messages to dormant customers one by one',
    managed: 'We design segmented campaigns with personalised sequences across WhatsApp and email',
  },
  {
    feature: 'Website and digital presence',
    diy: 'You use a website builder or hire a freelancer',
    managed: 'We build a conversion-engineered site backed by market research and brand strategy',
  },
  {
    feature: 'Payment tracking and follow-up',
    diy: 'You track payments in a spreadsheet and follow up manually',
    managed: 'Automated invoice system with debt tracking and intelligent follow-up sequences',
  },
  {
    feature: 'Performance reporting',
    diy: 'You check metrics across multiple platforms when you remember to',
    managed: 'Monthly reports delivered to your WhatsApp with actionable insights and recommendations',
  },
  {
    feature: 'Ongoing optimisation',
    diy: 'You learn as you go, adjusting when something clearly isn\u2019t working',
    managed: 'Continuous data-driven optimisation with quarterly strategic reviews',
  },
  {
    feature: 'Time investment from you',
    diy: '15-25 hours per week',
    managed: '2-3 hours per month (review meetings and approvals)',
  },
]

const faqs = [
  {
    q: 'Do I need to start with Package 1?',
    a: 'No \u2014 each package stands on its own. However, starting with Customer Reactivation means you generate revenue from your existing database before spending on anything else. That revenue often funds the subsequent packages. Most businesses find this sequence makes the most financial sense.',
  },
  {
    q: 'What\u2019s the typical ROI timeline?',
    a: 'Package 1 (Customer Reactivation) typically shows measurable revenue within the first 30 days as dormant customers respond to reactivation campaigns. Package 2 results build over 60-90 days as your digital presence starts attracting organic traffic. Package 3 generates leads from day one of campaign launch, with optimisation improving results monthly.',
  },
  {
    q: 'Do I need a technical team to use these systems?',
    a: 'No. We build, configure, and manage everything. Your team receives training on the day-to-day tools they\u2019ll use \u2014 primarily WhatsApp and a simple dashboard. If something breaks or needs adjustment, that\u2019s our responsibility.',
  },
  {
    q: 'What happens after the package is delivered?',
    a: 'Every package includes a handover period where we ensure your team is comfortable with the systems. For ongoing management and optimisation, we offer monthly retainer arrangements. But the systems are yours \u2014 if you choose to manage them independently, you can.',
  },
  {
    q: 'How is this different from hiring a marketing agency?',
    a: 'Most marketing agencies focus on one thing: getting attention through ads and content. They don\u2019t touch your operations, customer data, payment tracking, or retention systems. We start with what you already have \u2014 your existing customers \u2014 and build systems that make every part of your business work together. The marketing comes after the foundation is solid.',
  },
  {
    q: 'What if I\u2019m not sure which package I need?',
    a: 'That\u2019s exactly what the Business Technology Review is for. It\u2019s free, takes about 45 minutes, and gives you a clear picture of where your business is losing money and which package addresses the most urgent gap. No commitment required.',
  },
  {
    q: 'Can I see the pricing before booking a review?',
    a: 'Absolutely. Our pricing is transparent: Package 1 starts at \u20a62,000,000, Package 2 at \u20a63,500,000, and Package 3 at \u20a65,000,000. The complete programme (all three) is \u20a69,000,000. Visit our pricing page for full details.',
  },
  {
    q: 'What industries do you work with?',
    a: 'We work with established Nigerian businesses across retail, real estate, hospitality, professional services, healthcare, education, and e-commerce. Our systems are industry-agnostic at the core, but we customise workflows, templates, and strategies for each industry\u2019s specific patterns.',
  },
]

const proofPoints = [
  {
    metric: '52+',
    label: 'Capabilities',
    description: 'Built into the Business Growth Engine across customer management, operations, and growth',
  },
  {
    metric: '16',
    label: 'Integrated Subsystems',
    description: 'From WhatsApp CRM to invoicing, inventory, support desk, and business intelligence',
  },
  {
    metric: '3',
    label: 'Sequential Packages',
    description: 'Each one generates revenue that funds the next \u2014 designed to compound, not just spend',
  },
  {
    metric: '\u20a60',
    label: 'Ad Spend in Package 1',
    description: 'Customer Reactivation generates revenue from your existing database before any advertising',
  },
]

export default function PackagesPage() {
  return (
    <>
      {/* ================================================================ */}
      {/* HERO \u2014 Pain-first, transformation-oriented                       */}
      {/* ================================================================ */}
      <section className="section-dark pt-40 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              {c.hero.badge}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              {c.hero.headline}{' '}
              <span className="gradient-text-light">{c.hero.headlineHighlight}</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-3xl mx-auto mb-8">
              {c.hero.description}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/audit" className="btn-gold">
                Get Your Free Business Technology Review
              </Link>
              <Link href="/pricing" className="btn-outline">
                View Pricing
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PROOF POINTS \u2014 Numbers that build credibility                    */}
      {/* ================================================================ */}
      <section className="section-light py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {proofPoints.map((point, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold font-heading text-primary-900 mb-2">
                    {point.metric}
                  </div>
                  <div className="text-sm font-semibold text-accent-700 uppercase tracking-wider mb-2">
                    {point.label}
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SERVICE PHASES \u2014 Alternating light/dark with deliverables        */}
      {/* ================================================================ */}
      {c.phases.map((phase, i) => {
        const isDark = i % 2 === 1
        return (
          <section
            key={i}
            id={`phase-${i + 1}`}
            className={`py-20 md:py-28 ${isDark ? 'section-dark' : 'section-light'}`}
          >
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                {/* Left: Phase info */}
                <ScrollReveal animation={i % 2 === 0 ? 'fade-left' : 'fade-right'}>
                  <div>
                    <span
                      className={`text-8xl font-heading font-bold ${
                        isDark ? 'text-white/5' : 'text-neutral-900/5'
                      } leading-none block mb-4`}
                    >
                      {phase.number}
                    </span>
                    <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-3 block">
                      {phase.subtitle}
                    </span>
                    <h2
                      className={`text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6 ${
                        isDark ? 'text-white' : 'text-neutral-900'
                      }`}
                    >
                      {phase.title}
                    </h2>
                    <p
                      className={`text-base md:text-lg leading-relaxed mb-8 ${
                        isDark ? 'text-neutral-400' : 'text-neutral-600'
                      }`}
                    >
                      {phase.description}
                    </p>
                    <Link
                      href={`/pricing#pricing-cards`}
                      className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                        isDark
                          ? 'text-accent-500 hover:text-accent-400'
                          : 'text-primary-500 hover:text-primary-600'
                      }`}
                    >
                      {phase.pricingLink}
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </ScrollReveal>

                {/* Right: Deliverables */}
                <ScrollReveal animation={i % 2 === 0 ? 'fade-right' : 'fade-left'} delay={150}>
                  <div
                    className={`rounded-2xl p-8 ${
                      isDark
                        ? 'bg-white/5 border border-white/10'
                        : 'bg-white border border-neutral-200/60 shadow-premium'
                    }`}
                  >
                    <h3
                      className={`text-lg font-semibold mb-6 ${
                        isDark ? 'text-white' : 'text-neutral-900'
                      }`}
                    >
                      {phase.whatYouGet}
                    </h3>
                    <ul className="space-y-4">
                      {phase.deliverables.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4.5 12.75l6 6 9-13.5"
                            />
                          </svg>
                          <span
                            className={`text-sm leading-relaxed ${
                              isDark ? 'text-neutral-300' : 'text-neutral-600'
                            }`}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        )
      })}

      {/* ================================================================ */}
      {/* HOW IT WORKS \u2014 Timeline                                          */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-4">
                The Process
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
                How It Works
              </h2>
              <p className="text-base md:text-lg text-neutral-400 max-w-2xl mx-auto">
                From first conversation to compounding results \u2014 here\u2019s what the journey looks like.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {journeySteps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 h-full">
                  <div className="flex items-start gap-4">
                    <span className="text-4xl font-heading font-bold text-accent-500/30 leading-none flex-shrink-0">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                        {step.description}
                      </p>
                      <span className="inline-block text-xs font-medium text-accent-500 bg-accent-500/10 px-3 py-1 rounded-full">
                        {step.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* DIY vs MANAGED \u2014 Comparison table                               */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-700 text-xs uppercase tracking-[3px] font-medium mb-4">
                Compare Your Options
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-neutral-900 mb-4">
                Doing It Yourself vs. Having It Done For You
              </h2>
              <p className="text-base md:text-lg text-neutral-600 max-w-2xl mx-auto">
                Both paths can work. Here\u2019s an honest look at what each involves so you can decide which fits your business.
              </p>
            </div>
          </ScrollReveal>

          {/* Desktop table */}
          <ScrollReveal>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-neutral-500 uppercase tracking-wider border-b-2 border-neutral-200 w-1/4">
                      Capability
                    </th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-neutral-500 uppercase tracking-wider border-b-2 border-neutral-200 w-[37.5%]">
                      DIY / Self-Service
                    </th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-accent-700 uppercase tracking-wider border-b-2 border-accent-500/30 w-[37.5%] bg-accent-500/5">
                      M4E Managed Service
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-neutral-50'}>
                      <td className="py-4 px-6 text-sm font-semibold text-neutral-900 border-b border-neutral-100">
                        {row.feature}
                      </td>
                      <td className="py-4 px-6 text-sm text-neutral-600 border-b border-neutral-100">
                        {row.diy}
                      </td>
                      <td className="py-4 px-6 text-sm text-neutral-700 border-b border-neutral-100 bg-accent-500/5 font-medium">
                        {row.managed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>

          {/* Mobile cards */}
          <div className="md:hidden space-y-6">
            {comparisonRows.map((row, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                  <div className="px-5 py-3 bg-neutral-50 border-b border-neutral-200">
                    <h4 className="text-sm font-semibold text-neutral-900">{row.feature}</h4>
                  </div>
                  <div className="px-5 py-4 space-y-4">
                    <div>
                      <span className="text-xs font-medium text-neutral-400 uppercase tracking-wider">DIY</span>
                      <p className="text-sm text-neutral-600 mt-1">{row.diy}</p>
                    </div>
                    <div className="pt-3 border-t border-neutral-100">
                      <span className="text-xs font-medium text-accent-700 uppercase tracking-wider">M4E Managed</span>
                      <p className="text-sm text-neutral-700 font-medium mt-1">{row.managed}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={200}>
            <div className="mt-12 text-center">
              <p className="text-sm text-neutral-500 mb-6">
                Not sure which path is right for you? The Business Technology Review will help you decide.
              </p>
              <Link href="/audit" className="btn-gold">
                Book Your Free Review
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SOCIAL PROOF \u2014 Conservative framing, real capabilities          */}
      {/* ================================================================ */}
      <section className="bg-primary-900 py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-white mb-4">
                Built for Nigerian Businesses, by People Who Understand Nigerian Business
              </h2>
              <p className="text-base text-neutral-400 max-w-2xl mx-auto">
                We didn\u2019t build a generic platform and add a naira sign. Every system, workflow, and automation is designed around how Nigerian businesses actually operate \u2014 WhatsApp-first, voice-note heavy, relationship-driven.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'WhatsApp-Native Operations',
                description:
                  'Your customers are on WhatsApp. Your staff are on WhatsApp. We build systems that work where your business already lives \u2014 not in some separate app nobody opens.',
                icon: 'M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z',
              },
              {
                title: 'Pidgin-Aware Intelligence',
                description:
                  '\u201CAbeg, I wan order that thing wey I buy last month\u201D \u2014 our AI understands this. Most platforms don\u2019t. We built language intelligence that works with how Nigerians actually communicate.',
                icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z',
              },
              {
                title: 'Revenue Before Ad Spend',
                description:
                  'Most agencies start by asking for ad budget. We start by finding revenue in your existing customer database. Package 1 typically generates returns before you spend a single naira on advertising.',
                icon: 'M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z',
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 h-full">
                  <svg
                    className="w-8 h-8 text-accent-500 mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FAQ \u2014 Address package buyer concerns                            */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-700 text-xs uppercase tracking-[3px] font-medium mb-4">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-neutral-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-base md:text-lg text-neutral-600 max-w-2xl mx-auto">
                Honest answers to the questions business owners ask before engaging us.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <details className="group bg-white rounded-xl border border-neutral-200 overflow-hidden">
                  <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-left">
                    <span className="font-semibold text-neutral-900 pr-4">{faq.q}</span>
                    <svg
                      className="w-5 h-5 text-neutral-400 flex-shrink-0 transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-5">
                    <p className="text-sm text-neutral-600 leading-relaxed">{faq.a}</p>
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FINAL CTA \u2014 Strong, clear                                       */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121228] via-primary-900 to-[#121228]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              {c.cta.headline}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-4">
              {c.cta.description}
            </p>
            <p className="text-sm text-neutral-500 mb-10">
              Free. No commitment. You\u2019ll walk away with actionable insights regardless of whether you work with us.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/audit" className="btn-gold">
                {c.cta.ctaPrimary}
              </Link>
              <Link href="/pricing" className="btn-outline">
                {c.cta.ctaSecondary}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
