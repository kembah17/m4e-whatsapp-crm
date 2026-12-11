import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Wide-Breadth Business Analytics — Business Growth Engine',
  description:
    'Business intelligence from six data domains: conversations, voice notes, payments, inventory, customer trust, and sentiment. The widest analytics in any WhatsApp CRM — built for Nigerian businesses.',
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
                Wide-Breadth Analytics
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-6">
                <span className="gradient-text-light">Six Data Domains. One Dashboard. Insights No Single-Domain Tool Can Match.</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                Most WhatsApp CRMs show you message delivery rates. We show you what your customers actually said, what they ordered, what they complained about, who you can trust with credit, and where your money is going &mdash; all from one screen. This is what happens when analytics pulls from conversations, voice notes, payments, inventory, trust scores, and sentiment instead of just campaign metrics.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/audit" className="btn-gold">Start Free Trial</Link>
                <Link href="/platform#crm-pricing" className="btn-outline">See Pricing</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SIX DATA DOMAINS */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">Where Your Intelligence Comes From</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Six Data Domains.{' '}<span className="gradient-text">One Unified Picture.</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">Every WhatsApp CRM tracks messages sent and delivered. We go further. Our analytics engine pulls intelligence from six distinct data domains and connects them &mdash; so you see your business as one picture, not six disconnected reports.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full border-l-4 border-accent-700">
                <div className="text-2xl mb-3">💬</div>
                <h3 className="text-lg font-semibold font-heading mb-3">Conversations</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Every WhatsApp message your business sends and receives is analysed. The AI extracts orders, complaints, questions, and opportunities from the text &mdash; turning casual chat into structured business data. When a customer says &ldquo;I need 5 cartons by Friday&rdquo; in a message, that becomes a tracked order.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full border-l-4 border-accent-700">
                <div className="text-2xl mb-3">🎤</div>
                <h3 className="text-lg font-semibold font-heading mb-3">Voice Notes</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Nigerian business runs on voice notes. Our AI transcribes every one, extracts action items with priority levels, detects sentiment, and logs everything to the customer record. An order buried in a 2-minute voice note at 11pm becomes a flagged action item by morning.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full border-l-4 border-accent-700">
                <div className="text-2xl mb-3">💰</div>
                <h3 className="text-lg font-semibold font-heading mb-3">Payments &amp; Debts</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Invoices, payment confirmations, outstanding debts, and instalment plans all feed into the analytics engine. You see which customers pay on time, who owes what, and how your cash flow connects to your campaign activity &mdash; not in a separate accounting app, but right next to the conversations.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full border-l-4 border-accent-700">
                <div className="text-2xl mb-3">📦</div>
                <h3 className="text-lg font-semibold font-heading mb-3">Inventory</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Stock levels, product movement, and reorder alerts are connected to your customer conversations and campaigns. When a campaign drives demand for a product running low, the dashboard flags it before you oversell. When stock arrives, the system knows which waiting customers to notify.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full border-l-4 border-accent-700">
                <div className="text-2xl mb-3">🤝</div>
                <h3 className="text-lg font-semibold font-heading mb-3">Customer Trust</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Every customer gets a trust score from 0 to 100, built from seven factors: payment speed, order frequency, spending, communication responsiveness, referrals, return history, and loyalty duration. This is not a credit bureau score &mdash; it is built from your own business data, updated with every interaction.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full border-l-4 border-accent-700">
                <div className="text-2xl mb-3">🧠</div>
                <h3 className="text-lg font-semibold font-heading mb-3">Sentiment</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Our AI reads the emotional tone of every conversation &mdash; including Pidgin English. When a customer says &ldquo;this thing no correct at all, na wa o&rdquo; the system detects frustration, flags the conversation, and alerts your team. You catch problems before they become lost customers.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* HOW IT CONNECTS - THE WIDE-BREADTH DIFFERENCE */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">The Wide-Breadth Difference</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Intelligence That{' '}<span className="gradient-text-light">Connects the Dots</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">Any CRM can show you a chart. The difference is what feeds that chart. When your analytics engine sees conversations, payments, inventory, trust, voice notes, and sentiment together, it spots patterns that no single-domain tool ever could.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white">💡 &ldquo;Your Tuesday sales dropped 23% this month. Three customers mentioned delivery delays in their WhatsApp messages. Two sent frustrated voice notes. Your delivery partner changed routes three weeks ago.&rdquo;</h3>
                <p className="text-sm leading-relaxed text-neutral-400">A campaign-only dashboard would show you the sales drop. Our wide-breadth analytics tells you <em>why</em> &mdash; by connecting conversation sentiment, voice note content, and transaction data.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white">💡 &ldquo;Customer Adebayo has ordered 4 times this month, always pays within 24 hours, and referred 2 new customers. Trust score: 94. Recommend: extend credit terms.&rdquo;</h3>
                <p className="text-sm leading-relaxed text-neutral-400">This insight combines payment data, order history, referral tracking, and trust scoring. No single-domain CRM can make this recommendation because no single-domain CRM has all four data points.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white">💡 &ldquo;Your reactivation campaign generated 12 responses. 8 were positive (3 placed orders). 2 voice notes contained complaints about pricing. 2 messages were in Pidgin expressing interest but requesting samples.&rdquo;</h3>
                <p className="text-sm leading-relaxed text-neutral-400">Campaign metrics would show you 12 responses. Our analytics breaks down what those responses actually contained &mdash; orders, complaints, and buying signals &mdash; by analysing conversation content and voice notes.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white">💡 &ldquo;Product X is running low (14 units left). Your last campaign for Product X generated 23 orders in 3 days. At current velocity, you will run out by Thursday. 6 customers are waiting for restock notifications.&rdquo;</h3>
                <p className="text-sm leading-relaxed text-neutral-400">This connects inventory levels, campaign performance, order velocity from conversations, and customer notification preferences. Four data domains producing one actionable alert.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* DASHBOARD FEATURES */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">What You See</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Numbers That{' '}<span className="gradient-text">Actually Make Sense</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">Every metric is explained in plain language with clear actions you can take. Two views &mdash; Marketing and Operations &mdash; so you see the full picture without switching between apps.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Campaign Performance</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Messages sent, delivered, read, and responded to &mdash; plus what those responses actually contained. Orders, complaints, questions, and buying signals extracted from every reply.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Revenue &amp; Cash Flow</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Revenue attribution by campaign, outstanding debts by customer, payment velocity trends, and instalment tracking. See which campaigns drive actual payments, not just clicks.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Customer Health</h3>
                <p className="text-sm leading-relaxed text-neutral-600">RFM scoring (Recency, Frequency, Monetary value) combined with trust scores and sentiment trends. See which customers are thriving, which are at risk, and which need immediate attention.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Inventory Intelligence</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Stock levels connected to campaign demand and conversation-extracted orders. Reorder alerts, velocity tracking, and automatic customer notifications when products are back in stock.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Conversation Insights</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Sentiment trends across all customer conversations, common complaint themes, frequently requested products, and voice note summaries. The intelligence layer that turns chat into strategy.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3">Export &amp; Share</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Download any view as a PDF report or spreadsheet. Set up automated weekly or monthly reports emailed to your team, your partners, or your accountant in formats they already understand.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* RELATED FEATURES */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight font-heading mb-4">
                Explore More{' '}<span className="gradient-text-light">Features</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/platform/features/intelligence-suite" className="block h-full">
              <div className="card-dark h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2 text-white">Intelligence Suite</h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-3">Trust scoring, AI business insights, voice note transcription, and sentiment analysis &mdash; the intelligence engine behind the analytics.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-400 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/financial-tools" className="block h-full">
              <div className="card-dark h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2 text-white">Financial Tools</h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-3">Debt tracking, invoicing, and inventory management &mdash; the financial data that feeds into your wide-breadth analytics.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-400 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/campaign-templates" className="block h-full">
              <div className="card-dark h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2 text-white">Campaign Templates</h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-3">Launch campaigns and track their performance with analytics that go beyond delivery rates.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-400 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
                Frequently Asked{' '}
                <span className="gradient-text">Questions</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            <ScrollReveal delay={0}>
              <details className="group card-premium bg-white">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold pr-4">What makes this different from the analytics in other WhatsApp CRMs?</span>
                  <svg className="w-5 h-5 text-accent-700 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">Most WhatsApp CRMs track message delivery and open rates. Our analytics pulls intelligence from six data domains &mdash; conversations, voice notes, payments, inventory, customer trust, and sentiment &mdash; and connects them. That means you do not just see that a campaign got 50 responses. You see that 12 of those responses contained orders, 3 were complaints about delivery, and 2 customers with high trust scores asked about credit terms. No single-domain analytics tool can show you this.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={60}>
              <details className="group card-premium bg-white">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold pr-4">Do I need to understand analytics to use the dashboard?</span>
                  <svg className="w-5 h-5 text-accent-700 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">No. Every metric includes a plain-language explanation of what it means and why it matters. The AI also generates written insights &mdash; not charts you have to interpret, but sentences like &ldquo;Your best customers are buying less frequently this month. Here are the three you should reach out to first.&rdquo; The dashboard is designed for business owners, not data analysts.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <details className="group card-premium bg-white">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold pr-4">What does RFM scoring actually tell me?</span>
                  <svg className="w-5 h-5 text-accent-700 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">RFM stands for Recency, Frequency, and Monetary value. The dashboard automatically scores every customer based on buying behaviour. A customer who bought recently, buys frequently, and spends a lot is your &ldquo;champion.&rdquo; A customer who used to buy but has gone quiet is &ldquo;at risk.&rdquo; Combined with trust scores and sentiment data, you get a complete picture of each customer &mdash; not just their spending, but their loyalty and satisfaction.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <details className="group card-premium bg-white">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold pr-4">How does the analytics handle voice notes?</span>
                  <svg className="w-5 h-5 text-accent-700 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">Every voice note is automatically transcribed to text, then analysed for content (orders, complaints, questions), sentiment (happy, frustrated, urgent), and action items. The analytics dashboard shows you voice note summaries, common themes, and flagged items that need attention. Nigerian English and Pidgin are both supported.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <details className="group card-premium bg-white">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold pr-4">Can I share reports with my team?</span>
                  <svg className="w-5 h-5 text-accent-700 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">Yes. You can export any dashboard view as a PDF report or spreadsheet. You can also set up automated weekly or monthly reports emailed to your team. Reports include all six data domains, so your team sees the complete picture &mdash; not just campaign numbers.</p>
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
              See What Your Business Data{' '}
              <span className="gradient-text-light">Is Actually Telling You</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              Start your free trial and discover the insights hiding in your conversations, voice notes, payments, and customer interactions. Six data domains. One dashboard. Intelligence no single-domain tool can match.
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
