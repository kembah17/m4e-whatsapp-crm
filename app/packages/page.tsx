import type { Metadata } from 'next'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const c = content.packages


export const metadata: Metadata = {
  title: 'Marketing Packages — Customer Reactivation, Online Presence & Growth Engine',
  description: 'Choose from three structured marketing packages: Customer Reactivation to unlock dormant revenue, Online Presence to build your digital foundation, and Growth Engine for active lead generation.',
}

export default function ServicesPage() {
  return (
    <>
      {/* ================================================================ */}
      {/* HERO — Dark, compact                                             */}
      {/* ================================================================ */}
      <section className="section-dark pt-40 pb-20 md:pt-32">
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
      {/* SERVICE PHASES — Alternating light/dark                          */}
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
                <ScrollReveal direction={i % 2 === 0 ? 'left' : 'right'}>
                  <div>
                    <span className={`text-8xl font-heading font-bold ${
                      isDark ? 'text-white/5' : 'text-neutral-900/5'
                    } leading-none block mb-4`}>
                      {phase.number}
                    </span>
                    <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-3 block">
                      {phase.subtitle}
                    </span>
                    <h2 className={`text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6 ${
                      isDark ? 'text-white' : 'text-neutral-900'
                    }`}>
                      {phase.title}
                    </h2>
                    <p className={`text-base md:text-lg leading-relaxed mb-8 ${
                      isDark ? 'text-neutral-400' : 'text-neutral-600'
                    }`}>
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
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </ScrollReveal>

                {/* Right: Deliverables */}
                <ScrollReveal direction={i % 2 === 0 ? 'right' : 'left'} delay={150}>
                  <div className={`rounded-2xl p-8 ${
                    isDark
                      ? 'bg-white/5 border border-white/10'
                      : 'bg-white border border-neutral-200/60 shadow-premium'
                  }`}>
                    <h3 className={`text-lg font-semibold mb-6 ${
                      isDark ? 'text-white' : 'text-neutral-900'
                    }`}>
                      {phase.whatYouGet}
                    </h3>
                    <ul className="space-y-4">
                      {phase.deliverables.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                          <span className={`text-sm leading-relaxed ${
                            isDark ? 'text-neutral-300' : 'text-neutral-600'
                          }`}>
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
      {/* CTA — Dark                                                       */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121228] via-primary-900 to-[#121228]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              {c.cta.headline}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              {c.cta.description}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/book" className="btn-gold">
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
