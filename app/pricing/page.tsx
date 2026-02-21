"use client"

import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Star,
  Zap,
  Crown,
  Rocket,
} from 'lucide-react'

const phases = [
  {
    title: 'Know Your Market',
    phase: 'Phase 1',
    price: '\u20A61,100,000',
    description:
      'Deep market research, competitor analysis, and a clear strategy for reaching your ideal customers.',
    features: [
      'Customer research and buyer profiles',
      'Competitor gap analysis',
      'Keyword and search demand mapping',
      'Market positioning strategy',
      'Content and channel plan',
      'Full marketing roadmap',
    ],
    icon: Star,
    color: 'from-[#4F46E5] to-[#6366f1]',
    popular: false,
  },
  {
    title: 'Build Your Presence',
    phase: 'Phase 2',
    price: '\u20A62,800,000',
    description:
      'Professional website, polished profiles, and content that turns visitors into enquiries.',
    features: [
      'Professional website design and build',
      'Mobile-friendly, fast-loading pages',
      'Search engine and local listing setup',
      'Social media profile creation',
      'Brand messaging and tone of voice',
      'Content writing for all key pages',
    ],
    icon: Zap,
    color: 'from-[#9E46E5] to-[#a855f7]',
    popular: true,
  },
  {
    title: 'Get Customers',
    phase: 'Phase 3',
    price: '\u20A61,800,000',
    description:
      'Targeted campaigns that bring qualified leads to your door — people ready to buy.',
    features: [
      'Google Ads campaign setup',
      'Social media advertising',
      'Email marketing sequences',
      'Campaign landing pages',
      'Lead tracking systems',
      'Monthly performance reports',
    ],
    icon: Rocket,
    color: 'from-[#D4940A] to-[#E8B931]',
    popular: false,
  },
]

const fullEngagement = {
  title: 'Full Engagement',
  subtitle: 'Phases 1\u20133 + Ongoing Growth',
  price: '\u20A65,700,000',
  retainer: '+ \u20A62,500,000/month retainer',
  description:
    'The complete package. We take you from market research through to ongoing monthly growth — everything handled for you.',
  features: [
    'Everything in Phases 1, 2, and 3',
    'Monthly campaign management',
    'Ongoing content creation',
    'Search ranking improvements',
    'Conversion rate testing',
    'Quarterly strategy reviews',
    'Dedicated account manager',
    'Priority support',
  ],
}

const unicorn = {
  title: 'Unicorn Programme',
  subtitle: 'For Early-Stage Businesses',
  price: '\u20A6450,000',
  share: '+ 10\u201320% revenue share',
  description:
    'We believe in your business enough to share the risk. Lower upfront cost in exchange for a share of the growth we create together.',
  features: [
    'Full marketing strategy and setup',
    'Professional website and online presence',
    'Initial advertising campaigns',
    'Monthly growth management',
    'Revenue-share model aligned with results',
    'Quarterly performance reviews',
  ],
  criteria: [
    'Business must be less than 18 months old',
    'Clear product-market fit or strong early traction',
    'Willingness to share revenue data transparently',
    'Minimum 6-month commitment',
  ],
}

