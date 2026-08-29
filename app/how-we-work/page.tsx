import { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'How We Work — Our Business Growth Methodology',
  description:
    'Learn how Marketing4Effect helps established Nigerian businesses grow with AI, WhatsApp, and smart automation. Marketing, operations, and finances — three connected packages that compound results over time.',
}

/* ------------------------------------------------------------------ */
/* JSON-LD Schema Data                                                 */
/* ------------------------------------------------------------------ */

const howWeWorkSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How Marketing4Effect Helps Nigerian Businesses Grow With Technology',
    description:
      'A three-step methodology that uses AI, WhatsApp, and smart automation to help established Nigerian businesses acquire customers, keep them, and grow revenue.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Reactivate Existing Customers',
        text: 'Start with your existing customer database. Set up invoicing, debt tracking, and customer management. Reactivate dormant relationships, collect structured proof, and build referral systems. Generates immediate revenue from customers who already trust you.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Build Digital Infrastructure',
        text: 'Using revenue and proof from reactivation, build complete brand identity, conversion-engineered website, support desk, inventory management, lead capture, and automated nurture sequences.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Install Your Revenue System',
        text: 'With proof, infrastructure, and revenue in place, we install a 5-stage automated system with sales pipelines, operational tracking, and business intelligence. It attracts new prospects, captures them into WhatsApp, nurtures with AI-powered messages, closes sales, and turns buyers into referrers — while tracking your finances, inventory, and operations in one place.',
      },
    ],
  },
  {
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
        name: 'How We Work',
        item: 'https://marketing4effect.vercel.app/how-we-work',
      },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const problems = [
  {
    title: 'The Acquisition Trap',
    description:
      'Most businesses spend 100% of their marketing budget acquiring new customers while ignoring the goldmine sitting in their existing database.',
    icon: (
      <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    title: 'The Campaign Treadmill',
    description:
      'Traditional approaches mean running campaign after campaign. When the budget stops, the leads stop. There’s no compounding effect.',
    icon: (
      <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
      </svg>
    ),
  },
  {
    title: 'The Proof Gap',
    description:
      'Without systematic collection of reviews, testimonials, and referrals, every new customer acquisition starts from zero trust.',
    icon: (
      <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
  },
]

const steps = [
  {
    number: '01',
    title: 'Reactivate',
    description:
      'We start with your existing customers and your daily operations. We set up your Business Growth Engine with invoicing, debt tracking, and customer management, then reactivate dormant relationships, collect structured proof (reviews, testimonials), and build a referral system. This generates immediate revenue — no new advertising needed — while your operations start running on proper systems from day one.',
  },
  {
    number: '02',
    title: 'Build',
    description:
      'Using revenue and proof from Step 1, we build your complete digital infrastructure: brand identity, conversion-engineered website, support desk for customer issues, inventory management, lead capture systems, and automated nurture sequences. Every element is designed to convert attention into revenue while strengthening your operations.',
  },
  {
    number: '03',
    title: 'Grow',
    description:
      'With proof, infrastructure, and revenue in place, we install a 5-stage automated revenue system with sales pipelines and operational tracking. It attracts new prospects through targeted ads, captures them into your WhatsApp CRM, nurtures them with AI-powered messages, closes sales through your pipeline, and turns happy buyers into referrers — with business intelligence reports covering campaigns, revenue, debts, and inventory.',
  },
]

const packages = [
  {
    name: 'Package 1: Customer Reactivation',
    price: '₦2,000,000',
    description: 'Set up your Business Growth Engine with invoicing and debt tracking, then turn your existing database into immediate revenue.',
    href: '/packages/customer-reactivation',
  },
  {
    name: 'Package 2: Online Presence',
    price: '₦3,500,000',
    description: 'Complete brand identity, conversion-engineered website, support desk, and inventory management.',
    href: '/packages/online-presence',
  },
  {
    name: 'Package 3: Growth Engine',
    price: '₦5,000,000',
    description: 'Sales pipelines, operational tracking, and targeted campaigns powered by proof and revenue from Packages 1 and 2.',
    href: '/packages/growth-engine',
  },
]

const principles = [
  {
    title: 'Start With Trust',
    description: 'Existing customers already trust you. Reactivating them is 5-10x cheaper than acquiring new ones.',
    icon: (
      <svg className="w-6 h-6 text-accent-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Proof Before Promotion',
    description: 'We collect reviews, testimonials, and success stories before running ads. Real proof converts better than any creative.',
    icon: (
      <svg className="w-6 h-6 text-accent-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    title: 'Revenue Funds Growth',
    description: 'Package 1 revenue helps fund Package 2 and 3. Your marketing investment starts paying for itself immediately.',
    icon: (
      <svg className="w-6 h-6 text-accent-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: 'Compound, Don’t Campaign',
    description: 'Each cycle of the loop makes the next one stronger. More proof, more referrals, lower acquisition costs.',
    icon: (
      <svg className="w-6 h-6 text-accent-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
]

/* ------------------------------------------------------------------ */
/* Page Component                                                      */
/* ------------------------------------------------------------------ */

export default function HowWeWorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howWeWorkSchema) }}
      />

      {/* ============================================================ */}
      {/* HERO                                                         */}
      {/* ============================================================ */}
      <section className="section-dark pt-32 pb-20 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              Our Methodology
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              A System That{' '}
              <span className="gradient-text-light">Compounds</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mx-auto">
              Most businesses spend money on marketing that stops working the
              moment they stop paying. We build technology-powered
              systems where every satisfied customer funds the acquisition of the
              next one. Here’s exactly how it works.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE PROBLEM                                                  */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                The Challenge
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Why Traditional Marketing{' '}
                <span className="gradient-text">Leaks Money</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {problems.map((problem, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-2 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6">
                    {problem.icon}
                  </div>
                  <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900">
                    {problem.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-600">
                    {problem.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE COMPOUNDING GROWTH LOOP                                    */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Our Approach
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
                The Compounding{' '}
                <span className="gradient-text-light">Marketing Loop</span>
              </h2>
              <p className="text-lg leading-relaxed text-neutral-300 max-w-2xl mx-auto">
                Our methodology connects three systems into one loop. Each system
                feeds the next, creating compounding returns over time.
              </p>
            </div>
          </ScrollReveal>

          {/* Vertical Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-accent-500/60 via-primary-500/60 to-secondary-500/60 hidden md:block" />

            <div className="space-y-12">
              {steps.map((step, i) => (
                <ScrollReveal key={i} delay={i * 150}>
                  <div className="flex gap-6 md:gap-10">
                    {/* Step number */}
                    <div className="flex-shrink-0 relative z-10">
                      <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-accent-500/20 to-primary-500/20 border border-accent-500/30 flex items-center justify-center">
                        <span className="text-2xl md:text-3xl font-bold font-heading gradient-text-light">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    {/* Step content */}
                    <div className="pt-2 md:pt-4">
                      <h3 className="text-2xl md:text-3xl font-bold font-heading text-white mb-4">
                        {step.title}
                      </h3>
                      <p className="text-base md:text-lg leading-relaxed text-neutral-300">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Loop callout */}
          <ScrollReveal>
            <div className="mt-16 rounded-2xl p-8 bg-white/5 border border-white/10 text-center">
              <p className="text-lg md:text-xl leading-relaxed text-neutral-200">
                <span className="font-semibold text-white">And then it loops.</span>{' '}
                New customers from Step 3 enter Step 1’s reactivation and referral
                system, generating more proof and revenue that funds more growth.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE THREE ENGAGEMENTS                                        */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                The Packages
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Three Engagements,{' '}
                <span className="gradient-text">One System</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <Link href={pkg.href} className="block h-full">
                  <div className="rounded-2xl p-8 h-full bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-2 transition-all duration-300 group">
                    <div className="text-sm font-semibold text-accent-700 mb-2">
                      {pkg.price}
                    </div>
                    <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900 group-hover:text-primary-500 transition-colors">
                      {pkg.name}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-600 mb-6">
                      {pkg.description}
                    </p>
                    <span className="text-sm font-medium text-primary-500 group-hover:text-primary-600 transition-colors inline-flex items-center gap-1">
                      Learn more
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-12">
              <p className="text-lg text-neutral-600 mb-6">
                Or get everything in the{' '}
                <Link href="/pricing" className="font-semibold text-primary-500 hover:text-primary-600 underline underline-offset-4">
                  Complete Programme for ₦9,000,000
                </Link>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* WHAT MAKES IT WORK                                           */}
      {/* ============================================================ */}
      {/* TECHNOLOGY BEHIND IT — Our CRM Platform (Light)                */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28 border-t border-neutral-100">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-700 text-xs uppercase tracking-[3px] font-medium mb-6">
                The Technology Behind It
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Powered by the{' '}
                <span className="gradient-text">Business Growth Engine</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600 max-w-2xl mx-auto mt-6">
                We did not rent a CRM (Customer Relationship Management) platform — we built one.
                The Business Growth Engine is a WhatsApp-first platform with Artificial Intelligence
                automation, designed specifically for how Nigerian businesses actually operate.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'WhatsApp-First Design',
                description:
                  'Every feature is built around WhatsApp — the channel Nigerian customers actually use. Unified inbox, quick replies, media sharing, and team collaboration.',
              },
              {
                title: 'AI That Understands Pidgin',
                description:
                  'Our chatbot speaks the language your customers use — including Nigerian Pidgin English. It handles enquiries around the clock and escalates to your team when needed.',
              },
              {
                title: '14 Campaign Templates',
                description:
                  'Win-back campaigns, birthday messages, abandoned cart recovery, and more. Each template is pre-built with proven messaging — just customise and launch.',
              },
              {
                title: 'Smart Contact Import',
                description:
                  'Send contacts via WhatsApp, take a photo of your customer notebook, upload a spreadsheet, or paste a Google Sheets link. Import up to 100,000 contacts per day.',
              },
              {
                title: 'Ban Protection Engine',
                description:
                  'Automatic message rate limiting, quality score monitoring, and warm-up sequences keep your WhatsApp number safe with 7 built-in safety rules.',
              },
              {
                title: 'Real-Time Analytics',
                description:
                  'Track campaign performance, customer engagement, and revenue attribution. RFM (Recency, Frequency, Monetary) scoring helps you focus on your best customers.',
              },
            ].map((feature, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="rounded-2xl p-6 h-full bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-1 transition-all duration-300">
                  <h3 className="text-lg font-semibold font-heading text-neutral-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-10">
              <p className="text-sm text-neutral-600 mb-4">
                Every M4E client gets full CRM access as part of their package.
              </p>
              <Link href="/platform" className="btn-gold">
                Explore the Platform
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Key Principles
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Why This{' '}
                <span className="gradient-text-light">Works</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {principles.map((principle, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center mb-6">
                    {principle.icon}
                  </div>
                  <h3 className="text-xl font-semibold font-heading mb-4 text-white">
                    {principle.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-400">
                    {principle.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CTA                                                          */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28 bg-gradient-to-b from-indigo-950 to-neutral-950">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              Ready to Build Your{' '}
              <span className="gradient-text-light">Growth System?</span>
            </h2>
            <p className="text-lg leading-relaxed text-neutral-300 mb-10 max-w-xl mx-auto">
              Book a free 30-minute business technology review. We’ll map out exactly how the
              technology-powered loop would work for your specific business.
            </p>
            <Link href="/book" className="btn-gold">
              Get Your Free Business Technology Review
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
