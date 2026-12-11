import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Our Philosophy — The Compounding Growth Methodology',
  description:
    'Why most marketing gets more expensive over time, and how a different approach — starting with existing customers, building structured proof, and creating compounding systems — changes the economics of growth.',
  openGraph: {
    title: 'Our Philosophy — The Compounding Growth Methodology',
    description:
      'A different approach to business growth: start with what you have, build systems that compound, and let each satisfied customer create the conditions for the next.',
  },
}

export default function GrowthMethodologyPage() {
  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="section-dark pt-40 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              Our Philosophy
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-8">
              What If Growth Got{' '}
              <span className="gradient-text-light">Easier Over Time?</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-3xl mx-auto mb-4">
              Most businesses spend money on growth that stops working the moment
              they stop paying. We believe there is a better way — one where
              each customer naturally creates the conditions for the next.
            </p>
            <p className="text-sm text-neutral-400">
              Want to see the practical steps?{' '}
              <Link href="/how-we-work" className="text-accent-500 hover:text-accent-400 underline underline-offset-4 transition-colors">
                See our process
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* THE INSIGHT */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
              The Insight
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-8 text-neutral-900">
              Your Most Valuable Asset Is{' '}
              <span className="gradient-text">Already in Your Phone</span>
            </h2>
          </ScrollReveal>

          <div className="space-y-8">
            <ScrollReveal delay={100}>
              <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
                <h3 className="text-xl font-bold text-neutral-900 mb-3">The Numbers Most Businesses Ignore</h3>
                <p className="text-base leading-relaxed text-neutral-600">
                  Acquiring a new customer costs 5–10 times more than keeping an existing one. Yet most businesses spend 100% of their growth budget chasing strangers while hundreds — sometimes thousands — of past customers sit dormant in spreadsheets, notebooks, and old WhatsApp chats. These people already trust you. They already know your quality. They would buy again if you had a system to reach them.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
                <h3 className="text-xl font-bold text-neutral-900 mb-3">The Satisfaction That Evaporates</h3>
                <p className="text-base leading-relaxed text-neutral-600">
                  Every satisfied customer is a potential marketing asset — a review, a testimonial, a referral, a repeat purchase. But without a system to capture that satisfaction at the right moment, it evaporates. The customer moves on, the goodwill fades, and the next time you need social proof, you start from scratch.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
                <h3 className="text-xl font-bold text-neutral-900 mb-3">The Treadmill Effect</h3>
                <p className="text-base leading-relaxed text-neutral-600">
                  Traditional growth is linear: spend money, get customers, stop spending, growth stops. Every month starts from zero. Your cost per customer stays flat or rises as competition increases. You are running on a treadmill — working harder to stay in the same place.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* THE FOUR PRINCIPLES */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
              Four Principles
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
              The Ideas Behind{' '}
              <span className="gradient-text-light">Compounding Growth</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 mb-12">
              These are not marketing tactics. They are principles that change the
              economics of how your business grows.
            </p>
          </ScrollReveal>

          <div className="space-y-10">
            <ScrollReveal delay={100}>
              <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-accent-500">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Start With Trust, Not Attention</h3>
                    <p className="text-base leading-relaxed text-neutral-400 mb-4">
                      The most expensive thing in business is earning someone's trust for the first time. Your existing customers have already given you that trust. Starting with them means starting with your highest-value, lowest-cost audience.
                    </p>
                    <p className="text-sm text-neutral-500 italic">
                      This is why we always begin with customer reactivation — not advertising.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-accent-500">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Proof Before Promotion</h3>
                    <p className="text-base leading-relaxed text-neutral-400 mb-4">
                      Real customer stories convert better than any creative campaign. But proof does not collect itself. You need a system that screens for satisfaction first, then captures reviews, testimonials, and referrals at the moment when customers are most willing to share.
                    </p>
                    <p className="text-sm text-neutral-500 italic">
                      This is why we build satisfaction screening and structured proof collection into every engagement.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-accent-500">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Revenue Funds Growth</h3>
                    <p className="text-base leading-relaxed text-neutral-400 mb-4">
                      Most growth strategies require you to spend money you have not earned yet. Our approach generates revenue from reactivated customers first, then uses that revenue to fund infrastructure and campaigns. Your growth investment pays for itself as it goes.
                    </p>
                    <p className="text-sm text-neutral-500 italic">
                      This is why Package 1 (Customer Reactivation) comes before Package 2 (Online Presence) and Package 3 (Growth Engine).
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-accent-500">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Compound, Don't Campaign</h3>
                    <p className="text-base leading-relaxed text-neutral-400 mb-4">
                      The real power is in the loop. New customers enter the same cycle: they buy, they are satisfied, their satisfaction generates proof, that proof attracts more customers. Each cycle strengthens the next. Month six outperforms month one without additional investment. Your cost per customer decreases as the system matures.
                    </p>
                    <p className="text-sm text-neutral-500 italic">
                      This is why we call it compounding growth — not a marketing campaign.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block text-center">
              The Difference
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-12 text-neutral-900 text-center">
              Linear Growth vs.{' '}
              <span className="gradient-text">Compounding Growth</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-4 bg-neutral-100 rounded-tl-xl text-sm font-semibold text-neutral-600 w-1/3">Dimension</th>
                    <th className="text-left p-4 bg-neutral-100 text-sm font-semibold text-neutral-600 w-1/3">Linear Growth</th>
                    <th className="text-left p-4 bg-primary-900 rounded-tr-xl text-sm font-semibold text-white w-1/3">Compounding Growth</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-neutral-200">
                    <td className="p-4 font-medium text-neutral-900">Starting point</td>
                    <td className="p-4 text-neutral-600">Cold strangers</td>
                    <td className="p-4 bg-primary-50 text-primary-900">Existing customers who trust you</td>
                  </tr>
                  <tr className="border-b border-neutral-200">
                    <td className="p-4 font-medium text-neutral-900">Initial investment</td>
                    <td className="p-4 text-neutral-600">Ad spend from operating capital</td>
                    <td className="p-4 bg-primary-50 text-primary-900">System setup, funded by recovered revenue</td>
                  </tr>
                  <tr className="border-b border-neutral-200">
                    <td className="p-4 font-medium text-neutral-900">Social proof</td>
                    <td className="p-4 text-neutral-600">Stock photos, generic claims</td>
                    <td className="p-4 bg-primary-50 text-primary-900">Real customer stories, collected systematically</td>
                  </tr>
                  <tr className="border-b border-neutral-200">
                    <td className="p-4 font-medium text-neutral-900">Cost per customer</td>
                    <td className="p-4 text-neutral-600">Stays flat or increases</td>
                    <td className="p-4 bg-primary-50 text-primary-900">Decreases over time</td>
                  </tr>
                  <tr className="border-b border-neutral-200">
                    <td className="p-4 font-medium text-neutral-900">When you stop spending</td>
                    <td className="p-4 text-neutral-600">Growth stops immediately</td>
                    <td className="p-4 bg-primary-50 text-primary-900">System continues from existing base</td>
                  </tr>
                  <tr className="border-b border-neutral-200">
                    <td className="p-4 font-medium text-neutral-900">Month 6 vs Month 1</td>
                    <td className="p-4 text-neutral-600">Same effort, same results</td>
                    <td className="p-4 bg-primary-50 text-primary-900">Less effort, better results</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-neutral-900 rounded-bl-xl">Long-term trajectory</td>
                    <td className="p-4 text-neutral-600">Diminishing returns</td>
                    <td className="p-4 bg-primary-50 text-primary-900 rounded-br-xl">Compounding returns</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* WHO THIS IS FOR */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
              Is This Right For You?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-12">
              This Philosophy Works Best{' '}
              <span className="gradient-text-light">When You Already Have</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'An Existing Customer Base',
                description: 'Even 200–300 past customers is enough to start. The larger your dormant database, the more powerful the initial reactivation.',
              },
              {
                title: 'A Product or Service People Value',
                description: 'If your customers are genuinely satisfied when they buy from you, this system amplifies that satisfaction into growth.',
              },
              {
                title: 'A Business With History',
                description: 'You have been operating for at least 2–3 years. You have relationships, reputation, and a track record to build on.',
              },
              {
                title: 'Frustration With Starting Over',
                description: 'You have tried ads, social media, or hired help and felt like every month starts from zero. You want something that builds.',
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white/5 rounded-2xl border border-white/10 p-6 h-full">
                  <div className="flex items-start gap-3 mb-3">
                    <svg className="w-6 h-6 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-400 ml-9">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY REFERENCE (lighter, not duplicate) */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
              Not Just a Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6 text-neutral-900">
              We Built the Technology{' '}
              <span className="gradient-text">to Make It Automatic</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-600 max-w-2xl mx-auto mb-8">
              These principles are not a manual process. Every stage is powered by
              our proprietary Business Growth Engine — a WhatsApp-first platform
              with AI automation, built specifically for how Nigerian businesses
              operate. Invoicing, debt tracking, inventory, support desk, campaigns,
              and customer intelligence — all in one place. Our wide-breadth analytics connects six data domains (conversations, voice notes, payments, inventory, trust scores, and sentiment) to generate insights that no single-domain tool can match.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/platform"
                className="inline-flex items-center justify-center gap-2 text-primary-700 font-semibold hover:text-primary-800 transition-colors"
              >
                Explore the Platform
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/how-we-work"
                className="inline-flex items-center justify-center gap-2 text-primary-700 font-semibold hover:text-primary-800 transition-colors"
              >
                See How We Work
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-6 block">
              See If This Applies To Your Business
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
              Curious How This Would Work{' '}
              <span className="gradient-text-light">For Your Business?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 mb-10 max-w-2xl mx-auto">
              We will walk you through exactly how compounding growth applies to
              your specific industry, customer base, and goals. No pitch deck. No
              pressure. Just a clear, honest review of what is possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/audit"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-gradient-to-r from-accent-600 to-accent-500 text-white font-semibold hover:from-accent-500 hover:to-accent-400 transition-all duration-300 shadow-lg shadow-accent-500/25"
              >
                Get Your Free Business Technology Review
              </Link>
              <Link
                href="/how-we-work"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-white/20 text-white font-semibold hover:bg-white/5 transition-all duration-300"
              >
                See Our Process
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
