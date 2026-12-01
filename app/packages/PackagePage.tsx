import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import FAQAccordion from './FAQAccordion'

interface PackagePageData {
  hero: {
    badge: string
    headline: string
    headlineHighlight: string
    description: string
    ctaPrimary: string
    ctaSecondary: string
    heroImage?: string
    heroImageAlt?: string
  }
  problem: {
    sectionLabel: string
    headline: string
    headlineHighlight: string
    description: string
    cards: readonly { title: string; description: string }[]
  }
  process: {
    sectionLabel: string
    headline: string
    headlineHighlight: string
    steps: readonly { number: string; title: string; description: string }[]
  }
  deliverables: {
    sectionLabel: string
    headline: string
    headlineHighlight: string
    items: readonly string[]
  }
  technology?: {
    sectionLabel: string
    headline: string
    headlineHighlight: string
    description: string
    capabilities: readonly { title: string; description: string }[]
  }
  results: {
    sectionLabel: string
    headline: string
    headlineHighlight: string
    stats: readonly { value: string; label: string }[]
  }
  faq: {
    sectionLabel: string
    headline: string
    headlineHighlight: string
    items: readonly { question: string; answer: string }[]
  }
  cta: {
    headline: string
    headlineHighlight: string
    description: string
    ctaPrimary: string
  }
}

interface RelatedArticle {
  slug: string
  title: string
  description: string
}

export default function PackagePage({ data, relatedArticles }: { data: PackagePageData; relatedArticles?: RelatedArticle[] }) {
  const d = data

  return (
    <>
      {/* ================================================================ */}
      {/* HERO — Dark                                                      */}
      {/* ================================================================ */}
      <section className="section-dark pt-32 pb-20 relative overflow-hidden">
        {/* Optional hero background image */}
        {d.hero.heroImage && (
          <div className="absolute inset-0">
            <Image
              src={d.hero.heroImage}
              alt={d.hero.heroImageAlt || ''}
              fill
              className="object-cover opacity-20"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#121228]/80 via-[#121228]/90 to-[#121228]" />
          </div>
        )}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              {d.hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              {d.hero.headline}{' '}
              <span className="gradient-text-light">{d.hero.headlineHighlight}</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-3xl mx-auto mb-10">
              {d.hero.description}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/audit" className="btn-gold">
                {d.hero.ctaPrimary}
              </Link>
              <Link href="/pricing#pricing-cards" className="btn-outline">
                {d.hero.ctaSecondary}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PROBLEM — Light                                                  */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {d.problem.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {d.problem.headline}{' '}
                <span className="gradient-text">{d.problem.headlineHighlight}</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                {d.problem.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {d.problem.cards.map((card, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card-premium bg-white h-full">
                  <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold font-heading mb-3">{card.title}</h3>
                  <p className="text-base leading-relaxed text-neutral-600">{card.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PROCESS — Dark                                                   */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                {d.process.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
                {d.process.headline}{' '}
                <span className="gradient-text-light">{d.process.headlineHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {d.process.steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="flex items-start gap-6 md:gap-8">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center">
                    <span className="text-lg font-bold text-accent-700 font-heading">{step.number}</span>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl md:text-2xl font-semibold font-heading text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* DELIVERABLES — Light                                             */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {d.deliverables.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {d.deliverables.headline}{' '}
                <span className="gradient-text">{d.deliverables.headlineHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="max-w-3xl mx-auto">
              <div className="card-premium bg-white">
                <ul className="space-y-4">
                  {d.deliverables.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-base leading-relaxed text-neutral-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* TECHNOLOGY — Dark (conditional)                                  */}
      {/* ================================================================ */}
      {d.technology && (
        <section className="section-dark py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <ScrollReveal>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                  {d.technology.sectionLabel}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
                  {d.technology.headline}{' '}
                  <span className="gradient-text-light">{d.technology.headlineHighlight}</span>
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-neutral-400">
                  {d.technology.description}
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {d.technology.capabilities.map((cap, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="rounded-2xl p-8 border border-white/10 bg-white/5 hover:border-accent-500/30 transition-all duration-500">
                    <h3 className="text-lg md:text-xl font-semibold font-heading text-white mb-3">
                      {cap.title}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-400">
                      {cap.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* RESULTS — Dark                                                   */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                {d.results.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
                {d.results.headline}{' '}
                <span className="gradient-text-light">{d.results.headlineHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {d.results.stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-3xl md:text-4xl font-bold font-heading text-accent-500 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-neutral-400">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FAQ — Light                                                      */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {d.faq.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {d.faq.headline}{' '}
                <span className="gradient-text">{d.faq.headlineHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="max-w-3xl mx-auto">
              <FAQAccordion items={d.faq.items} isDark={false} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* RELATED ARTICLES — Light                                         */}
      {/* ================================================================ */}
      {relatedArticles && relatedArticles.length > 0 && (
        <section className="section-light py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <ScrollReveal>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                  Further Reading
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                  Related{' '}
                  <span className="gradient-text">Articles</span>
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
              {relatedArticles.map((article, i) => (
                <ScrollReveal key={article.slug} delay={i * 100}>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="card-premium bg-white h-full block group hover:shadow-lg transition-all duration-300"
                  >
                    <h3 className="text-lg md:text-xl font-semibold font-heading mb-3 group-hover:text-primary-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-600 mb-4">
                      {article.description}
                    </p>
                    <span className="text-sm font-medium text-primary-600 group-hover:text-primary-700 inline-flex items-center gap-1">
                      Read article
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* CTA — Dark gradient                                              */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121228] via-primary-900 to-[#121228]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              {d.cta.headline}{' '}
              <span className="gradient-text-light">{d.cta.headlineHighlight}</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              {d.cta.description}
            </p>
            <Link href="/audit" className="btn-gold">
              {d.cta.ctaPrimary}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
