import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Pricing | Marketing4Effect',
  description: 'Transparent pricing for our 4-phase system. Start with Phase 1 for $1,700. No lock-in contracts.',
}

const phases = [
  {
    number: '01',
    title: 'Know Your Market',
    price: '$1,700',
    description: 'Complete market study, competitor analysis, ideal customer definition, brand identity, and channel plan.',
    items: [
      'Revenue Strategy Brief',
      'Ideal Customer Profile',
      'Competitive Intelligence Report',
      'Brand Identity Package (colours, fonts, voice)',
      'Logo Creative Direction',
      'Channel and Keyword Plan',
    ],
    cta: 'Start Here',
  },
  {
    number: '02',
    title: 'Build Your Presence',
    price: '$3,500',
    description: 'Your online presence built to turn visitors into enquiries. Website, messaging, and tracking.',
    items: [
      'Professional Website (Next.js or WordPress)',
      'Messaging and Copy That Sells',
      'Enquiry Capture and Qualification System',
      'Client Intake Form',
      'Email Follow-Up Sequence (4 emails)',
      'Tracking and Measurement Setup',
      'Case Study Framework',
    ],
    cta: 'Build Presence',
  },
  {
    number: '03',
    title: 'Get Customers',
    popular: true,
    price: '$4,000',
    description: 'Targeted campaigns bringing qualified buyers to your website. First conversations within 14 days.',
    items: [
      'LinkedIn Outbound Campaign',
      'Google Search Ads Setup',
      'Content Calendar (3-5 posts/week)',
      'WhatsApp Enquiry Channel',
      'Results Tracking Dashboard',
      'First Qualified Conversations in 14 Days',
    ],
    cta: 'Get Customers',
  },
  {
    number: '04',
    title: 'Grow Every Month',
    price: '$3,000/mo',
    description: 'Continuous improvement. Each month builds on the last.',
    items: [
      'Monthly Performance Report (plain English)',
      'Testing Programme',
      'Campaign Budget Adjustments',
      'Website Improvements',
      'New Channel Evaluation',
      'Quarterly Strategy Review',
    ],
    cta: 'Grow Monthly',
  },
]

