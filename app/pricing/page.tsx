import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Transparent pricing for our 4-Phase Revenue System. Start with Phase 1 for $1,700. No lock-in contracts.',
}

const phases = [
  {
    name: 'Phase 1',
    title: 'Positioning & Brand Identity',
    price: '$1,700',
    period: 'one-time',
    duration: '8-12 days',
    description: 'Complete market positioning, competitive analysis, ideal customer profile, brand identity, and channel strategy.',
    features: [
      'Revenue Strategy Brief',
      'Ideal Customer Profile',
      'Competitive Intelligence Report',
      'Brand Identity Package (colors, typography, voice)',
      'Logo Creative Direction',
      'Channel & Keyword Strategy',
      '90-Day Content Calendar',
    ],
    highlight: false,
    cta: 'Start Here',
  },
  {
    name: 'Phase 2',
    title: 'Authority & Conversion Assets',
    price: '$5,000',
    period: 'one-time',
    duration: '10-14 days',
    description: 'Your digital presence built to convert. Authority website, messaging framework, lead capture, and analytics.',
    features: [
      'Authority Website (Next.js or WordPress)',
      'Messaging Framework & Copy',
      'Lead Capture & Qualification System',
      'Client Intake Form',
      'Email Nurture Sequence (4 emails)',
      'GA4 Analytics & Conversion Tracking',
      'Case Study Framework',
    ],
    highlight: true,
    cta: 'Most Popular',
  },
  {
    name: 'Phase 3',
    title: 'Pipeline Activation',
    price: '$2,500',
    period: 'one-time',
    duration: '14-21 days',
    description: 'Turn on the engine. Targeted campaigns driving qualified prospects to your website.',
    features: [
      'LinkedIn Outbound Campaign',
      'Google Search Ads Setup',
      'Content Calendar (3-5 posts/week)',
      'WhatsApp Lead Conversion Channel',
      'Pipeline Tracking Dashboard',
      'First Qualified Conversations in 14 Days',
    ],
    highlight: false,
    cta: 'Activate Pipeline',
  },
  {
    name: 'Phase 4',
    title: 'Optimization & Growth',
    price: '$3,000',
    period: '/month',
    duration: 'Ongoing',
    description: 'Continuous improvement. Each month compounds on the last.',
    features: [
      'Monthly Performance Report (plain English)',
      'A/B Testing Program',
      'Campaign Budget Optimization',
      'Conversion Rate Improvements',
      'New Channel Evaluation',
      'Quarterly Strategy Review',
    ],
    highlight: false,
    cta: 'Grow Monthly',
  },
]

