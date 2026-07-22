import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Financial Tools \u2014 Debt Book, Invoices & Inventory | Marketing4Effect',
  description:
    'Track debts, create invoices, manage inventory, and handle installment plans \u2014 all from your WhatsApp CRM. Built for Nigerian businesses.',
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
                Financial Management
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-6">
                <span className="gradient-text-light">Financial Tools</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                Track who owes you, create professional invoices, manage your inventory, and set up installment plans \u2014 all from the same platform you use to message customers. No separate accounting software needed.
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
                Every Naira{' '}<span className="gradient-text">Accounted For</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">From credit sales to inventory counts, these tools replace the notebooks, spreadsheets, and guesswork that cost Nigerian businesses money every day.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Debt & Credit Book</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Track credit sales, loans, and advance payments. See who owes you at a glance. Set automatic WhatsApp reminders for overdue balances. Accept partial payments.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Invoice & Quotation System</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Create invoices, quotations, proforma invoices, receipts, and credit notes. Send via WhatsApp. Track payment status. Professional formatting with your business details.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Inventory Tracking</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Add stock quantities to products. Track every sale, restock, adjustment, return, and transfer. Get WhatsApp alerts when stock runs low or items are about to expire.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Installment Plans</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Create weekly, biweekly, or monthly payment plans. Set grace periods and late fees. The system generates payment schedules and sends automatic reminders.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Receipt Scanner</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Take a photo of a payment receipt. AI reads the amount, date, and reference. Automatically matches it to the correct debt, invoice, or installment.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Price Negotiation Tracking</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Record every price discussion with customers. Track outcomes, discounts given, and negotiation patterns. Know your average discount per customer.</p>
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
                Simple Steps,{' '}<span className="gradient-text-light">Powerful Results</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">No accounting degree required. Record a transaction, and the system handles the rest.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">1</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Record the Transaction</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">When you sell on credit, create an invoice, or add stock, the system records it instantly.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">2</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Automatic Tracking</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">The platform tracks every payment, stock movement, and outstanding balance in real time.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">3</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Smart Reminders</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">Overdue payments, low stock, and upcoming installments trigger automatic WhatsApp notifications.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-dark h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 font-bold text-sm">4</span>
                  <h3 className="text-lg font-semibold font-heading text-white">Snap and Match</h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-400">Take a photo of any payment receipt. AI reads it and matches it to the right record.</p>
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
                  <span className="text-base font-semibold text-white pr-4">Do I need accounting knowledge?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">No. The system uses simple language. \u201cWho owes you\u201d instead of \u201caccounts receivable\u201d. If you can use WhatsApp, you can use this.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={60}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Can I track both who owes me AND who I owe?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Yes. The debt book works both ways. Track credit you have given to customers and credit you have received from suppliers.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">What happens when stock runs out?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">You get a WhatsApp alert when stock drops below your set minimum. You can also set alerts for items approaching their expiry date.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Can customers pay in installments?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Yes. Create a payment plan with any schedule \u2014 weekly, biweekly, monthly, or custom dates. The system tracks each payment and sends reminders automatically.</p>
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
            <Link href="/platform/features/intelligence-suite" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Intelligence Suite</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Customer trust scores, AI insights, and voice transcription that help you make smarter decisions.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/growth-tools" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Growth Tools</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Loyalty programmes, referral rewards, and Nigerian-specific contact fields to grow your customer base.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/campaign-templates" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Campaign Templates</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Ready-made WhatsApp campaign templates to turn your financial data into targeted outreach.</p>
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
              Ready to Take Control of{' '}
              <span className="gradient-text-light">Your Finances?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              Start your free trial today and see how simple financial management can be when it lives inside your CRM.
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