const faqs = [
  {
    q: 'Do I have to buy all four phases?',
    a: 'No. Each phase gives you something valuable on its own. Most clients start with Phase 1 ($1,700) and decide whether to continue based on results. There are no lock-in contracts.',
  },
  {
    q: 'What if I already have a website?',
    a: 'We will review your existing website in Phase 1. If it is working well, we skip the website build in Phase 2 and focus on messaging, enquiry capture, and tracking instead. You only pay for what you need.',
  },
  {
    q: 'How is the Unicorn Programme different?',
    a: 'Instead of paying $9,200 upfront, you pay $3,000 and we take 10-20% of the revenue our campaigns bring in. If our marketing does not bring you customers, we do not get paid. It is that simple.',
  },
  {
    q: 'How quickly will I see results?',
    a: 'Phase 1 gives you your strategy in 8-12 days. If you continue through Phase 3, you should have your first qualified conversations within 60 days of starting.',
  },
  {
    q: 'Do you work with businesses outside Nigeria?',
    a: 'We are starting with Nigerian businesses because we understand this market deeply. We plan to expand across Africa, but right now our focus is Lagos, Abuja, and Port Harcourt.',
  },
]

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Pricing</span>
                <h1 className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-6">
                  No surprises.
                </h1>
                <p className="text-xl text-neutral-300 leading-relaxed">
                  Each phase stands alone. Start with Phase 1 for $1,700 and see results
                  before going further. No lock-in contracts. No hidden fees.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Phase Cards */}
        <section className="py-20 bg-neutral-950">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {phases.map((phase, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className={`bg-neutral-900 border rounded-2xl p-8 h-full flex flex-col ${
                    phase.popular ? 'border-primary ring-1 ring-primary/20' : 'border-neutral-800'
                  }`}>
                    {phase.popular && (
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary-400 text-xs font-medium rounded-full mb-4 self-start">
                        Most Popular
                      </span>
                    )}
                    <span className="text-primary-400 font-heading text-sm font-bold">Phase {phase.number}</span>
                    <h3 className="font-heading text-2xl font-bold text-white mt-1 mb-2">{phase.title}</h3>
                    <div className="text-accent-400 font-heading text-3xl font-bold mb-4">{phase.price}</div>
                    <p className="text-neutral-400 mb-6">{phase.description}</p>
                    <ul className="space-y-3 mb-8 flex-grow">
                      {phase.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-neutral-300 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className={`text-center py-3 rounded-xl font-medium transition-all ${
                      phase.popular
                        ? 'bg-primary text-white hover:bg-primary-600'
                        : 'bg-neutral-800 text-white hover:bg-neutral-700'
                    }`}>
                      {phase.cta}
                    </Link>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Full Engagement */}
        <section className="py-20 bg-neutral-900/50">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto">
                <div className="bg-neutral-900 border border-primary/30 rounded-2xl p-10">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary-400 text-xs font-medium rounded-full mb-4">
                    Best Value
                  </span>
                  <h2 className="font-heading text-3xl font-bold text-white mb-2">Full Engagement</h2>
                  <p className="text-neutral-400 mb-4">All 4 Phases + Ongoing</p>
                  <div className="text-accent-400 font-heading text-4xl font-bold mb-2">$9,200</div>
                  <p className="text-neutral-500 mb-6">one-time + $3,000/mo retainer</p>
                  <p className="text-neutral-300 leading-relaxed mb-8">
                    The complete system from strategy to your first customers in 60 days,
                    then continuous improvement every month. Everything your business needs to
                    become the obvious choice in your market.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="text-center">
                      <div className="text-white font-semibold">Phases 1-3</div>
                      <div className="text-neutral-500 text-sm">Complete in 32-47 days</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white font-semibold">First Customers</div>
                      <div className="text-neutral-500 text-sm">Within 60 days of starting</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white font-semibold">Everything Is Yours</div>
                      <div className="text-neutral-500 text-sm">Strategy, brand, website, campaigns</div>
                    </div>
                  </div>
                  <Link href="/contact" className="btn-primary w-full !py-4 text-lg block text-center">
                    Book a Strategy Call
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Unicorn */}
        <section className="py-20 bg-neutral-950">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto">
                <div className="bg-gradient-to-br from-accent/5 to-primary/5 border border-accent/20 rounded-2xl p-10">
                  <h2 className="font-heading text-3xl font-bold text-white mb-4">The Unicorn Programme</h2>
                  <p className="text-accent-400 font-heading text-lg font-semibold mb-6">We only win when you win</p>
                  <p className="text-neutral-300 leading-relaxed mb-8">
                    For businesses ready to share the risk together. We take a reduced
                    upfront fee and a share of the revenue our campaigns bring in.
                    If we do not bring you customers, we do not get paid.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    <div>
                      <div className="text-neutral-500 text-sm">Upfront Fee</div>
                      <div className="text-white font-heading text-xl font-bold">$3,000</div>
                    </div>
                    <div>
                      <div className="text-neutral-500 text-sm">Revenue Share</div>
                      <div className="text-white font-heading text-xl font-bold">10-20%</div>
                    </div>
                    <div>
                      <div className="text-neutral-500 text-sm">Applied To</div>
                      <div className="text-white font-heading text-xl font-bold">Campaign revenue only</div>
                    </div>
                    <div>
                      <div className="text-neutral-500 text-sm">Duration</div>
                      <div className="text-white font-heading text-xl font-bold">Negotiated after Year 1</div>
                    </div>
                  </div>
                  <Link href="/contact" className="btn-secondary w-full !py-4 text-lg block text-center">
                    Ask About the Unicorn Programme
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-neutral-900/50">
          <div className="container">
            <ScrollReveal>
              <h2 className="font-heading text-3xl font-bold text-center mb-12">Common Questions</h2>
            </ScrollReveal>
            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
                    <h3 className="font-heading font-semibold text-white mb-3">{faq.q}</h3>
                    <p className="text-neutral-400 leading-relaxed">{faq.a}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
