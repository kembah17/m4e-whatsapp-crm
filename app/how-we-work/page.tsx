import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'How We Work — Your Client Journey With Marketing4Effect',
  description:
    'From first conversation to compounding growth. See exactly what happens at each stage when you work with Marketing4Effect — timelines, deliverables, and what to expect.',
}

const howWeWorkSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How Marketing4Effect Works With Nigerian Businesses',
    description:
      'A step-by-step client journey from initial business review through reactivation, infrastructure, and growth system installation.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Free Business Technology Review',
        text: 'A 30-minute conversation to understand your business, customers, and goals. We assess your existing customer database, current operations, and growth potential.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Platform Setup and Customer Reactivation',
        text: 'We set up your Business Growth Engine with invoicing, debt tracking, and customer management, then reactivate dormant customer relationships via WhatsApp and email.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Digital Infrastructure and Brand Building',
        text: 'Build your complete digital presence including brand identity, conversion-engineered website, support desk, inventory management, and lead capture systems.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Growth System Installation',
        text: 'Install automated sales pipelines, operational tracking, targeted campaigns, and business intelligence reporting that compounds results over time.',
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
        item: 'https://marketing4effect.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'How We Work',
        item: 'https://marketing4effect.com/how-we-work',
      },
    ],
  },
]

const journeySteps = [
  {
    number: '01',
    title: 'Free Business Technology Review',
    timeline: '30 minutes',
    description:
      'We start with a conversation — not a sales pitch. We want to understand your business: how many customers you have, how you currently reach them, what tools you use, and where things feel stuck. By the end, you will know exactly what is possible and what it would cost.',
    deliverables: [
      'Honest assessment of your growth potential',
      'Recommended package based on your situation',
      'Clear pricing with no hidden costs',
      'No obligation — the review itself is valuable',
    ],
  },
  {
    number: '02',
    title: 'Platform Setup & Onboarding',
    timeline: 'Week 1–2',
    description:
      'We set up your Business Growth Engine — your own CRM platform with invoicing, debt tracking, customer management, and WhatsApp integration. We import your existing customer data (from spreadsheets, notebooks, or even photos of your records) and configure everything for your industry.',
    deliverables: [
      'Your Business Growth Engine account, fully configured',
      'Customer database imported and cleaned',
      'WhatsApp Business API connected',
      'Invoicing and debt tracking ready to use',
      'Team training on the platform',
    ],
  },
  {
    number: '03',
    title: 'Customer Reactivation',
    timeline: 'Weeks 2–6',
    description:
      'Using your imported customer database, we launch personalised reactivation campaigns via WhatsApp and email. Dormant customers receive tailored messages based on their purchase history. This generates revenue before any advertising spend — from people who already know and trust your business.',
    deliverables: [
      'Personalised reactivation campaigns launched',
      'Satisfaction screening before review requests',
      'Structured collection of reviews and testimonials',
      'Referral system activated',
      'Revenue from reactivated customers',
    ],
  },
  {
    number: '04',
    title: 'Digital Infrastructure',
    timeline: 'Weeks 4–10',
    description:
      'While reactivation generates revenue and proof, we build your complete digital presence. Brand identity, conversion-engineered website, support desk for customer issues, inventory management, and automated lead capture. Every element is designed to work together.',
    deliverables: [
      'Complete brand identity (logo, colours, guidelines)',
      'Conversion-engineered website',
      'Support desk for customer issues',
      'Inventory tracking system',
      'Lead capture and nurture sequences',
    ],
  },
  {
    number: '05',
    title: 'Growth System Installation',
    timeline: 'Weeks 8–14',
    description:
      'With proof, infrastructure, and revenue in place, we install your automated growth system. Sales pipelines track every opportunity. Targeted campaigns use real customer proof to attract new buyers. AI-powered WhatsApp conversations handle enquiries around the clock. Business intelligence reports show you everything in one place.',
    deliverables: [
      'Automated 5-stage sales pipeline',
      'Targeted ad campaigns with real customer proof',
      'AI chatbot handling WhatsApp enquiries',
      'Operational tracking across your business',
      'Wide-breadth analytics dashboard — intelligence from conversations, voice notes, payments, inventory, trust scores, and sentiment',
    ],
  },
  {
    number: '06',
    title: 'Ongoing Support & Optimisation',
    timeline: 'Continuous',
    description:
      'Your system is live, but we do not disappear. We monitor performance, optimise campaigns, and help you get the most from your platform. As your business grows, we adjust the system to match. You also have direct access to your Business Growth Engine for day-to-day operations.',
    deliverables: [
      'Regular performance reviews',
      'Campaign optimisation based on data',
      'Platform updates and new features',
      'Direct support when you need it',
      'Quarterly business growth reports',
    ],
  },
]

