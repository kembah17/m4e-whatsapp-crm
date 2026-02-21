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
  Layers,
  BadgeDollarSign,
  MapPin,
  Award,
} from 'lucide-react'

const featureIcons = [Search, Globe, Users, TrendingUp]
const featureColors = [
  'from-[#4F46E5] to-[#6366f1]',
  'from-[#9E46E5] to-[#a855f7]',
  'from-[#D4940A] to-[#E8B931]',
  'from-[#4F46E5] to-[#9E46E5]',
]

const phaseIcons = [Target, Globe, Users, BarChart3]

const heroFeatureIcons = [Layers, BadgeDollarSign, MapPin, Award]

export default function HomePage() {
  const c = content.home

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Image - z-0 */}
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

        {/* Dark gradient overlay - z-10 */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0F0F1A]/95 via-[#0F0F1A]/80 to-[#0F0F1A]/30" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0F0F1A]/60 via-transparent to-[#0F0F1A]/40" />

        {/* Text Content - z-20 */}
        <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 py-32 w-full">
          <div className="max-w-2xl">
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
              <span className="gradient-text-light">
                {c.hero.headline}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-4">
              {c.hero.subtitle}
            </p>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-10">
              {c.hero.subtitleLine2}
            </p>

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
            <div className="mt-12 flex items-center gap-8 text-white/40 text-sm">
              {c.hero.trustIndicators.map((text) => (
                <div key={text} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D4940A]" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Feature Badges - 4 items */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {c.hero.badges.map((badge, i) => {
              const Icon = heroFeatureIcons[i]
              return (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-5 py-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4940A] to-[#E8B931] flex items-center justify-center">
                    <Icon size={20} className="text-white" />
                  </div>
                  <span className="text-base font-semibold text-white">
                    {badge.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 z-20 bg-gradient-to-t from-[#F8F7F4] to-transparent" />
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="section-light relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#4F46E5] mb-4">
                {c.features.sectionLabel}
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                {c.features.headline}{' '}
                <span className="gradient-text">{c.features.headlineHighlight}</span>
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                {c.features.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {c.features.cards.map((card, i) => {
              const Icon = featureIcons[i]
              const color = featureColors[i]
              return (
                <ScrollReveal key={card.title} delay={i * 100}>
                  <div className="card-premium bg-white group cursor-default h-full">
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${color} mb-6 shadow-lg transition-transform duration-500 group-hover:scale-110`}
                    >
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-neutral-900 mb-3">
                      {card.title}
                    </h3>
                    <p className="text-neutral-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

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
