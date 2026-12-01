import { Metadata } from 'next'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const data = content.pricing.unicorn

export const metadata: Metadata = {
  title: 'The Unicorn Programme | Marketing4Effect',
  description:
    'Strategic marketing consultation for high-potential Nigerian businesses. ₦3M engagement fee plus revenue share. We invest our expertise alongside your growth.',
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'M4E Unicorn Programme',
  provider: {
    '@type': 'ProfessionalService',
    name: 'Marketing4Effect',
  },
  description:
    'Strategic marketing consultation for high-potential Nigerian businesses. A one-time engagement fee plus a share of the measurable growth generated. Includes complete Business Growth Engine, digital infrastructure, and monthly growth management.',
  areaServed: {
    '@type': 'Country',
    name: 'Nigeria',
  },
  serviceType: 'Strategic Marketing Consultation',
  offers: {
    '@type': 'Offer',
    price: '3000000',
    priceCurrency: 'NGN',
    description: 'One-time engagement fee plus 10-20% of measurable growth created together',
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* ================================================================ */}
      {/* HERO — Dark                                                      */}
      {/* ================================================================ */}
      <section className="section-dark pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              {data.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-4">
              {data.title}
            </h1>
            <p className="text-xl md:text-2xl font-heading text-accent-500 mb-6">
              {data.subtitle}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-3xl mx-auto mb-8">
              {data.description}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold font-heading text-white">
                  {data.price}
                </div>
                <div className="text-sm text-accent-500 mt-1">{data.share}</div>
              </div>
            </div>
            <Link href="/audit" className="btn-gold">
              {data.cta}
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* WHAT YOU RECEIVE — Light                                         */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                The Programme
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {data.whatYouGetHeading}
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="max-w-3xl mx-auto">
              <div className="card-premium bg-white">
                <ul className="space-y-4">
                  {data.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-base leading-relaxed text-neutral-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* WHO WE ACCEPT — Dark                                             */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Eligibility
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
                {data.whoQualifiesHeading}
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="max-w-3xl mx-auto">
              <div className="space-y-4">
                {data.criteria.map((criterion, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center">
                      <span className="text-sm font-bold text-accent-500 font-heading">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-base leading-relaxed text-neutral-300 pt-2">{criterion}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CTA — Dark gradient                                              */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121228] via-primary-900 to-[#121228]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              Think Your Business{' '}
              <span className="gradient-text-light">Qualifies?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              The Unicorn Programme is selective by design. We invest significant resources into every business we accept. Book a conversation and we will assess whether this is the right fit.
            </p>
            <Link href="/audit" className="btn-gold">
              {data.cta}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
