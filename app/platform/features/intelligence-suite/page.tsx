import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Intelligence Suite — Trust Scores, AI Insights & Voice Intelligence',
  description:
    'The intelligence engine behind our wide-breadth analytics. Trust scoring, AI business insights, voice note transcription, Pidgin-aware sentiment analysis, and cross-domain intelligence from six data sources. Your WhatsApp CRM thinks for you.',
}

export default function FeaturePage() {
  return (
    <>
      {/* HERO */}
      <section className="section-dark pt-40 pb-20 md:pt-40 md:pb-28">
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
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Business Intelligence
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-6">
                <span className="gradient-text-light">Intelligence Suite</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                Your CRM does not just store data — it thinks. This is the intelligence engine that powers our wide-breadth analytics. It reads every conversation and voice note, detects sentiment in English and Pidgin, scores customer trust from seven data points, and generates cross-domain insights by connecting conversations, payments, inventory, and behaviour patterns. The result: a dashboard that tells you not just what happened, but why — and what to do next.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/audit" className="btn-gold">Start Free Trial</Link>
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
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">What It Does</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                A CRM That{' '}<span className="gradient-text">Thinks for You</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">Six cross-domain intelligence features that connect your conversations, payments, inventory, and customer trust into clear decisions and actionable next steps.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Customer Trust Score</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Every customer gets a score from 0 to 100 based on payment speed, order frequency, spending, communication, referrals, and return history. Updated automatically.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">AI Business Insights</h3>
                <p className="text-sm leading-relaxed text-neutral-600">The system analyses your sales, customers, inventory, and payments to spot patterns. It tells you about declining sales days, at-risk customers, seasonal trends, and growth opportunities.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Voice Note Transcription</h3>
                <p className="text-sm leading-relaxed text-neutral-600">When customers send WhatsApp voice notes, AI transcribes them to text instantly. It also extracts action items — orders, complaints, questions — so nothing gets lost.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Dual Analytics Dashboard</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Two views in one: Marketing tab shows campaign performance, engagement, and ROI. Operations tab shows revenue, debts, inventory health, and customer activity.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Configurable Trust Weights</h3>
                <p className="text-sm leading-relaxed text-neutral-600">You decide what matters most. Adjust the weight of payment speed, order frequency, spending, communication, referrals, returns, and loyalty duration.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Priority Recommendations</h3>
                <p className="text-sm leading-relaxed text-neutral-600">AI insights come with priority levels — critical, high, medium, low. The most important actions appear first so you know exactly where to focus.</p>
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
                From Data to{' '}<span className="gradient-text-light">Decisions</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">The intelligence engine works silently in the background, turning every interaction into insight.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">1</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Data Flows In</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">Every transaction, message, payment, and interaction feeds into the cross-domain intelligence engine automatically — connecting six data sources that no other WhatsApp CRM combines.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">2</span>
                  <h3 className="text-lg font-semibold font-heading text-white">AI Analyses Patterns</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">The system looks for trends, anomalies, and opportunities across all your business data.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">3</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Scores Update</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">Customer trust scores recalculate with every new interaction. You always see the latest picture.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">4</span>
                  <h3 className="text-lg font-semibold font-heading text-white">You Get Recommendations</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">Clear, actionable insights appear on your dashboard with priority levels and suggested next steps.</p>
              </div>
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
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Debt tracking, invoicing, inventory, and installment plans powered by the data intelligence analyses.</p>
                <span className="text-xs font-medium text-accent-700 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/growth-tools" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Growth Tools</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Use trust scores to power loyalty tiers and referral rewards automatically.</p>
                <span className="text-xs font-medium text-accent-700 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/analytics" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Analytics Dashboard</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">The dual analytics dashboard where all intelligence insights come together visually.</p>
                <span className="text-xs font-medium text-accent-700 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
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
                  <span className="text-base font-semibold text-white pr-4">How is the trust score calculated?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Seven factors: payment speed (do they pay on time?), order frequency (how often do they buy?), order value (how much do they spend?), communication (do they respond to messages?), referrals (do they bring new customers?), returns (do they return items often?), and loyalty duration (how long have they been your customer?).</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={60}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Can I change what the trust score measures?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Yes. You can adjust the weight of each factor. If payment speed matters most to your business, give it a higher weight. If referrals matter more, increase that instead.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">What kind of insights does the AI provide?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Sales trends (which days and products are growing or declining), customer behaviour (who is at risk of leaving, who is ready for an upsell), inventory alerts (what is running low, what is overstocked), payment patterns (who pays late, seasonal cash flow trends), and engagement analysis (which campaigns work best).</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Does voice transcription work with Nigerian accents?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Yes. The AI model handles Nigerian English, Pidgin, and accented speech. It is not perfect with every accent, but it captures the meaning accurately enough to extract action items.</p>
              </details>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
              Ready to Let Your CRM{' '}
              <span className="gradient-text-light">Think for You?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              Start your free trial today and discover insights hiding in your business data.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/audit" className="btn-gold">Start Free Trial</Link>
              <Link href="/platform" className="btn-outline">Explore All Features</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
