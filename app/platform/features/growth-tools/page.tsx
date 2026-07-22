import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Growth Tools \u2014 Loyalty Programme, Referrals & Nigerian Localisation | Marketing4Effect',
  description:
    'Loyalty programmes, referral rewards, Nigerian contact fields, and tier-based access. Tools that help your business grow through your existing customers.',
}

export default function FeaturePage() {
  return (
    <>
      {/* HERO */}
      <section className="section-dark pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl">
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 text-sm text-accent-500 hover:text-accent-400 transition-colors mb-8"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to Platform
              </Link>
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Customer Growth
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-6">
                <span className="gradient-text-light">Growth Tools</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                Turn happy customers into your best salespeople. Reward loyalty automatically, track referrals, and know your customers better with Nigerian-specific contact fields. Growth that compounds.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/book" className="btn-gold">Start Free Trial</Link>
                <Link href="/platform#crm-pricing" className="btn-outline">See Pricing</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* WHAT IT DOES */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">What It Does</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Grow Through{' '}<span className="gradient-text">Your Customers</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">Six tools that turn one-time buyers into repeat customers and repeat customers into advocates who bring you new business.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Loyalty Programme</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Customers earn points for purchases, referrals, and reviews. Four tiers \u2014 Bronze, Silver, Gold, Platinum \u2014 with increasing discounts and benefits. Fully configurable.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Referral Programme</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Give customers unique referral codes. When their referral makes a purchase, both get rewarded \u2014 points, discounts, or cashback. Track everything on a leaderboard.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Nigerian Contact Fields</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Store state, LGA (Local Government Area), city, birthday, occupation, referral source, and preferred language (English, Pidgin, Yoruba, Igbo, Hausa) for every contact.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Tier-Based Access</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Features unlock based on your subscription tier. Starter gets the essentials. Professional adds financial tools. Business adds growth and AI features. Clear upgrade paths.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Points Configuration</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Set how many points per naira spent, per referral, per review, and per birthday. Configure point expiry, minimum redemption, and maximum discount percentages.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Reward Redemption</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Customers redeem points for discounts on their next purchase. You set the conversion rate. The system applies discounts automatically and tracks redemption history.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">How It Works</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Set It Up,{' '}<span className="gradient-text-light">Watch It Grow</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">Ten minutes of setup. Months of compounding growth from loyal, referring customers.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">1</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Set Your Rules</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">Configure point values, tier thresholds, referral rewards, and redemption rates. Takes about 10 minutes.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">2</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Customers Earn Automatically</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">Every purchase, referral, and review earns points. Customers get WhatsApp notifications when they earn or level up.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">3</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Track on the Leaderboard</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">See your top referrers, most loyal customers, and programme performance at a glance.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">4</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Customers Redeem Rewards</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">When customers are ready, they redeem points for discounts. The system handles the calculation and applies it to their next order.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
                Frequently Asked{' '}
                <span className="gradient-text-light">Questions</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            <ScrollReveal delay={0}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">How do customers know about the loyalty programme?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">When you activate the programme, the system can send a WhatsApp broadcast to all your contacts explaining how it works. New contacts get an automatic welcome message with their referral code.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={60}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Can I customise the tier names and benefits?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">The four tiers (Bronze, Silver, Gold, Platinum) have default thresholds, but you can adjust the points required for each tier and the discount percentage at each level.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Why do you collect state and LGA?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Nigerian businesses often need to segment customers by location \u2014 for delivery zones, regional promotions, or understanding where their customers come from. State and LGA fields make this easy.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">What happens when I upgrade my subscription tier?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">New features unlock immediately. Your existing data is preserved. The system shows you what is new and guides you through setup.</p>
              </details>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* RELATED FEATURES */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight font-heading mb-4">
                Explore More{' '}<span className="gradient-text">Features</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/platform/features/financial-tools" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Financial Tools</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Debt tracking, invoicing, and inventory management that feeds into your growth data.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/intelligence-suite" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Intelligence Suite</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Trust scores and AI insights that power smarter loyalty and referral decisions.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/ai-chatbot" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">AI-Powered Chatbot</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Automate customer conversations while your growth tools work in the background.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
              Ready to Turn Customers Into{' '}
              <span className="gradient-text-light">Growth Engines?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              Start your free trial today and build a loyalty programme that grows your business on autopilot.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/book" className="btn-gold">Start Free Trial</Link>
              <Link href="/platform" className="btn-outline">Explore All Features</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
