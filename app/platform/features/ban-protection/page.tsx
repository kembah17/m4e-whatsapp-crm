import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'WhatsApp Ban Protection | Customer Reactivation Manager | Marketing4Effect',
  description:
    'Protect your WhatsApp Business number with automatic rate limiting, quality score monitoring, warm-up sequences, and 7 built-in safety rules.',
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
                Platform Feature
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-6">
                <span className="gradient-text-light">WhatsApp Ban Protection</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                Your WhatsApp Business number is your most valuable marketing asset. Our ban protection engine keeps it safe with automatic rate limiting, quality monitoring, and seven built-in safety rules — so you can message confidently.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/book" className="btn-gold">Start Free Trial</Link>
                <Link href="/platform#crm-pricing" className="btn-outline">See Pricing</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">Protection Features</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Seven Safety Rules{' '}<span className="gradient-text">Working Automatically</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">WhatsApp bans accounts that send too many messages too fast, or messages that customers report as spam. Our protection engine prevents both — automatically.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Automatic Rate Limiting</h3>
                <p className="text-sm leading-relaxed text-neutral-600">The system controls how many messages are sent per minute, per hour, and per day. It stays within WhatsApp's limits — even during large campaigns.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Quality Score Monitoring</h3>
                <p className="text-sm leading-relaxed text-neutral-600">WhatsApp assigns a quality score to every business number. Our system monitors your score in real time and automatically slows down messaging if the score drops.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Warm-Up Sequences</h3>
                <p className="text-sm leading-relaxed text-neutral-600">New WhatsApp Business numbers need to build trust gradually. The system starts with small volumes and increases slowly over days and weeks — just like WhatsApp expects.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Template Compliance Checking</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Before any message template goes out, the system checks it against WhatsApp's content policies. Prohibited content and policy violations are flagged before they cause problems.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Opt-Out Management</h3>
                <p className="text-sm leading-relaxed text-neutral-600">When a customer says "stop" or "unsubscribe," the system immediately removes them from future campaigns. Respecting opt-outs protects your number.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Delivery Time Optimisation</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Messages are spread across optimal time windows rather than sent in bulk. This mimics natural messaging patterns and avoids sudden spikes that trigger detection systems.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">Why This Matters</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                A Banned Number Means{' '}<span className="gradient-text-light">Lost Revenue</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">If WhatsApp bans your business number, you lose access to every customer conversation, every contact, and every campaign — instantly.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Your Number Is Your Business</h3>
                <p className="text-sm leading-relaxed text-neutral-400">For many Nigerian businesses, the WhatsApp number is the primary way customers reach them. Losing it means losing the ability to communicate with your entire customer base.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Bans Are Hard to Reverse</h3>
                <p className="text-sm leading-relaxed text-neutral-400">WhatsApp bans are often permanent. Even when appeals succeed, the process takes weeks — weeks during which your business cannot reach its customers.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Prevention Costs Nothing Extra</h3>
                <p className="text-sm leading-relaxed text-neutral-400">Ban protection is built into every plan at no additional cost. It runs automatically in the background. You do not need to configure or monitor anything.</p>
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
                  <span className="text-base font-semibold text-white pr-4">Can I still get banned even with ban protection?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">The protection engine dramatically reduces the risk, but no system can guarantee 100% immunity. If you manually send prohibited content or many customers report your messages as spam, WhatsApp may still take action.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={60}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Does ban protection slow down my campaigns?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">It paces your campaigns to stay within safe limits, which may mean a large campaign takes hours instead of minutes. However, this pacing actually improves delivery rates.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">What are the seven safety rules?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">The seven rules are: (1) message rate limiting per minute/hour/day, (2) quality score monitoring with automatic pause, (3) warm-up enforcement for new numbers, (4) template compliance pre-check, (5) opt-out immediate processing, (6) delivery time spreading, and (7) recipient engagement scoring.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Is ban protection included in all plans?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Yes. Ban protection is active on every plan — Starter, Professional, and Business — at no additional cost. We consider it essential for every business using WhatsApp marketing.</p>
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
            <Link href="/platform/features/whatsapp-inbox" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">WhatsApp Inbox</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Manage conversations safely from a professional inbox.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/campaign-templates" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Campaign Templates</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Pre-approved templates that comply with WhatsApp policies.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/analytics" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Analytics Dashboard</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Monitor your quality score and delivery metrics in real time.</p>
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
              Ready to Try the{' '}
              <span className="gradient-text-light">Customer Reactivation Manager?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              Start your free trial today or book a call to see how it works for your business.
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