const whatYouGet = [
  {
    title: 'One Platform for Everything',
    description:
      'Marketing, operations, finances, and customer management — all in one place. No juggling between five different tools.',
  },
  {
    title: 'WhatsApp at the Centre',
    description:
      'Built for how Nigerian businesses actually communicate. Send invoices, run campaigns, handle support, and close sales — all through WhatsApp.',
  },
  {
    title: 'AI That Understands Your Customers',
    description:
      'Pidgin-aware sentiment analysis, voice note transcription, and smart automation that works with Nigerian communication patterns.',
  },
  {
    title: 'Revenue Before Ad Spend',
    description:
      'We start by reactivating your existing customers. The revenue from reactivation helps fund everything that follows.',
  },
  {
    title: 'Transparent Pricing',
    description:
      'You know exactly what each package costs and what it includes. No hidden fees, no surprise charges, no scope creep.',
  },
  {
    title: 'Your Data, Your Platform',
    description:
      'You own your customer data and have full access to your Business Growth Engine. If you ever leave, your data goes with you.',
  },
]

export default function HowWeWorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howWeWorkSchema) }}
      />

      {/* HERO */}
      <section className="section-dark pt-40 pb-20 md:pb-28 md:pt-32 relative overflow-hidden">
        {/* Hero background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/website-active/how-we-work.jpg"
            alt="Business professionals collaborating in Lagos, Nigeria"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#121228]/60 via-[#121228]/90 to-[#121228]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              Our Process
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              Here's Exactly What{' '}
              <span className="gradient-text-light">Happens Next</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mx-auto mb-4">
              No vague promises. No confusing jargon. Just a clear, step-by-step
              journey from where you are now to a business that grows
              systematically.
            </p>
            <p className="text-sm text-neutral-400">
              Want to understand <em>why</em> this approach works?{' '}
              <Link href="/growth-methodology" className="text-accent-500 hover:text-accent-400 underline underline-offset-4 transition-colors">
                Read our philosophy
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* CLIENT JOURNEY TIMELINE */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Your Journey
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Six Steps to{' '}
                <span className="gradient-text-light">Compounding Growth</span>
              </h2>
            </div>
          </ScrollReveal>

          {/* Vertical Timeline */}
          <div className="relative">
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-accent-500/60 via-primary-500/60 to-secondary-500/60 hidden md:block" />

            <div className="space-y-16">
              {journeySteps.map((step, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="flex gap-6 md:gap-10">
                    <div className="flex-shrink-0 relative z-10">
                      <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-accent-500/20 to-primary-500/20 border border-accent-500/30 flex items-center justify-center">
                        <span className="text-2xl md:text-3xl font-bold font-heading gradient-text-light">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    <div className="pt-1 md:pt-3 flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="text-2xl md:text-3xl font-bold font-heading text-white">
                          {step.title}
                        </h3>
                        <span className="inline-block px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs font-medium">
                          {step.timeline}
                        </span>
                      </div>
                      <p className="text-base md:text-lg leading-relaxed text-neutral-300 mb-5">
                        {step.description}
                      </p>
                      <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                        <p className="text-xs uppercase tracking-[2px] font-medium text-accent-500 mb-3">
                          What You Get
                        </p>
                        <ul className="space-y-2">
                          {step.deliverables.map((d, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-neutral-300">
                              <svg className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                What Makes This Different
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Built for How Nigerian{' '}
                <span className="gradient-text">Businesses Actually Work</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whatYouGet.map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="rounded-2xl p-8 h-full bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-1 transition-all duration-300">
                  <h3 className="text-lg font-semibold font-heading mb-3 text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES OVERVIEW */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Choose Your Starting Point
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Three Packages,{' '}
                <span className="gradient-text-light">One System</span>
              </h2>
              <p className="text-lg leading-relaxed text-neutral-300 max-w-2xl mx-auto mt-6">
                Each package builds on the previous one. Start where it makes sense for your business.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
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
            ].map((pkg, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <Link href={pkg.href} className="block h-full">
                  <div className="rounded-2xl p-8 h-full bg-white/5 border border-white/10 hover:border-accent-500/30 transition-all duration-300 group">
                    <div className="text-sm font-semibold text-accent-500 mb-2">
                      {pkg.price}
                    </div>
                    <h3 className="text-xl font-semibold font-heading mb-4 text-white group-hover:text-accent-400 transition-colors">
                      {pkg.name}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-400 mb-6">
                      {pkg.description}
                    </p>
                    <span className="text-sm font-medium text-accent-500 group-hover:text-accent-400 transition-colors inline-flex items-center gap-1">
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
              <p className="text-lg text-neutral-400 mb-2">
                Or get everything in the{' '}
                <Link href="/pricing" className="font-semibold text-accent-500 hover:text-accent-400 underline underline-offset-4">
                  Complete Programme for ₦9,000,000
                </Link>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-20 md:py-28 bg-gradient-to-b from-indigo-950 to-neutral-950">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              Ready to Start{' '}
              <span className="gradient-text-light">Your Journey?</span>
            </h2>
            <p className="text-lg leading-relaxed text-neutral-300 mb-10 max-w-xl mx-auto">
              Book a free 30-minute business technology review. We will map out
              exactly how this process would work for your specific business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/audit" className="btn-gold">
                Get Your Free Business Technology Review
              </Link>
              <Link
                href="/growth-methodology"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-white/20 text-white font-semibold hover:bg-white/5 transition-all duration-300"
              >
                Read Our Philosophy
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
