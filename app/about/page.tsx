"use client"

import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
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

const values = [
  {
    icon: Eye,
    title: 'Clarity Over Complexity',
    description:
      'We explain everything in plain language. No jargon, no confusing reports. You always know what we’re doing and why.',
  },
  {
    icon: BarChart3,
    title: 'Results You Can Measure',
    description:
      'Every naira you spend is tracked. Every campaign is measured. You see exactly what’s working and what’s not.',
  },
  {
    icon: Handshake,
    title: 'Partnership, Not Dependency',
    description:
      'We build your marketing so it belongs to you. Your website, your accounts, your data — always in your control.',
  },
  {
    icon: Heart,
    title: 'Honest Advice',
    description:
      'If something won’t work for your business, we’ll tell you. We’d rather lose a sale than waste your money.',
  },
]

const milestones = [
  { number: '50+', label: 'Businesses Served' },
  { number: '3x', label: 'Average Lead Increase' },
  { number: '98%', label: 'Client Retention' },
  { number: '12', label: 'Industries Covered' },
]

export default function AboutPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-4 py-1.5 mb-8">
              <Sparkles size={14} className="text-[#D4940A]" />
              <span className="text-sm font-medium text-[#D4940A]">
                Our Story
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Built on a simple belief:{' '}
              <span className="gradient-text-light">
                great businesses deserve to be found
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              We started Marketing4Effect because too many good businesses
              were invisible online. That didn’t sit right with us.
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
                      alt="Founder of Marketing4Effect"
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Floating badge */}
                  <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-premium px-4 py-3 flex items-center gap-2">
                    <MessageCircle size={18} className="text-[#4F46E5]" />
                    <span className="text-sm font-semibold text-neutral-900">
                      Let’s talk growth
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Story */}
            <ScrollReveal delay={200}>
              <div>
                <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#4F46E5] mb-4">
                  The Founder
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                  Marketing should be{' '}
                  <span className="gradient-text">simple and effective</span>
                </h2>

                <div className="space-y-4 text-neutral-600 leading-relaxed max-w-xl">
                  <p>
                    I’ve spent years watching talented business owners struggle
                    with one thing: getting found by the people who need them.
                    They had great products, excellent service, and real expertise
                    — but nobody could find them online.
                  </p>
                  <p>
                    The marketing industry didn’t help. Too much jargon, too
                    many promises, and not enough plain talk about what actually
                    works. I started Marketing4Effect to change that.
                  </p>
                  <p>
                    Our approach is straightforward: understand your market, build
                    a strong presence, bring in real customers, and keep growing
                    month after month. No mystery, no fluff — just clear
                    marketing that you can see working.
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-[#D4940A] font-semibold hover:gap-3 transition-all duration-300"
                  >
                    Start a conversation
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
            {milestones.map((stat, i) => (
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
                What We Stand For
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                Our values shape{' '}
                <span className="gradient-text">everything we do</span>
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                These aren’t just words on a wall. They’re the promises
                we make to every client and the standards we hold ourselves to.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 100}>
                <div className="card-premium bg-white group cursor-default h-full">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#9E46E5] mb-6 shadow-lg transition-transform duration-500 group-hover:scale-110">
                    <value.icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-neutral-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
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
                  Why Marketing4Effect
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
                  We’re not like other agencies
                </h2>
                <div className="space-y-4 text-white/60 leading-relaxed max-w-xl">
                  <p>
                    Most agencies sell you a package and disappear. We stay with
                    you, month after month, because marketing isn’t a one-time
                    project — it’s an ongoing effort that needs attention
                    and adjustment.
                  </p>
                  <p>
                    We don’t hide behind complicated reports or industry
                    buzzwords. Every month, you get a clear picture of what we
                    did, what happened, and what we’re doing next.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-6">
                {[
                  {
                    title: 'Plain Language Reports',
                    desc: 'Monthly reports you can actually understand, with clear numbers and honest analysis.',
                  },
                  {
                    title: 'You Own Everything',
                    desc: 'Your website, your accounts, your data. If you ever leave, it all goes with you.',
                  },
                  {
                    title: 'No Long Contracts',
                    desc: 'We earn your business every month. Stay because it’s working, not because you’re locked in.',
                  },
                ].map((item, i) => (
                  <div
                    key={item.title}
                    className="card-dark"
                  >
                    <h3 className="font-heading text-lg font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {item.desc}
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
                    alt="Founder of Marketing4Effect"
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
                  Ready to have a conversation?
                </h2>
                <p className="text-lg text-white/60 mb-8 max-w-lg">
                  No pitch, no pressure. Just an honest look at where your
                  business stands online and what we’d do differently.
                </p>
                <Link href="/contact" className="btn-gold text-lg">
                  Book Your Free Consultation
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
