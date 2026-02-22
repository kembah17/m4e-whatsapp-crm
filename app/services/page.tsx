"use client"

import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { content } from '@/app/content'
import {
  Search,
  BarChart3,
  Users2,
  Globe,
  TrendingUp,
  FileSearch,
  Palette,
  Megaphone,
  LineChart,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
  PenTool,
  Share2,
  Mail,
  MousePointerClick,
  RefreshCw,
} from 'lucide-react'

const phaseVisuals = [
  {
    id: 'phase-1',
    color: 'from-[#4F46E5] to-[#6366f1]',
    bgStyle: 'section-dark',
    textColor: 'text-white',
    subtextColor: 'text-white/60',
    icon: FileSearch,
    secondaryIcons: [Search, BarChart3, Target],
  },
  {
    id: 'phase-2',
    color: 'from-[#9E46E5] to-[#a855f7]',
    bgStyle: 'section-light',
    textColor: 'text-neutral-900',
    subtextColor: 'text-neutral-600',
    icon: Palette,
    secondaryIcons: [Globe, PenTool, Share2],
  },
  {
    id: 'phase-3',
    color: 'from-[#D4940A] to-[#E8B931]',
    bgStyle: 'section-dark',
    textColor: 'text-white',
    subtextColor: 'text-white/60',
    icon: Megaphone,
    secondaryIcons: [MousePointerClick, Mail, Users2],
  },
  {
    id: 'phase-4',
    color: 'from-[#4F46E5] to-[#9E46E5]',
    bgStyle: 'section-cream',
    textColor: 'text-neutral-900',
    subtextColor: 'text-neutral-600',
    icon: LineChart,
    secondaryIcons: [TrendingUp, RefreshCw, BarChart3],
  },
]

export default function ServicesPage() {
  const c = content.services

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative py-20 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4F46E5]/5 rounded-full blur-3xl" />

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
              <span className="gradient-text-light">{c.hero.headlineHighlight}</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              {c.hero.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== PHASES ===== */}
      {c.phases.map((phase, phaseIndex) => {
        const visual = phaseVisuals[phaseIndex]
        return (
          <section
            key={visual.id}
            id={visual.id}
            className={`relative py-24 lg:py-32 overflow-hidden ${visual.bgStyle}`}
          >
            {/* Background decorations for dark sections */}
            {visual.bgStyle === 'section-dark' && (
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-[#4F46E5]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
            )}

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Text side */}
                <div className={phaseIndex % 2 === 1 ? 'lg:order-2' : ''}>
                  <ScrollReveal>
                    <div className="flex items-center gap-4 mb-6">
                      <span
                        className={`text-6xl font-heading font-bold bg-gradient-to-br ${visual.color} bg-clip-text text-transparent opacity-30`}
                      >
                        {phase.number}
                      </span>
                      <div>
                        <span
                          className={`text-sm font-semibold uppercase tracking-wider ${
                            visual.bgStyle === 'section-dark'
                              ? 'text-[#D4940A]'
                              : 'text-[#4F46E5]'
                          }`}
                        >
                          {phase.subtitle}
                        </span>
                        <h2
                          className={`font-heading text-3xl md:text-4xl font-bold ${visual.textColor}`}
                        >
                          {phase.title}
                        </h2>
                      </div>
                    </div>

                    <p
                      className={`text-lg leading-relaxed mb-8 max-w-xl ${visual.subtextColor}`}
                    >
                      {phase.description}
                    </p>

                    <Link
                      href="/pricing#pricing-cards"
                      className="inline-flex items-center gap-2 text-[#D4940A] font-semibold hover:gap-3 transition-all duration-300"
                    >
                      {phase.pricingLink}
                      <ArrowRight size={18} />
                    </Link>
                  </ScrollReveal>
                </div>

                {/* Deliverables card side */}
                <div className={phaseIndex % 2 === 1 ? 'lg:order-1' : ''}>
                  <ScrollReveal delay={200}>
                    <div
                      className={`rounded-2xl p-8 ${
                        visual.bgStyle === 'section-dark'
                          ? 'bg-white/5 border border-white/10'
                          : 'bg-white shadow-premium'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div
                          className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${visual.color} shadow-lg`}
                        >
                          <visual.icon size={22} className="text-white" />
                        </div>
                        <h3
                          className={`font-heading text-lg font-bold ${visual.textColor}`}
                        >
                          {phase.whatYouGet}
                        </h3>
                      </div>

                      <ul className="space-y-4">
                        {phase.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2
                              size={18}
                              className={`flex-shrink-0 mt-0.5 ${
                                visual.bgStyle === 'section-dark'
                                  ? 'text-[#D4940A]'
                                  : 'text-[#4F46E5]'
                              }`}
                            />
                            <span
                              className={`text-sm leading-relaxed ${visual.subtextColor}`}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Secondary icons */}
                      <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/10">
                        {visual.secondaryIcons.map((Icon, i) => (
                          <div
                            key={i}
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              visual.bgStyle === 'section-dark'
                                ? 'bg-white/5'
                                : 'bg-neutral-100'
                            }`}
                          >
                            <Icon
                              size={18}
                              className={
                                visual.bgStyle === 'section-dark'
                                  ? 'text-white/40'
                                  : 'text-neutral-400'
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* ===== CTA ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              {c.cta.headline}
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              {c.cta.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-gold text-lg">
                {c.cta.ctaPrimary}
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link href="/pricing#pricing-cards" className="btn-outline text-lg">
                {c.cta.ctaSecondary}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