export default function PricingPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#9E46E5]/5 rounded-full blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-4 py-1.5 mb-8">
              <Sparkles size={14} className="text-[#D4940A]" />
              <span className="text-sm font-medium text-[#D4940A]">
                Transparent Pricing
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Invest in growth that{' '}
              <span className="gradient-text-light">you can measure</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              Choose individual phases or go all-in with a full engagement.
              Every naira tracked, every result reported.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== PHASE PRICING ===== */}
      <section className="section-light relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#4F46E5] mb-4">
                Individual Phases
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900">
                Start where you need it most
              </h2>
            </div>
          </ScrollReveal>

          <div id="pricing-cards" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {phases.map((tier, i) => (
              <ScrollReveal key={tier.phase} delay={i * 120}>
                <div
                  className={`relative rounded-2xl p-8 h-full flex flex-col transition-all duration-500 ease-out hover:-translate-y-2 ${
                    tier.popular
                      ? 'bg-white ring-2 ring-[#D4940A] shadow-[0_8px_30px_rgba(212,148,10,0.15)]'
                      : 'bg-white card-premium'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4940A] to-[#E8B931] px-4 py-1.5 text-xs font-semibold text-white shadow-lg">
                        <Crown size={12} />
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${tier.color} shadow-lg mb-4`}
                    >
                      <tier.icon size={22} className="text-white" />
                    </div>
                    <p className="text-sm font-semibold text-[#4F46E5] uppercase tracking-wider">
                      {tier.phase}
                    </p>
                    <h3 className="font-heading text-xl font-bold text-neutral-900 mt-1">
                      {tier.title}
                    </h3>
                  </div>

                  <div className="mb-6">
                    <span className="font-heading text-4xl font-bold text-neutral-900">
                      {tier.price}
                    </span>
                  </div>

                  <p className="text-neutral-600 text-sm leading-relaxed mb-8">
                    {tier.description}
                  </p>

                  <ul className="space-y-3 mb-8 flex-1">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2
                          size={16}
                          className="text-[#4F46E5] flex-shrink-0 mt-0.5"
                        />
                        <span className="text-sm text-neutral-600">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`w-full text-center rounded-full px-8 py-4 font-semibold transition-all duration-300 ${
                      tier.popular
                        ? 'btn-gold'
                        : 'bg-neutral-900 text-white hover:bg-neutral-800'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FULL ENGAGEMENT ===== */}
      <section className="section-dark relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#4F46E5]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#9E46E5]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-2xl border border-[#D4940A]/20 bg-gradient-to-br from-white/5 to-white/[0.02] p-10 md:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-4 py-1.5 mb-6">
                    <Crown size={14} className="text-[#D4940A]" />
                    <span className="text-sm font-medium text-[#D4940A]">
                      Best Value
                    </span>
                  </div>

                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                    {fullEngagement.title}
                  </h2>
                  <p className="text-white/50 text-sm mb-6">
                    {fullEngagement.subtitle}
                  </p>

                  <div className="mb-6">
                    <span className="font-heading text-5xl font-bold text-white">
                      {fullEngagement.price}
                    </span>
                    <p className="text-[#D4940A] font-medium mt-2">
                      {fullEngagement.retainer}
                    </p>
                  </div>

                  <p className="text-white/60 leading-relaxed mb-8 max-w-md">
                    {fullEngagement.description}
                  </p>

                  <Link href="/contact" className="btn-gold">
                    Book a Consultation
                    <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>

                <div>
                  <h3 className="font-heading text-lg font-bold text-white mb-6">
                    Everything Included
                  </h3>
                  <ul className="space-y-4">
                    {fullEngagement.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-[#D4940A] flex-shrink-0 mt-0.5"
                        />
                        <span className="text-white/70 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== UNICORN PROGRAMME ===== */}
      <section className="section-cream relative py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-2xl bg-white card-premium p-10 md:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4F46E5]/10 to-[#9E46E5]/10 border border-[#4F46E5]/20 px-4 py-1.5 mb-6">
                    <Sparkles size={14} className="text-[#9E46E5]" />
                    <span className="text-sm font-medium text-[#9E46E5]">
                      Limited Spots
                    </span>
                  </div>

                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 mb-2">
                    {unicorn.title}
                  </h2>
                  <p className="text-neutral-500 text-sm mb-6">
                    {unicorn.subtitle}
                  </p>

                  <div className="mb-6">
                    <span className="font-heading text-5xl font-bold text-neutral-900">
                      {unicorn.price}
                    </span>
                    <p className="text-[#9E46E5] font-medium mt-2">
                      {unicorn.share}
                    </p>
                  </div>

                  <p className="text-neutral-600 leading-relaxed mb-8 max-w-md">
                    {unicorn.description}
                  </p>

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full px-8 py-4 font-semibold text-white transition-all duration-300 bg-gradient-to-r from-[#4F46E5] to-[#9E46E5] hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
                  >
                    Apply for Unicorn Programme
                    <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>

                <div>
                  <div className="mb-8">
                    <h3 className="font-heading text-lg font-bold text-neutral-900 mb-4">
                      What You Get
                    </h3>
                    <ul className="space-y-3">
                      {unicorn.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle2
                            size={16}
                            className="text-[#4F46E5] flex-shrink-0 mt-0.5"
                          />
                          <span className="text-sm text-neutral-600">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-bold text-neutral-900 mb-4">
                      Who Qualifies
                    </h3>
                    <ul className="space-y-3">
                      {unicorn.criteria.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Star
                            size={16}
                            className="text-[#D4940A] flex-shrink-0 mt-0.5"
                          />
                          <span className="text-sm text-neutral-600">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FAQ / CTA ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Not sure which phase to start with?
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              Book a free consultation. We{"'"}ll look at where your business
              stands today and recommend the best starting point — no
              pressure, no obligation.
            </p>
            <Link href="/contact" className="btn-gold text-lg animate-glow-pulse">
              Book Your Free Consultation
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
