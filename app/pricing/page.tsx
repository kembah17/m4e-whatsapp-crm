import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const c = content.pricing

export default function PricingPage() {
  return (
    <>
      {/* ================================================================ */}
      {/* HERO — Dark, compact                                             */}
      {/* ================================================================ */}
      <section className="section-dark pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              {c.hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              {c.hero.headline}{' '}
              <span className="gradient-text-light">{c.hero.headlineHighlight}</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto">
              {c.hero.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* INDIVIDUAL PACKAGES — Light                                      */}
      {/* ================================================================ */}
      <section id="pricing-cards" className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                {c.individualPhases.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading">
                {c.individualPhases.headline}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {c.individualPhases.tiers.map((tier, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div
                  className={`relative rounded-2xl p-8 h-full flex flex-col transition-all duration-500 ${
                    tier.popular
                      ? 'bg-white border-2 border-primary-500 shadow-xl shadow-primary-500/10 md:-translate-y-4'
                      : 'bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-1 hover:shadow-xl hover:border-primary-200'
                  }`}
                >
                  {/* Popular badge */}
                  {tier.popular && 'popularLabel' in tier && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500 text-white text-xs font-semibold uppercase tracking-wider">
                        {tier.popularLabel}
                      </span>
                    </div>
                  )}

                  {/* Phase label */}
                  <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-2 block">
                    {tier.phase}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-semibold font-heading mb-4">
                    {tier.title}
                  </h3>

                  {/* Price */}
                  <div className="mb-4">
                    <span className="text-3xl md:text-4xl font-bold font-heading text-neutral-900">
                      {tier.price}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-neutral-600 mb-8">
                    {tier.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span className="text-sm text-neutral-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href="/contact"
                    className={`block w-full text-center rounded-full py-3.5 font-semibold text-sm transition-all duration-300 ${
                      tier.popular
                        ? 'btn-gold'
                        : 'border border-neutral-300 text-neutral-700 hover:bg-neutral-100 hover:-translate-y-0.5'
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FULL ENGAGEMENT — Dark                                           */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative rounded-2xl p-8 md:p-12 border border-accent-500/30 bg-gradient-to-br from-accent-500/5 via-transparent to-primary-500/5">
              {/* Glow effect */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent-500/20 via-transparent to-primary-500/20 blur-sm -z-10" />

              <div className="text-center mb-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                  {c.fullEngagement.badge}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading text-white mb-2">
                  {c.fullEngagement.title}
                </h2>
                <p className="text-lg text-neutral-400 mb-4">
                  {c.fullEngagement.subtitle}
                </p>
                <div className="mb-4">
                  <span className="text-4xl md:text-5xl font-bold font-heading text-white">
                    {c.fullEngagement.price}
                  </span>
                </div>
                <p className="text-base leading-relaxed text-neutral-400 max-w-2xl mx-auto">
                  {c.fullEngagement.description}
                </p>
              </div>

              <div className="mb-10">
                <h3 className="text-sm uppercase tracking-[3px] font-medium text-accent-500 mb-6 text-center">
                  {c.fullEngagement.featuresHeading}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {c.fullEngagement.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-sm text-neutral-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <Link href="/contact" className="btn-gold text-lg">
                  {c.fullEngagement.cta}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* UNICORN PROGRAMME — Light with accent                            */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-2xl p-8 md:p-12 bg-white border border-neutral-200/60 shadow-premium">
              <div className="text-center mb-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-500/10 border border-secondary-500/20 text-secondary-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                  {c.unicorn.badge}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-2">
                  {c.unicorn.title}
                </h2>
                <p className="text-lg text-neutral-500 mb-4">
                  {c.unicorn.subtitle}
                </p>
                <div className="mb-2">
                  <span className="text-4xl md:text-5xl font-bold font-heading text-neutral-900">
                    {c.unicorn.price}
                  </span>
                </div>
                <p className="text-base font-medium text-secondary-500 mb-4">
                  {c.unicorn.share}
                </p>
                <p className="text-base leading-relaxed text-neutral-600 max-w-2xl mx-auto">
                  {c.unicorn.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                {/* What You Get */}
                <div>
                  <h3 className="text-sm uppercase tracking-[3px] font-medium text-accent-500 mb-6">
                    {c.unicorn.whatYouGetHeading}
                  </h3>
                  <ul className="space-y-3">
                    {c.unicorn.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span className="text-sm text-neutral-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Who Qualifies */}
                <div>
                  <h3 className="text-sm uppercase tracking-[3px] font-medium text-secondary-500 mb-6">
                    {c.unicorn.whoQualifiesHeading}
                  </h3>
                  <ul className="space-y-3">
                    {c.unicorn.criteria.map((criterion, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-secondary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-neutral-600">{criterion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <Link href="/contact" className="btn-gold">
                  {c.unicorn.cta}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* MONTHLY RETAINER — Light with accent                             */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                {c.retainer.badge}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-4">
                {c.retainer.title}
              </h2>
              <p className="text-lg text-neutral-500 mb-2">
                {c.retainer.subtitle}
              </p>
              <p className="text-base leading-relaxed text-neutral-600 max-w-2xl mx-auto">
                {c.retainer.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10">
            {c.retainer.tiers.map((tier, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="relative rounded-2xl p-8 h-full flex flex-col bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-1 hover:shadow-xl hover:border-primary-200 transition-all duration-500">
                  {/* Tier name */}
                  <h3 className="text-xl md:text-2xl font-semibold font-heading mb-4">
                    {tier.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-4">
                    <span className="text-3xl md:text-4xl font-bold font-heading text-neutral-900">
                      {tier.price}
                    </span>
                    <span className="text-base text-neutral-500 ml-1">
                      {tier.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-neutral-600 mb-6 flex-1">
                    {tier.description}
                  </p>

                  {/* Best for tag */}
                  <div className="mt-auto pt-4 border-t border-neutral-100">
                    <span className="text-xs uppercase tracking-[2px] font-medium text-accent-500">
                      Best for: {tier.bestFor}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="text-center text-sm text-neutral-500">
              {c.retainer.note}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CTA — Dark                                                       */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-primary-900 to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              {c.cta.headline}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              {c.cta.description}
            </p>
            <Link href="/contact" className="btn-gold text-lg">
              {c.cta.ctaPrimary}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
