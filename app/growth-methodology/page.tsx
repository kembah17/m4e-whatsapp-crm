import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'The Compounding Growth Methodology — How It Works',
  description:
    'Most marketing delivers linear returns. Our compounding growth methodology starts with your existing customers, builds structured proof, and creates a system where each customer naturally funds and attracts the next.',
  openGraph: {
    title: 'The Compounding Growth Methodology — Marketing4Effect',
    description:
      'A different approach to business growth: start with what you have, build systems that compound, and let each satisfied customer create the conditions for the next.',
  },
}

export default function GrowthMethodologyPage() {
  return (
    <main className="min-h-screen">
      {/* ---------------------------------------------------------------- */}
      {/* HERO                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-dark pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-6 block">
              Our Methodology
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-8">
              What If Growth Got{' '}
              <span className="gradient-text-light">Easier Over Time?</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-3xl mx-auto mb-4">
              Most marketing delivers linear returns — spend more, get proportionally more. Stop spending, growth stops.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-3xl mx-auto">
              We built a different system. One where each customer naturally creates the conditions for the next — and your cost per customer <em>decreases</em> over time.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* THE PROBLEM                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
              The Problem
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-8 text-neutral-900">
              Why Traditional Marketing{' '}
              <span className="gradient-text">Keeps Getting More Expensive</span>
            </h2>
          </ScrollReveal>

          <div className="space-y-8">
            <ScrollReveal delay={100}>
              <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
                <h3 className="text-xl font-bold text-neutral-900 mb-3">The Linear Trap</h3>
                <p className="text-base leading-relaxed text-neutral-600">
                  Spend ₦500,000 on ads, get 50 customers. Spend ₦1,000,000, get 100 customers. Stop spending, get zero. Every month starts from scratch. Your cost per customer stays flat — or rises as competition increases.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
                <h3 className="text-xl font-bold text-neutral-900 mb-3">The Forgotten Asset</h3>
                <p className="text-base leading-relaxed text-neutral-600">
                  Meanwhile, you’re sitting on your most valuable marketing asset: your existing customers. People who already trust you, already know your quality, and would buy again — if you had a system to reach them. Most businesses have thousands, sometimes millions, in dormant revenue.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
                <h3 className="text-xl font-bold text-neutral-900 mb-3">The Missing Proof</h3>
                <p className="text-base leading-relaxed text-neutral-600">
                  Happy customers are your best salespeople — but only if their satisfaction is captured, structured, and deployed strategically. Without a system, goodwill evaporates. With one, it becomes the most credible marketing material you’ll ever have.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* THE METHODOLOGY                                                   */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
              The Methodology
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
              How Compounding Growth{' '}
              <span className="gradient-text-light">Actually Works</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 mb-12">
              Four stages that build on each other — combining marketing, operations, and finances into one system. Each stage makes the next more powerful.
            </p>
          </ScrollReveal>

          <div className="space-y-12">
            {/* Stage 1 */}
            <ScrollReveal delay={100}>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-accent-500/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent-500">01</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Set Up Your Foundation and Reactivate</h3>
                  <p className="text-base leading-relaxed text-neutral-400">
                    We start by setting up your Business Growth Engine — invoicing, debt tracking, and customer management — so your operations run on proper systems from day one. Then we reactivate your existing customer database using AI-personalised WhatsApp and email sequences. Industry data suggests 15-25% of dormant customers will re-engage when approached correctly. This generates revenue before any advertising spend, while your business operations are already improving.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Stage 2 */}
            <ScrollReveal delay={200}>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-accent-500/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent-500">02</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Convert Satisfaction Into Proof</h3>
                  <p className="text-base leading-relaxed text-neutral-400">
                    When a customer is genuinely happy, that satisfaction has commercial value. Our system screens for satisfaction first — unhappy customers get service recovery, happy ones enter a structured proof collection system. Reviews, testimonials, video stories, and referrals — all captured systematically, not as favours.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Stage 3 */}
            <ScrollReveal delay={300}>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-accent-500/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent-500">03</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Fund Growth With Recovered Revenue</h3>
                  <p className="text-base leading-relaxed text-neutral-400">
                    Revenue from reactivated customers funds targeted campaigns and operational improvements. Those campaigns use real customer proof — not stock photos and generic claims — to attract new customers. Meanwhile, your support desk handles customer issues, your inventory stays tracked, and your finances are visible in real time. The marketing budget comes from revenue the system already generated, not from your operating capital.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Stage 4 */}
            <ScrollReveal delay={400}>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-accent-500/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent-500">04</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Let the System Compound</h3>
                  <p className="text-base leading-relaxed text-neutral-400">
                    New customers enter the same cycle: they buy, they’re satisfied, their satisfaction generates proof, that proof attracts more customers. Each cycle strengthens the next. Month three outperforms month one without additional investment. Your cost per customer decreases as the system matures.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* COMPARISON                                                        */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block text-center">
              The Difference
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-12 text-neutral-900 text-center">
              Linear Marketing vs.{' '}
              <span className="gradient-text">Compounding Growth</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-4 bg-neutral-100 rounded-tl-xl text-sm font-semibold text-neutral-600 w-1/3">Dimension</th>
                    <th className="text-left p-4 bg-neutral-100 text-sm font-semibold text-neutral-600 w-1/3">Linear Marketing</th>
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
                    <td className="p-4 bg-primary-50 text-primary-900">System continues generating from existing base</td>
                  </tr>
                  <tr className="border-b border-neutral-200">
                    <td className="p-4 font-medium text-neutral-900">Month 6 vs Month 1</td>
                    <td className="p-4 text-neutral-600">Same effort, same results</td>
                    <td className="p-4 bg-primary-50 text-primary-900">Less effort, better results</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-neutral-900 rounded-bl-xl">Long-term trajectory</td>
                    <td className="p-4 text-neutral-600">Diminishing returns as competition rises</td>
                    <td className="p-4 bg-primary-50 text-primary-900 rounded-br-xl">Compounding returns as proof and referrals accumulate</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* WHO THIS IS FOR                                                   */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
              Is This Right For You?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-12">
              This Methodology Works Best{' '}
              <span className="gradient-text-light">When You Already Have</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'An Existing Customer Base',
                description: 'Even 200-300 past customers is enough to start. The larger your dormant database, the more powerful the initial reactivation.',
              },
              {
                title: 'A Product or Service People Value',
                description: 'If your customers are genuinely satisfied when they buy from you, this system amplifies that satisfaction into growth.',
              },
              {
                title: 'A Business That Has Been Operating',
                description: 'You have been in business for at least 2-3 years. You have relationships, reputation, and history to build on.',
              },
              {
                title: 'Frustration With Scattered Operations',
                description: 'You have tried ads, social media, or hired help and felt like you were starting from zero every month. You want something that builds.',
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

      {/* ---------------------------------------------------------------- */}
      {/* THE TECHNOLOGY                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
              Powered By Technology We Built
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6 text-neutral-900">
              The Business Growth Engine{' '}
              <span className="gradient-text">Makes It Automatic</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-600 mb-12">
              This methodology is not a manual process. Every stage is powered by our proprietary Business Growth Engine — a platform we built specifically to make compounding growth systematic and measurable.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: 'AI-Personalised Outreach', description: 'WhatsApp and email sequences that adapt based on customer segment, purchase history, and response patterns.' },
              { title: 'Satisfaction Screening', description: 'Automated happiness checks before review requests. Unhappy customers get recovery; happy ones enter the proof system.' },
              { title: 'Proof Collection Engine', description: 'Structured capture of reviews, testimonials, video stories, and referrals — deployed across your marketing automatically.' },
              { title: 'Campaign Automation', description: '14 ready-made templates, automated follow-ups, and behaviour-triggered sequences that run without manual intervention.' },
              { title: 'Real-Time Business Dashboard', description: 'Track campaigns, revenue, outstanding debts, inventory levels, and customer activity. See exactly what your entire business is doing — not just marketing.' },
              { title: 'Financial & Operations Tools', description: 'Built-in invoicing, debt book, inventory tracking, and support desk. Create invoices and send them via WhatsApp. Track who owes what. Monitor stock levels. Handle customer issues — all from one platform.' },
              { title: 'WhatsApp-First Design', description: 'Built for how Nigerian businesses actually communicate. Every feature — from marketing messages to invoice delivery to payment reminders — works through WhatsApp.' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm h-full">
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-600">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <div className="text-center mt-10">
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 text-primary-700 font-semibold hover:text-primary-800 transition-colors"
              >
                Explore the Full Platform
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* CTA                                                               */}
      {/* ---------------------------------------------------------------- */}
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
              We will walk you through exactly how the compounding growth methodology applies to your specific industry, customer base, and business goals. No pitch deck. No pressure. Just a clear, honest review of what is possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-gradient-to-r from-accent-600 to-accent-500 text-white font-semibold hover:from-accent-500 hover:to-accent-400 transition-all duration-300 shadow-lg shadow-accent-500/25"
              >
                Get Your Free Business Technology Review
              </Link>
              <Link
                href="/how-we-work"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-white/20 text-white font-semibold hover:bg-white/5 transition-all duration-300"
              >
                See How We Work
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
