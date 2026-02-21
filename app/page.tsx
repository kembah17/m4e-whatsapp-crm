"use client"

import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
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

const features = [
  {
    icon: Search,
    title: 'Find Your Ideal Customers',
    description:
      'We dig into your market to find out exactly who needs what you offer, where they spend time online, and what makes them choose.',
    color: 'from-[#4F46E5] to-[#6366f1]',
  },
  {
    icon: Globe,
    title: 'Build a Presence That Sells',
    description:
      'Your website, your profiles, your content — all working together to make the right first impression and turn visitors into enquiries.',
    color: 'from-[#9E46E5] to-[#a855f7]',
  },
  {
    icon: Users,
    title: 'Bring In Real Customers',
    description:
      'Targeted campaigns that put your business in front of people who are already looking for what you do. No wasted spend.',
    color: 'from-[#D4940A] to-[#E8B931]',
  },
  {
    icon: TrendingUp,
    title: 'Grow Month After Month',
    description:
      "Ongoing support that tracks what works, fixes what doesn't, and keeps your marketing moving forward with clear monthly reports.",
    color: 'from-[#4F46E5] to-[#9E46E5]',
  },
]

const phases = [
  {
    number: '01',
    title: 'Know Your Market',
    description:
      'Deep research into your industry, competitors, and ideal customers. We find the gaps and opportunities others miss.',
    icon: Target,
  },
  {
    number: '02',
    title: 'Build Your Presence',
    description:
      'A professional website, polished profiles, and content that positions you as the clear choice in your market.',
    icon: Globe,
  },
  {
    number: '03',
    title: 'Get Customers',
    description:
      'Targeted advertising and outreach that brings qualified leads to your door — people ready to buy.',
    icon: Users,
  },
  {
    number: '04',
    title: 'Grow Every Month',
    description:
      'Monthly reporting, campaign adjustments, and fresh content that keeps your growth steady and measurable.',
    icon: BarChart3,
  },
]

const heroFeatures = [
  {
    icon: Layers,
    label: '4-Phase System',
  },
  {
    icon: BadgeDollarSign,
    label: 'Performance-Based Pricing',
  },
  {
    icon: MapPin,
    label: 'Nigeria-Focused',
  },
  {
    icon: Award,
    label: 'Real Results',
  },
]

const testimonials = [
  {
    name: 'Adebayo Ogunlesi',
    role: 'CEO, TechBridge Solutions',
    quote:
      'Marketing4Effect transformed how we reach our customers. Within three months, our enquiries doubled and we could actually see where every naira was going.',
    rating: 5,
  },
  {
    name: 'Funke Adeyemi',
    role: 'Founder, GreenLeaf Organics',
    quote:
      "They didn't just build us a website — they built us a system that brings in new customers every week. The monthly reports make it easy to see the value.",
    rating: 5,
  },
  {
    name: 'Chukwuma Eze',
    role: 'Director, Precision Engineering Ltd',
    quote:
      'Before Marketing4Effect, we relied entirely on word of mouth. Now we have a steady stream of qualified leads from our online presence.',
    rating: 5,
  },
]

export default function HomePage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/5 via-transparent to-[#9E46E5]/5" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 py-32 lg:py-0 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* LEFT SIDE - Text Content */}
            <div className="max-w-xl">
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
                <span className="gradient-text-light">
                  We make businesses that need you, know you
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-4">
                We help businesses across Nigeria get found by people who need them.
              </p>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-10">
                Clear strategy. Strong online presence. Real customers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-gold text-lg">
                  Start Growing Today
                  <ArrowRight size={20} className="ml-2" />
                </Link>
                <Link href="/services" className="btn-outline text-lg">
                  See How It Works
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-12 flex items-center gap-8 text-white/40 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D4940A]" />
                  <span>No long-term contracts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D4940A]" />
                  <span>Clear monthly reports</span>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Hero Image */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg lg:max-w-none">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-2xl shadow-black/30">
                  <Image
                    src="/images/hero-photo.png"
                    alt="African business professionals in modern office"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={90}
                  />
                  {/* Subtle gradient overlay on edges only */}
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#0F0F1A]/20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F1A]/30 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>

          {/* Hero Feature Badges - 4 items */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {heroFeatures.map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-5 py-4"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4940A] to-[#E8B931] flex items-center justify-center">
                  <feature.icon size={20} className="text-white" />
                </div>
                <span className="text-base font-semibold text-white">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8F7F4] to-transparent" />
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="section-light relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#4F46E5] mb-4">
                What We Do
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                Everything you need to{' '}
                <span className="gradient-text">get found online</span>
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                From market research to monthly growth — we handle your entire
                online marketing so you can focus on running your business.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 100}>
                <div className="card-premium bg-white group cursor-default h-full">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 shadow-lg transition-transform duration-500 group-hover:scale-110`}
                  >
                    <feature.icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-neutral-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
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
                Our Process
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
                Four phases to{' '}
                <span className="gradient-text-light">real growth</span>
              </h2>
              <p className="text-lg text-white/60 max-w-2xl mx-auto">
                A clear, step-by-step approach that takes you from unknown
                to unmissable in your market.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase, i) => (
              <ScrollReveal key={phase.number} delay={i * 120}>
                <div className="card-dark group cursor-default h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl font-heading font-bold text-[#D4940A]/30">
                      {phase.number}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-[#D4940A]/20 to-transparent" />
                  </div>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 mb-5 transition-colors duration-500 group-hover:border-[#D4940A]/30">
                    <phase.icon size={22} className="text-[#4F46E5]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white mb-3">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={500}>
            <div className="text-center mt-12">
              <Link href="/services" className="btn-gold">
                Explore Our Services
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
                Client Stories
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                Trusted by businesses{' '}
                <span className="gradient-text">across Nigeria</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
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
                Ready to Grow?
              </span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Let{"'"}s make your business{' '}
              <span className="gradient-text-light">impossible to ignore</span>
            </h2>

            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              Book a free consultation and we{"'"}ll show you exactly how
              we{"'"}d grow your business online. No pressure, no jargon —
              just a clear plan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-gold text-lg animate-glow-pulse">
                Book Your Free Consultation
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
