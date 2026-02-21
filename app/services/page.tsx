"use client"

import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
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

const phases = [
  {
    id: 'phase-1',
    number: '01',
    title: 'Know Your Market',
    subtitle: 'Research & Strategy',
    description:
      'Before spending a single naira on marketing, we find out exactly who your ideal customers are, what they search for, and where your competitors fall short.',
    color: 'from-[#4F46E5] to-[#6366f1]',
    bgStyle: 'section-dark',
    textColor: 'text-white',
    subtextColor: 'text-white/60',
    deliverables: [
      'Customer research and buyer profiles',
      'Competitor analysis with gap identification',
      'Keyword and search demand mapping',
      'Market positioning strategy',
      'Content and channel recommendations',
      'Clear marketing roadmap',
    ],
    icon: FileSearch,
    secondaryIcons: [Search, BarChart3, Target],
  },
  {
    id: 'phase-2',
    number: '02',
    title: 'Build Your Presence',
    subtitle: 'Website & Brand',
    description:
      'We create a professional online presence that makes the right first impression. Your website, your profiles, your content — all designed to turn visitors into customers.',
    color: 'from-[#9E46E5] to-[#a855f7]',
    bgStyle: 'section-light',
    textColor: 'text-neutral-900',
    subtextColor: 'text-neutral-600',
    deliverables: [
      'Professional website design and build',
      'Mobile-friendly and fast-loading pages',
      'Search engine setup and local listings',
      'Social media profile creation',
      'Brand messaging and tone of voice',
      'Content writing for key pages',
    ],
    icon: Palette,
    secondaryIcons: [Globe, PenTool, Share2],
  },
  {
    id: 'phase-3',
    number: '03',
    title: 'Get Customers',
    subtitle: 'Campaigns & Outreach',
    description:
      'With your presence built, we drive the right people to your door. Targeted campaigns that reach people already looking for what you offer — no wasted budget.',
    color: 'from-[#D4940A] to-[#E8B931]',
    bgStyle: 'section-dark',
    textColor: 'text-white',
    subtextColor: 'text-white/60',
    deliverables: [
      'Google Ads campaign setup and management',
      'Social media advertising',
      'Email marketing sequences',
      'Landing page creation for campaigns',
      'Lead tracking and follow-up systems',
      'Monthly campaign performance reports',
    ],
    icon: Megaphone,
    secondaryIcons: [MousePointerClick, Mail, Users2],
  },
  {
    id: 'phase-4',
    number: '04',
    title: 'Grow Every Month',
    subtitle: 'Ongoing Growth',
    description:
      'Marketing is not a one-time project. We stay with you month after month — tracking results, adjusting campaigns, and finding new ways to grow your business.',
    color: 'from-[#4F46E5] to-[#9E46E5]',
    bgStyle: 'section-cream',
    textColor: 'text-neutral-900',
    subtextColor: 'text-neutral-600',
    deliverables: [
      'Monthly performance dashboard',
      'Campaign adjustments based on data',
      'Fresh content creation',
      'Search ranking improvements',
      'Conversion rate testing',
      'Quarterly strategy reviews',
    ],
    icon: LineChart,
    secondaryIcons: [TrendingUp, RefreshCw, BarChart3],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4F46E5]/5 rounded-full blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-4 py-1.5 mb-8">
              <Sparkles size={14} className="text-[#D4940A]" />
              <span className="text-sm font-medium text-[#D4940A]">
                Our Services
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              A clear path from{' '}
              <span className="gradient-text-light">unknown to unmissable</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              Four phases. One goal. Every step designed to bring you closer
              to the customers who need what you offer.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== PHASES ===== */}
      {phases.map((phase, phaseIndex) => (
        <section
          key={phase.id}
          id={phase.id}
          className={`relative py-24 lg:py-32 overflow-hidden ${phase.bgStyle}`}
        >
          {/* Background decorations for dark sections */}
          {phase.bgStyle === 'section-dark' && (
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-[#4F46E5]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
          )}

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Text side */}
              <div className={phaseIndex % 2 === 1 ? 'lg:order-2' : ''}>
                <ScrollReveal>
                  <div className="flex items-center gap-4 mb-6">
                    <span
                      className={`text-6xl font-heading font-bold bg-gradient-to-br ${phase.color} bg-clip-text text-transparent opacity-30`}
                    >
                      {phase.number}
                    </span>
                    <div>
                      <span
                        className={`text-sm font-semibold uppercase tracking-wider ${
                          phase.bgStyle === 'section-dark'
                            ? 'text-[#D4940A]'
                            : 'text-[#4F46E5]'
                        }`}
                      >
                        {phase.subtitle}
                      </span>
                      <h2
                        className={`font-heading text-3xl md:text-4xl font-bold ${phase.textColor}`}
                      >
                        {phase.title}
                      </h2>
                    </div>
                  </div>

                  <p
                    className={`text-lg leading-relaxed mb-8 max-w-xl ${phase.subtextColor}`}
                  >
                    {phase.description}
                  </p>

                  <Link
                    href="/pricing#pricing-cards"
                    className="inline-flex items-center gap-2 text-[#D4940A] font-semibold hover:gap-3 transition-all duration-300"
                  >
                    See pricing for this phase
                    <ArrowRight size={18} />
                  </Link>
                </ScrollReveal>
              </div>

              {/* Deliverables card side */}
              <div className={phaseIndex % 2 === 1 ? 'lg:order-1' : ''}>
                <ScrollReveal delay={200}>
                  <div
                    className={`rounded-2xl p-8 ${
                      phase.bgStyle === 'section-dark'
                        ? 'bg-white/5 border border-white/10'
                        : 'bg-white shadow-premium'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${phase.color} shadow-lg`}
                      >
                        <phase.icon size={22} className="text-white" />
                      </div>
                      <h3
                        className={`font-heading text-lg font-bold ${phase.textColor}`}
                      >
                        What You Get
                      </h3>
                    </div>

                    <ul className="space-y-4">
                      {phase.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2
                            size={18}
                            className={`flex-shrink-0 mt-0.5 ${
                              phase.bgStyle === 'section-dark'
                                ? 'text-[#D4940A]'
                                : 'text-[#4F46E5]'
                            }`}
                          />
                          <span
                            className={`text-sm leading-relaxed ${phase.subtextColor}`}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Secondary icons */}
                    <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/10">
                      {phase.secondaryIcons.map((Icon, i) => (
                        <div
                          key={i}
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            phase.bgStyle === 'section-dark'
                              ? 'bg-white/5'
                              : 'bg-neutral-100'
                          }`}
                        >
                          <Icon
                            size={18}
                            className={
                              phase.bgStyle === 'section-dark'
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
      ))}

      {/* ===== CTA ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to get started?
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              Book a free consultation and we’ll walk you through exactly
              how each phase would work for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-gold text-lg">
                Book Your Free Consultation
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link href="/pricing#pricing-cards" className="btn-outline text-lg">
                View Pricing
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
