"use client"

import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { content } from '@/app/content'
import {
  ArrowRight,
  Sparkles,
  Heart,
  Eye,
  Target,
  Handshake,
  BarChart3,
  MessageCircle,
} from 'lucide-react'

const valueIcons = [Eye, BarChart3, Handshake, Heart]

export default function AboutPage() {
  const c = content.about

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative py-20 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-4 py-1.5 mb-8">
              <Sparkles size={14} className="text-[#D4940A]" />
              <span className="text-sm font-medium text-[#D4940A]">
                {c.hero.badge}
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {c.hero.headline}{' '}
              <span className="gradient-text-light">
                {c.hero.headlineHighlight}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              {c.hero.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FOUNDER STORY ===== */}
      <section className="section-light relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Avatar */}
            <ScrollReveal>
              <div className="flex justify-center lg:justify-start">
                <div className="relative">
                  {/* Decorative ring */}
                  <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-[#4F46E5]/20 via-[#9E46E5]/10 to-[#D4940A]/20 blur-xl" />
                  <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden ring-4 ring-[#D4940A]/50 shadow-2xl transform -rotate-3">
                    <Image
                      src="/images/avatar.png"
                      alt={c.founder.avatarAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Floating badge */}
                  <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-premium px-4 py-3 flex items-center gap-2">
                    <MessageCircle size={18} className="text-[#4F46E5]" />
                    <span className="text-sm font-semibold text-neutral-900">
                      {c.founder.floatingBadge}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Story */}
            <ScrollReveal delay={200}>
              <div>
                <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#4F46E5] mb-4">
                  {c.founder.sectionLabel}
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                  {c.founder.headline}{' '}
                  <span className="gradient-text">{c.founder.headlineHighlight}</span>
                </h2>

                <div className="space-y-4 text-neutral-600 leading-relaxed max-w-xl">
                  {c.founder.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-[#D4940A] font-semibold hover:gap-3 transition-all duration-300"
                  >
                    {c.founder.ctaText}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== MILESTONES ===== */}
      <section className="section-dark relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/5 via-transparent to-[#9E46E5]/5" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {c.milestones.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 100}>
                <div className="text-center">
                  <div className="font-heading text-4xl md:text-5xl font-bold gradient-text-light mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/50 text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="section-cream relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#9E46E5] mb-4">
                {c.values.sectionLabel}
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                {c.values.headline}{' '}
                <span className="gradient-text">{c.values.headlineHighlight}</span>
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                {c.values.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {c.values.items.map((value, i) => {
              const Icon = valueIcons[i]
              return (
                <ScrollReveal key={value.title} delay={i * 100}>
                  <div className="card-premium bg-white group cursor-default h-full">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#9E46E5] mb-6 shadow-lg transition-transform duration-500 group-hover:scale-110">
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-neutral-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-neutral-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section className="section-dark relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#D4940A]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#D4940A] mb-4">
                  {c.whyUs.sectionLabel}
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
                  {c.whyUs.headline}
                </h2>
                <div className="space-y-4 text-white/60 leading-relaxed max-w-xl">
                  {c.whyUs.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-6">
                {c.whyUs.differentiators.map((item) => (
                  <div
                    key={item.title}
                    className="card-dark"
                  >
                    <h3 className="font-heading text-lg font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Small avatar */}
            <ScrollReveal>
              <div className="flex-shrink-0">
                <div className="w-48 h-48 rounded-full overflow-hidden ring-4 ring-[#D4940A]/50 shadow-2xl transform -rotate-3">
                  <Image
                    src="/images/avatar.png"
                    alt={c.cta.avatarAlt}
                    width={192}
                    height={192}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="text-center lg:text-left">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
                  {c.cta.headline}
                </h2>
                <p className="text-lg text-white/60 mb-8 max-w-lg">
                  {c.cta.description}
                </p>
                <Link href="/contact" className="btn-gold text-lg">
                  {c.cta.ctaPrimary}
                  <ArrowRight size={20} className="ml-2" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
