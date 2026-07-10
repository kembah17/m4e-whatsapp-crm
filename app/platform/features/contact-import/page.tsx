import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Smart Contact Import | Customer Reactivation Manager | Marketing4Effect',
  description:
    'Import customer contacts via WhatsApp, photo of handwritten lists, CSV, Excel, vCard, or Google Sheets. AI-powered deduplication for Nigerian businesses.',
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
                <span className="gradient-text-light">Smart Contact Import</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                Send contacts via WhatsApp, take a photo of your customer notebook, upload a spreadsheet, or paste a Google Sheets link. Our Artificial Intelligence handles the rest — cleaning, deduplicating, and organising your customer data automatically.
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
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">Import Methods</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Five Ways to{' '}<span className="gradient-text">Import Your Customers</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">We know Nigerian businesses store customer data everywhere — phones, notebooks, spreadsheets, WhatsApp chats. We built an import method for each one.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">WhatsApp Import Bridge</h3>
                <p className="text-sm leading-relaxed text-neutral-600">The easiest method. Simply forward contact cards from your phone to our WhatsApp number. The system reads each contact and adds it to your database automatically. No computer needed.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Photo Import (AI-Powered)</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Take a photo of your handwritten customer notebook or exercise book. Our Artificial Intelligence reads the handwriting, extracts names and phone numbers, and imports them automatically.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">CSV and Excel Upload</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Have a spreadsheet? Upload it directly. The system automatically maps columns to the right fields — name, phone, email, address. It handles messy data gracefully.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">vCard File Import</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Export contacts from your phone as a vCard (.vcf) file and upload it. This is the fastest way to move your entire phone contact list into the platform in one go.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Google Sheets Integration</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Paste a Google Sheets link and the system imports directly. It stays connected — update the sheet and the platform updates too. Perfect for teams.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Automatic Deduplication</h3>
                <p className="text-sm leading-relaxed text-neutral-600">No matter which method you use, the system automatically detects and merges duplicate contacts. The same customer from multiple sources becomes one clean record.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">Data Quality</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Clean Data{' '}<span className="gradient-text-light">Without the Effort</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">Bad data leads to wasted messages and blocked numbers. Our import system ensures your contact list is clean from day one.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Phone Number Validation</h3>
                <p className="text-sm leading-relaxed text-neutral-400">Every imported number is validated against Nigerian phone number formats. Invalid numbers are flagged before you waste messaging credits on them.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Automatic Formatting</h3>
                <p className="text-sm leading-relaxed text-neutral-400">Whether someone saved a number as 08012345678, +2348012345678, or 0801-234-5678, the system normalises everything to a consistent format.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Import Limits</h3>
                <p className="text-sm leading-relaxed text-neutral-400">You can import up to 100,000 contacts per day. For most businesses, this means your entire customer history can be imported in a single session.</p>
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
                  <span className="text-base font-semibold text-white pr-4">Can I really import contacts by taking a photo?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Yes. The AI reads handwritten text from photos of notebooks, exercise books, receipts, and sticky notes. It works best with reasonably legible handwriting and good lighting. You can review and correct the results before confirming.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={60}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">What happens to duplicate contacts?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">The system automatically detects duplicates based on phone number matching. When a duplicate is found, the records are merged — keeping the most complete information from each source.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Is there a limit on how many contacts I can import?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">You can import up to 100,000 contacts per day. Your plan determines how many total contacts you can store — 1,000 on Starter, 10,000 on Professional, and unlimited on Business.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Will importing contacts from my phone delete them from my phone?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">No. Importing copies your contacts into the platform. Your phone contacts remain exactly as they are. The platform creates its own separate database.</p>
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
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Once imported, target your contacts with ready-made campaigns.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/analytics" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Analytics Dashboard</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">See import progress and contact quality metrics in real time.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/ban-protection" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Ban Protection</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Imported contacts are automatically rate-limited to protect your number.</p>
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
