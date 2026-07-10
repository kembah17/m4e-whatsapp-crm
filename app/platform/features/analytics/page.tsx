import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Real-Time Analytics Dashboard | Customer Reactivation Manager | Marketing4Effect',
  description:
    'Track campaign performance, customer engagement, revenue attribution, and RFM scoring. Real-time analytics built for Nigerian businesses.',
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
                <span className="gradient-text-light">Real-Time Analytics Dashboard</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                See exactly what is working and what needs attention. Track campaign performance, customer engagement, and revenue attribution — all in real time, all in plain language.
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
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">Dashboard Features</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Numbers That{' '}<span className="gradient-text">Actually Make Sense</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">No confusing charts or marketing jargon. Every metric is explained in plain language with clear actions you can take.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Campaign Performance</h3>
                <p className="text-sm leading-relaxed text-neutral-600">See how each campaign is performing — messages sent, delivered, read, and responses received. Know which campaigns drive results and which need adjustment.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Customer Engagement Metrics</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Track how your customers interact with your messages. See open rates, response rates, and engagement trends over time. Identify your most engaged customers.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Revenue Attribution</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Connect your campaigns directly to revenue. When a customer buys after receiving a campaign message, the dashboard shows you exactly which campaign drove that sale.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">RFM Customer Scoring</h3>
                <p className="text-sm leading-relaxed text-neutral-600">RFM stands for Recency, Frequency, and Monetary value. The dashboard automatically scores every customer based on buying behaviour — helping you focus on the right people.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Export Reports</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Download your analytics as PDF reports or spreadsheets. Share performance data with your team, your partners, or your accountant in formats they already understand.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Real-Time Updates</h3>
                <p className="text-sm leading-relaxed text-neutral-600">The dashboard updates as events happen. When a message is delivered, when a customer responds, when a sale is made — you see it immediately.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">Business Intelligence</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Understand Your{' '}<span className="gradient-text-light">Customers Better</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">The analytics dashboard does not just show you numbers — it helps you understand what those numbers mean for your business.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Customer Segments</h3>
                <p className="text-sm leading-relaxed text-neutral-400">See your customers grouped by behaviour — loyal regulars, occasional buyers, at-risk customers, and dormant contacts. Each segment gets specific recommendations.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Best Time to Message</h3>
                <p className="text-sm leading-relaxed text-neutral-400">The dashboard analyses when your customers are most likely to read and respond to messages. Send campaigns at the right time for maximum impact.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Campaign Comparison</h3>
                <p className="text-sm leading-relaxed text-neutral-400">Compare different campaigns side by side. See which message styles, offers, and timing produce the best results for your specific audience.</p>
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
                  <span className="text-base font-semibold text-white pr-4">Do I need to understand analytics to use the dashboard?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">No. Every metric includes a plain-language explanation of what it means and why it matters. The dashboard is designed for business owners, not data analysts.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={60}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">What does RFM scoring actually tell me?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">RFM scoring categorises your customers into groups based on buying behaviour. A customer who bought recently, buys frequently, and spends a lot is your "champion." A customer who used to buy but has gone quiet is "at risk." The dashboard does this scoring automatically.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Can I share reports with my team?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Yes. You can export any dashboard view as a PDF report or spreadsheet. You can also set up automated weekly or monthly reports emailed to your team.</p>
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
            <Link href="/platform/features/campaign-templates" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Campaign Templates</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Launch campaigns and track their performance in real time.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/contact-import" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Smart Contact Import</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Build your contact database for richer analytics insights.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/ai-chatbot" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">AI Chatbot</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Track chatbot performance and customer satisfaction scores.</p>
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
