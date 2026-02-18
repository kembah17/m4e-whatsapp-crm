import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Transparent, phased pricing starting at N1.1M. Each phase delivers standalone value. No lock-in contracts.',
}

const plans = [
  {
    name: 'Phase 1',
    subtitle: 'Positioning & Brand',
    price: 'N1,100,000',
    period: 'one-time',
    description: 'Complete strategic foundation and brand identity.',
    features: [
      'Revenue Strategy Brief',
      'Brand Identity Package',
      'Competitive Analysis',
      'ICP Definition',
      'Channel Strategy',
      'Keyword & Topic Map',
    ],
    cta: 'Start Here',
    popular: false,
    color: 'primary',
  },
  {
    name: 'Phase 1-2',
    subtitle: 'Strategy + Website',
    price: 'N2,750,000',
    period: 'one-time',
    description: 'Strategy plus a conversion-ready digital presence.',
    features: [
      'Everything in Phase 1',
      'Authority Website',
      'Messaging Framework',
      'Lead Capture System',
      'Email Nurture Sequence',
      'Analytics & Tracking',
    ],
    cta: 'Most Popular',
    popular: true,
    color: 'accent',
  },
  {
    name: 'Full System',
    subtitle: 'Phases 1-3',
    price: 'N4,950,000',
    period: 'one-time',
    description: 'Complete system from strategy to active pipeline.',
    features: [
      'Everything in Phase 1-2',
      'LinkedIn Campaign',
      'Google Search Ads',
      'Content Calendar',
      'WhatsApp Integration',
      'Pipeline Dashboard',
    ],
    cta: 'Full System',
    popular: false,
    color: 'secondary',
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
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Pricing</span>
              <h1 className="mt-4 text-neutral-950">
                Transparent pricing.{' '}
                <span className="gradient-text">No surprises.</span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Each phase delivers standalone value. Start with Phase 1 and see results
                before committing further. No lock-in contracts.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className={`rounded-2xl p-8 h-full flex flex-col ${
                  plan.popular
                    ? 'bg-gradient-to-br from-primary-950 via-primary-900 to-accent-950 text-white ring-2 ring-primary shadow-2xl scale-105'
                    : 'bg-white border border-neutral-200 hover:border-primary-200 hover:shadow-lg transition-all'
                }`}>
                  {plan.popular && (
                    <div className="text-center mb-4">
                      <span className="px-4 py-1 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className="text-center mb-6">
                    <h3 className={`text-lg font-heading font-bold ${
                      plan.popular ? 'text-white' : 'text-neutral-900'
                    }`}>{plan.name}</h3>
                    <p className={`text-sm ${
                      plan.popular ? 'text-neutral-300' : 'text-neutral-500'
                    }`}>{plan.subtitle}</p>
                  </div>
                  <div className="text-center mb-6">
                    <div className={`text-3xl font-heading font-bold ${
                      plan.popular ? 'text-white' : 'text-neutral-900'
                    }`}>{plan.price}</div>
                    <div className={`text-sm ${
                      plan.popular ? 'text-neutral-400' : 'text-neutral-500'
                    }`}>{plan.period}</div>
                  </div>
                  <p className={`text-sm mb-6 ${
                    plan.popular ? 'text-neutral-300' : 'text-neutral-600'
                  }`}>{plan.description}</p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'text-accent-300' : 'text-primary'
                        }`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className={`text-sm ${
                          plan.popular ? 'text-neutral-200' : 'text-neutral-700'
                        }`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block text-center py-3 px-6 rounded-lg font-heading font-semibold transition-all ${
                      plan.popular
                        ? 'bg-white text-primary hover:bg-neutral-100'
                        : 'btn-primary w-full'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Unicorn Model */}
          <ScrollReveal>
            <div className="mt-20 max-w-3xl mx-auto">
              <div className="glass bg-gradient-to-br from-primary-950 via-primary-900 to-accent-950 p-10 rounded-2xl text-center">
                <div className="text-4xl mb-4">&#x1F984;</div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">The Unicorn Model</h3>
                <p className="text-neutral-300 mb-6 leading-relaxed">
                  For qualified businesses, we offer a revenue-share model. We invest our time
                  and expertise upfront, and take 15% of the revenue generated by our marketing
                  system. We only win when you win.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  <div>
                    <div className="text-2xl font-heading font-bold text-white">15%</div>
                    <div className="text-sm text-neutral-400">Revenue Share</div>
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-bold text-white">N0</div>
                    <div className="text-sm text-neutral-400">Upfront Cost</div>
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-bold text-white">12 mo</div>
                    <div className="text-sm text-neutral-400">Minimum Term</div>
                  </div>
                </div>
                <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary font-heading font-bold rounded-lg hover:bg-neutral-100 transition-all">
                  Apply for Unicorn Model
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* FAQ */}
          <ScrollReveal>
            <div className="mt-20 max-w-3xl mx-auto">
              <h2 className="text-center text-neutral-950 mb-12">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {[
                  { q: 'Can I start with just Phase 1?', a: 'Absolutely. Each phase delivers standalone value. Many clients start with Phase 1 to validate the approach before committing to further phases.' },
                  { q: 'What if I am not satisfied?', a: 'We collect satisfaction feedback at every phase gate. If your average rating falls below 3.5/5, we pause and address concerns before proceeding.' },
                  { q: 'How long until I see results?', a: 'Phase 1 delivers strategic clarity in 8-12 days. If you proceed through Phase 3, expect first qualified conversations within 60 days of starting.' },
                  { q: 'Do you work with businesses outside Nigeria?', a: 'Our system is optimized for the Nigerian market, but the methodology works globally. Contact us to discuss your specific situation.' },
                  { q: 'What is the Unicorn Model?', a: 'For qualified businesses with proven product-market fit, we waive upfront fees and take 15% of revenue generated by our marketing system. Minimum 12-month commitment.' },
                ].map((faq, i) => (
                  <div key={i} className="bg-neutral-50 rounded-xl p-6 border border-neutral-100">
                    <h4 className="text-lg font-heading font-semibold text-neutral-900 mb-2">{faq.q}</h4>
                    <p className="text-neutral-600">{faq.a}</p>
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
