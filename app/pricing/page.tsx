import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

const plans = [
  {
    name: 'Know Your Market',
    phase: 'Phase 1',
    price: '$2,500',
    duration: '8-12 days',
    description: 'The foundation. We research your market, define your ideal customer, and build your brand identity.',
    features: [
      'Market and competitor research',
      'Ideal customer profile',
      'Brand identity package (colours, fonts, voice)',
      'Channel strategy recommendation',
      'Keyword and topic mapping',
      'Complete strategy document',
    ],
    highlight: false,
    cta: 'Start Here',
  },
  {
    name: 'Build Your Presence',
    phase: 'Phase 2',
    price: '$3,500',
    duration: '2-3 weeks',
    description: 'We build your digital home: a professional website, clear messaging, and lead capture system.',
    features: [
      'Professional website (designed to convert)',
      'Messaging framework',
      'Contact and lead capture forms',
      'Analytics and tracking setup',
      'Search engine optimisation basics',
      'Case study framework',
    ],
    highlight: true,
    cta: 'Most Popular',
  },
  {
    name: 'Get Customers',
    phase: 'Phase 3',
    price: '$3,200',
    duration: 'Per month',
    description: 'We launch targeted campaigns and start driving qualified enquiries to your business.',
    features: [
      'Targeted ad campaigns',
      'Search engine marketing',
      'Content creation and publishing',
      'Lead tracking and attribution',
      'Weekly performance reports',
      'Campaign optimisation',
    ],
    highlight: false,
    cta: 'Get Started',
  },
]

export default function Pricing() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary-950">
        <div className="container py-20 md:py-28 text-center">
          <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent-400 mb-4">
            Pricing
          </p>
          <h1 className="text-white max-w-3xl mx-auto">
            Clear Pricing. No Surprises.
          </h1>
          <p className="mt-6 text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Every phase delivers real value on its own. Start with one, add more when you are ready. No long-term contracts required.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <ScrollReveal key={plan.name} delay={idx * 0.1}>
                <div
                  className={`relative rounded-xl p-8 border-2 transition-all duration-300 h-full ${
                    plan.highlight
                      ? 'border-accent-500 bg-white shadow-lg scale-105'
                      : 'border-neutral-200 bg-white hover:border-primary-200 hover:shadow-lg hover:scale-[1.02]'
                  }`}
                >
                  {/* Most Popular badge */}
                  {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent-500 text-white text-xs font-body font-bold uppercase tracking-wider shadow-md">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <p className="text-sm font-body font-semibold text-accent-600 uppercase tracking-wider">{plan.phase}</p>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mt-1">{plan.name}</h3>
                  <div className="mt-4 mb-2">
                    <span className="text-4xl font-heading font-bold text-neutral-900">{plan.price}</span>
                    <span className="text-neutral-500 ml-2">{plan.duration}</span>
                  </div>
                  <p className="text-neutral-600 leading-relaxed mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-neutral-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block text-center py-3 rounded-lg font-body font-semibold transition-all duration-200 ${
                      plan.highlight
                        ? 'bg-accent-500 text-white hover:bg-accent-600'
                        : 'bg-neutral-100 text-neutral-800 hover:bg-primary hover:text-white'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Unicorn Programme */}
          <ScrollReveal>
            <div className="mt-16 bg-primary-950 rounded-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent-400 mb-2">The Unicorn Programme</p>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
                    Pay Less Upfront. Share the Results.
                  </h2>
                  <p className="text-neutral-300 leading-relaxed">
                    Not ready for the full investment? Our Unicorn Programme lets you start with a $3,000 strategy session, then we work on a revenue-share basis. We only win when you win.
                  </p>
                </div>
                <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm border border-accent-500/20">
                  <ul className="space-y-3">
                    {[
                      '$3,000 one-time strategy and setup fee',
                      '10-20% revenue share on campaign-generated business',
                      'Revenue share negotiated after year one',
                      'Full transparency on attribution and tracking',
                      'We are invested in your success',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-neutral-200 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="mt-6 block text-center py-3 rounded-lg bg-accent-500 text-white font-body font-bold hover:bg-accent-400 transition-all duration-200">
                    Ask About the Unicorn Programme
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-neutral-50">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent-500 mb-3">FAQ</p>
              <h2 className="section-title">Common Questions</h2>
            </div>
          </ScrollReveal>
          <div className="space-y-6">
            {[
              {
                q: 'Do I have to buy all four phases?',
                a: 'No. Each phase delivers value on its own. Most clients start with Phase 1 and add more phases once they see the results. There is no pressure to commit to everything upfront.',
              },
              {
                q: 'How quickly will I see results?',
                a: 'Phase 1 delivers your strategy in 8-12 days. Phase 2 gives you a live website in 2-3 weeks. Phase 3 typically generates your first enquiries within 2-4 weeks of launch.',
              },
              {
                q: 'What if it does not work?',
                a: 'We track everything. You will see exactly what is working and what is not. If a campaign is not performing, we adjust or stop it. You are never locked into something that is not delivering.',
              },
              {
                q: 'Do you work with businesses outside Nigeria?',
                a: 'We focus on Nigerian businesses right now. This lets us deeply understand the market, the customers, and what works here. We may expand in the future.',
              },
              {
                q: 'What is the Unicorn Programme exactly?',
                a: 'Instead of paying the full phase fees, you pay a reduced upfront fee and we take a percentage of the revenue our marketing generates for you. It means we are financially invested in your success.',
              },
            ].map((faq, idx) => (
              <ScrollReveal key={faq.q} delay={idx * 0.05}>
                <div className="bg-white rounded-xl p-6 border border-neutral-200">
                  <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">{faq.q}</h3>
                  <p className="text-neutral-600 leading-relaxed">{faq.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
