"use client"

import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { content } from '@/app/content'
import {
  Search,
  Globe,
  Users,
  TrendingUp,
  ArrowRight,
  Star,
  CheckCircle2,
  Sparkles,
  Target,
  BarChart3,
} from 'lucide-react'

const featureIcons = [Search, Globe, Users, TrendingUp]
const featureColors = [
  'from-[#4F46E5] to-[#6366f1]',
  'from-[#9E46E5] to-[#a855f7]',
  'from-[#D4940A] to-[#E8B931]',
  'from-[#4F46E5] to-[#9E46E5]',
]

const phaseIcons = [Target, Globe, Users, BarChart3]

export default function HomePage() {
  const c = content.home

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[85vh] flex flex-col">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-photo.png"
            alt={c.hero.imageAlt}
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
        </div>

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0F0F1A]/95 via-[#0F0F1A]/80 to-[#0F0F1A]/30 opacity-70 md:opacity-100" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0F0F1A]/80 via-transparent to-[#0F0F1A]/40 opacity-75 md:opacity-100" />

        {/* Main hero content - centered vertically in the upper portion */}
        <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 pt-44 pb-8 w-full flex flex-col justify-center">
          <div className="max-w-2xl">
            {/* Headline - 3 distinct lines */}
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1]">
              <span className="block gradient-text-line1">
                {c.hero.headlineLine1}
              </span>
              <span className="block gradient-text-line2">
                {c.hero.headlineLine2}
              </span>
              <span className="block gradient-text-line3">
                {c.hero.headlineLine3}
              </span>
            </h1>

            {/* Sub-text - clearly separated from headline */}
            <div className="mt-10 mb-12">
              <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl">
                {c.hero.subtitle}
              </p>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mt-3">
                {c.hero.subtitleLine2}
              </p>
            </div>

            {/* CTA buttons - clearly separated from sub-text */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-gold text-lg">
                {c.hero.ctaPrimary}
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link href="/services" className="btn-outline text-lg">
                {c.hero.ctaSecondary}
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-6 text-white/50 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#D4940A]" />
                <span>No Long-Term Contracts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#D4940A]" />
                <span>Results in 60 Days</span>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#D4940A]" />
                <span>Revenue-Share Option</span>
              </div>
            </div>
          </div>
        </div>

        {/* Value cards - half visible at bottom of hero to encourage scrolling */}
        <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 w-full pb-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ transform: 'translateY(35%)' }}>
            {c.features.cards.map((card, i) => {
              const Icon = featureIcons[i]
              const color = featureColors[i]
              return (
                <div
                  key={card.title}
                  className="card-premium bg-white/80 backdrop-blur-sm group cursor-default h-full shadow-xl"
                >
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${color} mb-5 shadow-lg transition-transform duration-500 group-hover:scale-110`}
                  >
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-neutral-900 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed text-sm">
                    {card.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== SPACER for the overlapping cards ===== */}
      <div className="section-light h-40 lg:h-48" />

      {/* ===== HOW IT WORKS SECTION ===== */}
      <section className="section-dark relative py-24 lg:py-32 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#4F46E5]/10 to-[#9E46E5]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#D4940A] mb-4">
                {c.howItWorks.sectionLabel}
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
                {c.howItWorks.headline}{' '}
                <span className="gradient-text-light">{c.howItWorks.headlineHighlight}</span>
              </h2>
              <p className="text-lg text-white/60 max-w-2xl mx-auto">
                {c.howItWorks.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.howItWorks.phases.map((phase, i) => {
              const Icon = phaseIcons[i]
              return (
                <ScrollReveal key={phase.number} delay={i * 120}>
                  <div className="card-dark group cursor-default h-full">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl font-heading font-bold text-[#D4940A]/30">
                        {phase.number}
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-r from-[#D4940A]/20 to-transparent" />
                    </div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 mb-5 transition-colors duration-500 group-hover:border-[#D4940A]/30">
                      <Icon size={22} className="text-[#4F46E5]" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white mb-3">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

          <ScrollReveal delay={500}>
            <div className="text-center mt-12">
              <Link href="/services" className="btn-gold">
                {c.howItWorks.cta}
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="section-cream relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#9E46E5] mb-4">
                {c.testimonials.sectionLabel}
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                {c.testimonials.headline}{' '}
                <span className="gradient-text">{c.testimonials.headlineHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.testimonials.items.map((testimonial, i) => (
              <ScrollReveal key={testimonial.name} delay={i * 100}>
                <div className="card-premium bg-white h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star
                        key={j}
                        size={18}
                        className="fill-[#D4940A] text-[#D4940A]"
                      />
                    ))}
                  </div>
                  <blockquote className="text-neutral-700 leading-relaxed mb-6 flex-1">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="pt-6 border-t border-neutral-100">
                    <p className="font-heading font-semibold text-neutral-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-neutral-500">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-4 py-1.5 mb-8">
              <Sparkles size={14} className="text-[#D4940A]" />
              <span className="text-sm font-medium text-[#D4940A]">
                {c.cta.badge}
              </span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {c.cta.headline}{' '}
              <span className="gradient-text-light">{c.cta.headlineHighlight}</span>
            </h2>

            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              {c.cta.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-gold text-lg animate-glow-pulse">
                {c.cta.ctaPrimary}
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
