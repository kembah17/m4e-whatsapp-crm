import ScrollReveal from '@/components/ScrollReveal';
import Link from 'next/link';

const tiers = [
  {
    phase: 'Phase 1',
    title: 'Know Your Market',
    price: '$2,500',
    duration: '2\u20133 weeks',
    desc: 'We research your market, study your competitors, and build a clear strategy so every dollar you spend on marketing actually works.',
    features: [
      'Full competitor analysis',
      'Customer research and profiling',
      'Keyword and search demand research',
      'Market opportunity report',
      'Clear marketing strategy document',
      'One-hour strategy presentation',
    ],
    cta: 'Start With Research',
    popular: false,
  },
  {
    phase: 'Phase 2',
    title: 'Build Your Presence',
    price: '$3,500',
    duration: '3\u20134 weeks',
    desc: 'We build your website, set up your online profiles, and create the foundation that turns visitors into paying customers.',
    features: [
      'Professional conversion-focused website',
      'Google Business Profile setup',
      'Social media profile creation',
      'Brand-consistent content writing',
      'Mobile-optimised responsive design',
      'Analytics and tracking setup',
      'SEO foundation and site structure',
    ],
    cta: 'Build My Presence',
    popular: true,
  },
  {
    phase: 'Phase 3',
    title: 'Get Customers',
    price: '$3,200',
    duration: 'per month',
    desc: 'We run targeted campaigns, track every result, and bring you a steady stream of new customers every single month.',
    features: [
      'Google Ads campaign management',
      'Social media advertising',
      'Search engine optimisation',
      'Email marketing campaigns',
      'Monthly performance reports',
      'Continuous optimisation',
      'Dedicated account manager',
    ],
    cta: 'Get Customers Now',
    popular: false,
  },
];

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-accent-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[128px]" />
        </div>
        <div className="container-premium relative z-10 text-center">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4">
            Pricing
          </span>
          <h1 className="font-heading font-bold text-white text-5xl md:text-6xl tracking-tighter leading-[1.05] mb-6 max-w-3xl mx-auto">
            Clear Pricing.{' '}
            <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
              No Surprises.
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-neutral-300 leading-relaxed max-w-2xl mx-auto">
            Every price is fixed. Every deliverable is listed. You know exactly what you are paying for before we start.
          </p>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container-premium">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {tiers.map((tier) => (
              <ScrollReveal key={tier.phase}>
                <div className={`relative rounded-2xl border p-8 lg:p-10 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  tier.popular
                    ? 'border-accent-500 shadow-xl shadow-accent-500/10'
                    : 'border-neutral-200/60 shadow-premium'
                }`}>
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-block bg-accent-500 text-primary-950 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <span className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold">
                      {tier.phase}
                    </span>
                    <h3 className="font-heading font-bold text-neutral-900 text-2xl mt-2 mb-3">
                      {tier.title}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading font-bold text-4xl text-neutral-900">{tier.price}</span>
                      <span className="text-neutral-500 text-sm">{tier.duration}</span>
                    </div>
                  </div>

                  <p className="text-neutral-600 leading-relaxed mb-8">{tier.desc}</p>

                  <ul className="space-y-3 mb-10 flex-1">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckIcon />
                        <span className="text-neutral-700 text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`block text-center rounded-full font-semibold px-8 py-4 transition-all duration-200 ${
                      tier.popular
                        ? 'bg-accent-500 hover:bg-accent-600 text-primary-950 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30'
                        : 'bg-primary-950 hover:bg-primary-900 text-white'
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Full Programme */}
          <ScrollReveal>
            <div className="bg-neutral-50 rounded-2xl border border-neutral-200/60 p-8 lg:p-12 mb-12">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="flex-1">
                  <span className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-2 block">
                    Best Value
                  </span>
                  <h3 className="font-heading font-bold text-neutral-900 text-3xl tracking-tight mb-3">
                    Full Programme &mdash; All 3 Phases
                  </h3>
                  <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl mb-4">
                    Get everything above in one package. Research, build, and launch in one smooth process. Save $1,000 compared to buying each phase separately.
                  </p>
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading font-bold text-4xl text-neutral-900">$9,200</span>
                    <span className="text-neutral-400 line-through">$10,200</span>
                    <span className="text-accent-500 font-semibold text-sm">Save $1,000</span>
                  </div>
                </div>
                <div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full font-semibold bg-accent-500 hover:bg-accent-600 text-primary-950 px-8 py-4 text-base transition-all duration-200 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30 whitespace-nowrap"
                  >
                    Get the Full Programme
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Unicorn Programme */}
          <ScrollReveal>
            <div className="relative rounded-2xl border-2 border-accent-500/30 bg-gradient-to-br from-accent-50/50 to-white p-8 lg:p-12">
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent-500/5 rounded-full blur-[80px]" />
              <div className="relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/20">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold block">
                          Limited Availability
                        </span>
                        <h3 className="font-heading font-bold text-neutral-900 text-2xl">
                          The Unicorn Programme
                        </h3>
                      </div>
                    </div>

                    <p className="text-lg text-neutral-600 leading-relaxed mb-6 max-w-2xl">
                      For businesses we believe in. We invest in your success by reducing the upfront cost and sharing in the revenue we help generate. We only take on two Unicorn clients per quarter.
                    </p>

                    <div className="flex items-baseline gap-3 mb-8">
                      <span className="font-heading font-bold text-4xl text-neutral-900">$3,000</span>
                      <span className="text-neutral-500">+ revenue share</span>
                    </div>

                    <ul className="grid sm:grid-cols-2 gap-3">
                      {[
                        'Everything in the Full Programme',
                        'Reduced upfront investment',
                        'We share the risk with you',
                        'Priority support and attention',
                        'Quarterly strategy reviews',
                        'Performance-based partnership',
                      ].map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-neutral-700 text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:pt-8">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-full font-semibold bg-accent-500 hover:bg-accent-600 text-primary-950 px-8 py-4 text-base transition-all duration-200 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30 whitespace-nowrap"
                    >
                      Apply for Unicorn
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ / Trust */}
      <section className="py-24 lg:py-32 bg-primary-950">
        <div className="container-premium text-center">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4 block">
              No Risk
            </span>
            <h2 className="font-heading font-bold text-white text-4xl lg:text-5xl tracking-tight mb-6">
              Our Promise to You
            </h2>
            <p className="text-lg text-neutral-300 leading-relaxed max-w-2xl mx-auto mb-12">
              If we do not deliver measurable results within 60 days of launching your campaigns, we will refund your Phase 3 fees. No arguments, no small print.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full font-semibold bg-accent-500 hover:bg-accent-600 text-primary-950 px-8 py-4 text-base transition-all duration-200 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30"
            >
              Book Your Free Call
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
