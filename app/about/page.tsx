import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const c = content.about


export const metadata: Metadata = {
  title: 'About — AI-Powered Customer Growth for Nigerian Businesses',
  description: 'Meet the team behind Marketing4Effect. We build AI-powered business growth systems — marketing, operations, and finances — that help established Nigerian businesses acquire, retain, and grow from their customers.',
}

export default function AboutPage() {
  return (
    <>
      {/* ================================================================ */}
      {/* HERO — All text + avatar in one unified section                  */}
      {/* ================================================================ */}
      <section className="section-dark pt-40 pb-20 md:pb-28 md:pt-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/stock/about-hero.jpg" alt="Team collaboration in Lagos office" fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121228]/80 via-[#121228]/60 to-[#121228]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121228]/90 via-transparent to-[#121228]/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Top: Badge + Headline centered */}
          <ScrollReveal>
            <div className="text-center mb-12 md:mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                {c.hero.badge}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-4">
                {c.hero.headline}{' '}
                <span className="gradient-text-light">{c.hero.headlineHighlight}</span>
              </h1>
            </div>
          </ScrollReveal>

          {/* Content: Avatar + All paragraphs side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            {/* Left: Avatar (40%) */}
            <ScrollReveal animation="fade-left" className="lg:col-span-2">
              <div className="relative">
                <div className="relative w-full max-w-sm mx-auto aspect-square rounded-2xl overflow-hidden gold-ring">
                  <Image
                    src="/images/avatar.png"
                    alt={c.founder.avatarAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 md:right-4 bg-accent-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg animate-float">
                  {c.founder.floatingBadge}
                </div>
              </div>
            </ScrollReveal>

            {/* Right: All text content (60%) */}
            <ScrollReveal animation="fade-right" className="lg:col-span-3">
              <div>
                <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                  {c.founder.sectionLabel}
                </span>
                {c.founder.headline && (
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
                    {c.founder.headline}{' '}
                    <span className="gradient-text-light">{c.founder.headlineHighlight}</span>
                  </h2>
                )}
                {/* Hero description as first paragraph */}
                <p className="text-base md:text-lg leading-relaxed text-neutral-300 mb-5">
                  {c.hero.description}
                </p>
                {/* Founder paragraphs */}
                <div className="space-y-5">
                  {c.founder.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-base md:text-lg leading-relaxed text-neutral-300"
                      dangerouslySetInnerHTML={{ __html: paragraph }}
                    />
                  ))}
                </div>
                <div className="mt-8">
                  <Link href="/audit" className="btn-gold">
                    {c.founder.ctaText}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Milestones section intentionally omitted */}

      {/* ================================================================ */}
      {/* VALUES — Light (cream)                                           */}
      {/* ================================================================ */}
      <section className="section-cream py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {c.values.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {c.values.headline}{' '}
                <span className="gradient-text">{c.values.headlineHighlight}</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                {c.values.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {c.values.items.map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card-premium bg-white h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 flex items-center justify-center mb-6">
                    <span className="text-xl font-bold gradient-text">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold font-heading mb-3">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* WHY US — Dark                                                    */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                {c.whyUs.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-8">
                {c.whyUs.headline}
              </h2>
              {c.whyUs.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-base md:text-lg leading-relaxed text-neutral-400 mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {c.whyUs.differentiators.map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card-dark h-full">
                  <div className="w-10 h-10 rounded-full bg-accent-500/10 flex items-center justify-center mb-5">
                    <svg className="w-5 h-5 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold font-heading text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CTA — Gradient                                                   */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-[#121228] to-primary-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,148,10,0.08),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            {/* Avatar */}
            <ScrollReveal animation="fade-left">
              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-accent-500/30 flex-shrink-0">
                <Image
                  src="/images/avatar.png"
                  alt={c.cta.avatarAlt}
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
            </ScrollReveal>

            {/* Content */}
            <ScrollReveal animation="fade-right">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading text-white mb-4">
                  {c.cta.headline}
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-neutral-400 mb-8 max-w-xl">
                  {c.cta.description}
                </p>
                <Link href="/audit" className="btn-gold">
                  {c.cta.ctaPrimary}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