export default function PricingPage() {
  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-neutral-50 via-primary-50/20 to-accent-50/10">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Pricing</span>
              <h1 className="mt-4 text-neutral-950">
                Transparent pricing.{' '}
                <span className="gradient-text">No surprises.</span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Each phase stands alone. Start with Phase 1 for $1,700 and see results
                before committing further. No lock-in contracts. No hidden fees.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {phases.map((phase, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className={`card h-full flex flex-col ${
                  phase.highlight
                    ? '!border-primary ring-2 ring-primary/20 relative'
                    : ''
                }`}>
                  {phase.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-sm font-semibold rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-6">
                    <div className="text-sm font-semibold text-primary uppercase tracking-wider">{phase.name}</div>
                    <h3 className="text-2xl font-heading font-bold text-neutral-950 mt-1">{phase.title}</h3>
                    <div className="flex items-baseline gap-1 mt-3">
                      <span className="text-4xl font-heading font-bold text-neutral-950">{phase.price}</span>
                      <span className="text-neutral-500">{phase.period}</span>
                    </div>
                    <div className="text-sm text-neutral-500 mt-1">{phase.duration}</div>
                    <p className="text-neutral-600 mt-3">{phase.description}</p>
                  </div>

                  <ul className="space-y-3 flex-1 mb-8">
                    {phase.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-neutral-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={phase.highlight ? 'btn-primary w-full text-center' : 'btn-secondary w-full text-center'}
                  >
                    {phase.cta}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Full Engagement */}
          <ScrollReveal>
            <div className="max-w-5xl mx-auto mt-16">
              <div className="bg-gradient-to-br from-primary-950 via-primary-900 to-accent-950 rounded-3xl p-10 md:p-14">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div>
                    <span className="text-sm font-semibold text-primary-300 uppercase tracking-wider">Full Engagement</span>
                    <h2 className="text-3xl font-heading font-bold text-white mt-3">
                      All 4 Phases + Ongoing
                    </h2>
                    <div className="flex items-baseline gap-2 mt-4">
                      <span className="text-5xl font-heading font-bold text-white">$9,200</span>
                      <span className="text-neutral-400">one-time + $3,000/mo retainer</span>
                    </div>
                    <p className="text-neutral-300 mt-4 leading-relaxed">
                      Complete marketing infrastructure from strategy to pipeline in 60 days,
                      then continuous optimization. Everything your business needs to dominate
                      your market online.
                    </p>
                    <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-heading font-bold rounded-xl hover:bg-neutral-100 transition-all text-lg mt-6">
                      Book a Strategy Call
                    </Link>
                  </div>
                  <div className="space-y-4">
                    <div className="glass p-4 rounded-xl">
                      <div className="font-heading font-semibold text-white">Phase 1-3 Delivery</div>
                      <div className="text-sm text-neutral-300">Complete in 32-47 days</div>
                    </div>
                    <div className="glass p-4 rounded-xl">
                      <div className="font-heading font-semibold text-white">First Qualified Leads</div>
                      <div className="text-sm text-neutral-300">Within 60 days of starting</div>
                    </div>
                    <div className="glass p-4 rounded-xl">
                      <div className="font-heading font-semibold text-white">Everything You Keep</div>
                      <div className="text-sm text-neutral-300">Strategy, brand, website, campaigns &mdash; all yours</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Unicorn Programme */}
          <ScrollReveal>
            <div className="max-w-5xl mx-auto mt-12">
              <div className="card !border-accent/30 bg-gradient-to-br from-accent-50/50 to-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div>
                    <span className="text-sm font-semibold text-accent uppercase tracking-wider">The Unicorn Programme</span>
                    <h3 className="text-2xl font-heading font-bold text-neutral-950 mt-3">
                      We only win when you win
                    </h3>
                    <p className="text-neutral-600 mt-4 leading-relaxed">
                      For businesses ready to put skin in the game together. We take a reduced
                      upfront fee and a percentage of the revenue our campaigns generate.
                      If we do not bring you customers, we do not get paid.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                      <span className="text-neutral-600">Upfront Fee</span>
                      <span className="font-heading font-bold text-neutral-900">$3,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                      <span className="text-neutral-600">Revenue Share</span>
                      <span className="font-heading font-bold text-neutral-900">10-20%</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                      <span className="text-neutral-600">Applied To</span>
                      <span className="font-heading font-bold text-neutral-900">Campaign-generated revenue only</span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                      <span className="text-neutral-600">Duration</span>
                      <span className="font-heading font-bold text-neutral-900">Negotiated after Year 1</span>
                    </div>
                    <Link href="/contact" className="btn-primary w-full text-center !mt-6">
                      Ask About the Unicorn Programme
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* FAQ */}
          <ScrollReveal>
            <div className="max-w-3xl mx-auto mt-20">
              <h2 className="text-3xl font-heading font-bold text-neutral-950 text-center mb-12">
                Common Questions
              </h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'Do I have to buy all four phases?',
                    a: 'No. Each phase delivers standalone value. Most clients start with Phase 1 ($1,700) and decide whether to continue based on results. There are no lock-in contracts.',
                  },
                  {
                    q: 'What if I already have a website?',
                    a: 'We will audit your existing website in Phase 1. If it is working well, we skip the website build in Phase 2 and focus on messaging, lead capture, and analytics instead. You only pay for what you need.',
                  },
                  {
                    q: 'How is the Unicorn Programme different?',
                    a: 'Instead of paying $9,200 upfront, you pay $3,000 and we take 10-20% of the revenue our campaigns generate. If our marketing does not bring you customers, we do not get paid. It is that simple.',
                  },
                  {
                    q: 'How quickly will I see results?',
                    a: 'Phase 1 delivers your strategy in 8-12 days. If you continue through Phase 3, you should have your first qualified conversations within 60 days of starting.',
                  },
                  {
                    q: 'Do you work with businesses outside Nigeria?',
                    a: 'We are starting with Nigerian businesses because we understand this market deeply. We plan to expand across Africa, but right now our focus is Lagos, Abuja, and Port Harcourt.',
                  },
                ].map((faq, i) => (
                  <div key={i} className="card">
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">{faq.q}</h3>
                    <p className="text-neutral-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
