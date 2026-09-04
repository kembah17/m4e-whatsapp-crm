import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Stop Losing Customers Through WhatsApp — Start Your Free Trial',
  description:
    'Your staff are chatting with customers on personal phones. When they leave, your customers leave with them. The M4E Business Growth Engine gives you one inbox, full visibility, and zero leakage. 30-day free trial.',
  openGraph: {
    title: 'Your WhatsApp Is Leaking Money — Here\u2019s How to Fix It',
    description:
      'Staff stealing contacts. Dropped chats. No visibility. The M4E Business Growth Engine stops WhatsApp revenue leakage for Nigerian businesses. Try free for 30 days.',
  },
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const leakageTypes = [
  {
    emoji: '\ud83d\udeaa',
    title: 'Staff Walk Away With Your Customers',
    description:
      'Your sales reps chat with customers on personal phones. When they quit, they take every contact, every chat, every relationship. You have no copy. No recourse.',
    cost: '\u20a640M\u2013\u20a6400M per departure',
    question: 'If your best sales person quit tomorrow, would you still have all their customer contacts?',
  },
  {
    emoji: '\ud83d\udcac',
    title: 'Messages Go Unanswered',
    description:
      'During busy hours, WhatsApp messages pile up. Staff prioritise walk-in customers. After-hours messages wait until morning. By then, the customer bought elsewhere.',
    cost: '\u20a6150K\u2013\u20a61.5M per day',
    question: 'During your busiest hours, how many WhatsApp messages do you think go unanswered?',
  },
  {
    emoji: '\ud83d\udc41\ufe0f',
    title: 'You Can\u2019t See What Staff Are Saying',
    description:
      'Staff chat on personal phones \u2014 you can\u2019t see conversations, can\u2019t verify prices quoted, can\u2019t catch rude responses, can\u2019t stop customer diversion.',
    cost: '\u20a62M\u2013\u20a620M per year',
    question: 'Can you pull up the last 10 customer conversations your team had today?',
  },
  {
    emoji: '\ud83c\udfaf',
    title: 'Your VIP Customers Are Treated Like Everyone Else',
    description:
      'A customer who spent \u20a65M last year gets the same response time as someone asking \u201cHow much is this?\u201d You have no way to flag high-value messages.',
    cost: '\u20a65M\u2013\u20a650M per year in VIP attrition',
    question: 'When a VIP customer messages, does your team know they\u2019re a VIP?',
  },
  {
    emoji: '\ud83d\udcb0',
    title: 'Nobody Follows Up on Payments',
    description:
      'Customer says \u201cI\u2019ll transfer now\u201d \u2014 never transfers \u2014 nobody follows up. Partial payments are forgotten. Outstanding balances live in notebooks or people\u2019s heads.',
    cost: '\u20a6500K\u2013\u20a65M per month',
    question: 'Right now, do you know exactly how much customers owe you across all your staff?',
  },
  {
    emoji: '\ud83c\udf99\ufe0f',
    title: 'Voice Notes Pile Up Unlistened',
    description:
      'Customers send voice notes with orders, complaints, and questions. They sit in chat, unplayed. Nobody transcribes them. Action items are lost.',
    cost: 'Missed orders + unresolved complaints',
    question: 'How many customer voice notes from this week has your team actually listened to and acted on?',
  },
  {
    emoji: '\ud83d\udcc9',
    title: 'You\u2019re Flying Blind',
    description:
      'No data on response times, customer satisfaction, sales trends, or at-risk customers. You make decisions based on gut feeling because there\u2019s nothing else.',
    cost: 'Every bad decision you didn\u2019t need to make',
    question: 'What\u2019s your average WhatsApp response time this week? Which customers are about to leave?',
  },
]

const solutions = [
  {
    leakage: 'Staff Walk Away',
    feature: 'Shared Inbox + Contact Ownership',
    how: 'All conversations happen in one central inbox. Contacts belong to the business, not individual staff. When staff leave, every contact and chat history stays.',
  },
  {
    leakage: 'Dropped Chats',
    feature: 'Auto-Assignment + AI Chatbot',
    how: 'Messages are automatically assigned to available agents. AI chatbot handles after-hours and overflow. No message waits more than 2 minutes.',
  },
  {
    leakage: 'No Visibility',
    feature: 'Conversation Logging + Sentiment Analysis',
    how: 'Every message is logged and searchable. Supervisors view all conversations in real-time. Pidgin-aware sentiment analysis flags negative interactions automatically.',
  },
  {
    leakage: 'VIP Neglect',
    feature: 'Trust Score + VIP Tagging',
    how: 'Customers are automatically scored based on purchase history. VIP customers are flagged and prioritised. Staff see customer value before responding.',
  },
  {
    leakage: 'Payment Leakage',
    feature: 'Debt Book + Auto Follow-Up',
    how: 'Outstanding payments are tracked automatically. System sends follow-up reminders at configurable intervals. Debt book shows exactly who owes what.',
  },
  {
    leakage: 'Voice Note Backlog',
    feature: 'Voice Note Transcription',
    how: 'Voice notes are automatically transcribed to text, making them searchable, actionable, and impossible to miss. Works with Nigerian English and Pidgin.',
  },
  {
    leakage: 'Flying Blind',
    feature: 'AI Insights + Analytics Dashboard',
    how: 'Conversations are analysed for trends, complaints, and opportunities. Dashboard shows response times, resolution rates, and customer satisfaction.',
  },
]

const tiers = [
  {
    name: 'Starter',
    price: '\u20a650,000',
    period: '/month',
    description: 'Get your WhatsApp under control. One inbox, one system, zero chaos.',
    features: [
      'Up to 1,000 contacts',
      '5 active campaigns',
      'Shared WhatsApp inbox',
      'Contact management',
      'Product catalogue',
      'Sales pipeline',
      'Basic analytics',
      'Broadcast messaging',
      'Email support',
    ],
    bestFor: 'Businesses with 1\u20135 staff handling WhatsApp',
    popular: false,
  },
  {
    name: 'Professional',
    price: '\u20a6120,000',
    period: '/month',
    description: 'Run your entire business from WhatsApp \u2014 finances, inventory, and intelligence included.',
    features: [
      'Up to 10,000 contacts',
      'Unlimited campaigns',
      'Everything in Starter, plus:',
      'Debt & credit book',
      'Invoice & quotation system',
      'Inventory tracking with alerts',
      'Customer trust scores',
      'Voice note transcription',
      'AI-powered chatbot',
      'Receipt scanner',
      'All 14 campaign templates',
      'Pidgin-aware sentiment analysis',
      'Priority support',
    ],
    bestFor: 'Businesses with 5\u201320 staff and active WhatsApp sales',
    popular: true,
  },
  {
    name: 'Business',
    price: '\u20a6250,000',
    period: '/month',
    description: 'The complete Business Growth Engine with loyalty, referrals, AI insights, and dedicated support.',
    features: [
      'Unlimited contacts',
      'Everything in Professional, plus:',
      'Loyalty programme (4 tiers)',
      'Referral programme with rewards',
      'AI business insights',
      'Growth funnel engine',
      'E-commerce integrations',
      'Multi-branch support',
      'WhatsApp ban protection',
      'Dedicated account manager',
      'Quarterly strategy reviews',
    ],
    bestFor: 'Businesses with 20+ staff or multiple branches',
    popular: false,
  },
]

const faqs = [
  {
    q: 'What happens during the 30-day free trial?',
    a: 'You get full access to your chosen plan with no restrictions. We set up your shared inbox and automated welcome messages within 48 hours, so you feel the difference immediately. Import your contacts, connect your WhatsApp number, and start seeing results. No credit card required to start.',
  },
  {
    q: 'Do I need to change my WhatsApp number?',
    a: 'No. The platform connects to your existing WhatsApp Business number through the official Meta Cloud API. Your customers continue messaging the same number they already know.',
  },
  {
    q: 'How do I get my customer contacts into the system?',
    a: 'We made this as easy as possible. Send contacts via WhatsApp (forward contact cards), take a photo of your handwritten customer notebook (our AI reads it), upload a spreadsheet, or paste a Google Sheets link. You can import up to 100,000 contacts per day.',
  },
  {
    q: 'What if my staff resist using a new system?',
    a: 'The system works through WhatsApp \u2014 the app your staff already use every day. There is no new app to learn. They simply log into a dashboard that shows the same WhatsApp conversations, but now with customer history, trust scores, and suggested responses. Most teams are comfortable within 2\u20133 days.',
  },
  {
    q: 'Can I see what my staff are saying to customers?',
    a: 'Yes. Every conversation is logged, searchable, and visible to supervisors in real-time. You can see response times, read conversations, and get automatic alerts when sentiment turns negative \u2014 even in Pidgin English.',
  },
  {
    q: 'Is this different from the M4E marketing packages?',
    a: 'Yes. The marketing packages (\u20a62M\u2013\u20a69M) are managed services where our team builds and runs your entire growth system. The subscription plans are self-service \u2014 you get the same powerful platform, but you run it yourself. If you later want managed services, your subscription investment carries forward.',
  },
  {
    q: 'What happens to my data if I cancel?',
    a: 'Your data belongs to you. We provide a full export of all contacts, conversation history, and campaign data in standard formats. We keep your data for 30 days after cancellation in case you change your mind, then permanently delete it.',
  },
  {
    q: 'How is this different from Go4WhatsUp, Siteti, or WATI?',
    a: 'Those are messaging tools. This is a complete business operating system. We include a debt book, invoice system, inventory tracking, customer trust scoring, voice note transcription, Pidgin-aware sentiment analysis, loyalty programmes, and AI business insights \u2014 features no competitor offers. And it\u2019s built specifically for how Nigerian businesses actually operate.',
  },
]

/* ================================================================== */
/*  PAGE                                                               */
/* ================================================================== */
export default function SubscribePage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'M4E Business Growth Engine',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: [
              { '@type': 'Offer', name: 'Starter', price: '50000', priceCurrency: 'NGN', description: 'Up to 1,000 contacts. Shared inbox, pipeline, analytics.' },
              { '@type': 'Offer', name: 'Professional', price: '120000', priceCurrency: 'NGN', description: 'Up to 10,000 contacts. Debt book, invoicing, inventory, AI chatbot, sentiment analysis.' },
              { '@type': 'Offer', name: 'Business', price: '250000', priceCurrency: 'NGN', description: 'Unlimited contacts. Loyalty, referrals, AI insights, multi-branch, dedicated support.' },
            ],
          }),
        }}
      />

      {/* ============================================================ */}
      {/* HERO                                                          */}
      {/* ============================================================ */}
      <section className="section-dark pt-40 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 border bg-amber-500/20 text-amber-400 text-xs uppercase tracking-[3px] font-medium mb-6">
              WhatsApp Revenue Leakage
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-6">
              Your Staff Are Chatting With{' '}
              <span className="gradient-text-light">Your Customers</span>
              <br className="hidden md:block" />
              On Their Personal Phones.
              <br />
              <span className="text-amber-400">When They Leave, So Do Your Customers.</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-3xl mx-auto mb-4">
              Every day, Nigerian businesses lose money through unmanaged WhatsApp \u2014 dropped messages, stolen contacts, invisible conversations, and forgotten payments. Most owners don\u2019t even know it\u2019s happening.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-accent-400 font-medium max-w-2xl mx-auto mb-10">
              The M4E Business Growth Engine gives you one inbox, full visibility, and zero leakage. Try it free for 30 days.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/book"
                className="btn-gold"
              >
                Start Your 30-Day Free Trial
              </Link>
              <a
                href="#leakage-types"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-neutral-600 text-neutral-200 hover:bg-neutral-800 transition-colors font-medium"
              >
                See If You\u2019re Leaking Money \u2193
              </a>
            </div>
            <p className="text-sm text-neutral-500 mt-4">No credit card required \u00b7 First results in 48 hours \u00b7 Cancel anytime</p>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE 7 LEAKAGE TYPES                                           */}
      {/* ============================================================ */}
      <section id="leakage-types" className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 border bg-amber-500/20 text-amber-600 text-xs uppercase tracking-[3px] font-medium mb-4">
                The Problem
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-neutral-900 mb-4">
                7 Ways Your WhatsApp Is Losing You Money
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                If any of these sound familiar, you have WhatsApp leakage. The good news: every one of them is fixable.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {leakageTypes.map((item, i) => (
              <ScrollReveal key={i}>
                <div className="bg-white rounded-xl border border-neutral-200 p-6 h-full hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl flex-shrink-0">{item.emoji}</span>
                    <div>
                      <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                      <p className="text-neutral-600 text-sm leading-relaxed mb-3">{item.description}</p>
                      <div className="flex flex-wrap gap-3">
                        <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium">
                          Cost: {item.cost}
                        </span>
                      </div>
                      <p className="text-sm text-primary-600 font-medium mt-3 italic">
                        \u201c{item.question}\u201d
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE COST SECTION                                              */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">
              A Business With 10,000+ WhatsApp Customers
              <br />
              <span className="text-amber-400">Is Losing \u20a6500K\u2013\u20a65M Every Month</span>
            </h2>
            <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
              They just don\u2019t know it \u2014 because they can\u2019t see it. The leakage is invisible until you have a system that makes it visible.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              <div className="bg-neutral-800/50 rounded-xl border border-neutral-700 p-6">
                <p className="text-3xl font-bold text-amber-400 mb-2">90%+</p>
                <p className="text-sm text-neutral-400">of Nigerian SMEs use WhatsApp as their primary customer channel</p>
              </div>
              <div className="bg-neutral-800/50 rounded-xl border border-neutral-700 p-6">
                <p className="text-3xl font-bold text-amber-400 mb-2">15\u201330%</p>
                <p className="text-sm text-neutral-400">of customer messages go completely unanswered</p>
              </div>
              <div className="bg-neutral-800/50 rounded-xl border border-neutral-700 p-6">
                <p className="text-3xl font-bold text-amber-400 mb-2">100%</p>
                <p className="text-sm text-neutral-400">of contacts lost when staff leave \u2014 if on personal phones</p>
              </div>
            </div>
            <Link href="/calculator" className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium transition-colors">
              Calculate your estimated leakage \u2192
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* HOW WE FIX IT                                                 */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-700 text-xs uppercase tracking-[3px] font-medium mb-4">
                The Solution
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-neutral-900 mb-4">
                Every Leak Has a Fix. Every Fix Is Built In.
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                The M4E Business Growth Engine was built specifically for how Nigerian businesses actually operate \u2014 on WhatsApp, with cash and transfer payments, in English and Pidgin.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {solutions.map((item, i) => (
              <ScrollReveal key={i}>
                <div className="bg-white rounded-xl border border-neutral-200 p-6 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="md:w-1/4">
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium">
                      {item.leakage}
                    </span>
                  </div>
                  <div className="md:w-1/4">
                    <p className="font-bold text-neutral-900">{item.feature}</p>
                  </div>
                  <div className="md:w-2/4">
                    <p className="text-neutral-600 text-sm">{item.how}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 48-HOUR GUARANTEE                                             */}
      {/* ============================================================ */}
      <section className="bg-primary-900 py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-3 bg-accent-500/10 border border-accent-500/20 rounded-full px-6 py-2 mb-6">
              <span className="text-2xl">\u26a1</span>
              <span className="text-accent-400 font-bold text-lg">First Results in 48 Hours</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-white mb-4">
              We Don\u2019t Ask You to Wait Weeks to See the Difference
            </h2>
            <p className="text-neutral-300 text-lg max-w-2xl mx-auto mb-6">
              Within 48 hours of signing up, your shared inbox is live, your contacts are imported, and your automated welcome messages are running. You\u2019ll see every conversation in one place \u2014 and wonder how you ever managed without it.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="bg-white/5 rounded-lg border border-white/10 p-4">
                <p className="text-accent-400 font-bold text-lg">Hour 1</p>
                <p className="text-neutral-400 text-sm">Account created, WhatsApp connected</p>
              </div>
              <div className="bg-white/5 rounded-lg border border-white/10 p-4">
                <p className="text-accent-400 font-bold text-lg">Hour 24</p>
                <p className="text-neutral-400 text-sm">Contacts imported, inbox active</p>
              </div>
              <div className="bg-white/5 rounded-lg border border-white/10 p-4">
                <p className="text-accent-400 font-bold text-lg">Hour 48</p>
                <p className="text-neutral-400 text-sm">Welcome messages running, first insights visible</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* PRICING TIERS                                                 */}
      {/* ============================================================ */}
      <section id="pricing" className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-700/20 text-accent-700 text-xs uppercase tracking-[3px] font-medium mb-4">
                Pricing
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-neutral-900 mb-4">
                Choose Your Plan. Start Free for 30 Days.
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Every plan includes a 30-day free trial with full access. No credit card required. No commitment. If it doesn\u2019t work for you, walk away \u2014 no questions asked.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map((tier, i) => (
              <ScrollReveal key={i}>
                <div
                  className={`relative bg-white rounded-2xl border-2 p-8 h-full flex flex-col ${
                    tier.popular
                      ? 'border-accent-500 shadow-xl shadow-accent-500/10'
                      : 'border-neutral-200'
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent-500 text-white text-xs font-bold uppercase tracking-wider">
                      Most Popular
                    </span>
                  )}
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-neutral-900 mb-1">{tier.name}</h3>
                    <p className="text-sm text-neutral-500 mb-4">{tier.description}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-neutral-900">{tier.price}</span>
                      <span className="text-neutral-500">{tier.period}</span>
                    </div>
                    <p className="text-xs text-accent-700 font-medium mt-1">Free for 30 days</p>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {tier.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-neutral-700">
                        <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-neutral-500 mb-4">Best for: {tier.bestFor}</p>
                  <Link
                    href="/book"
                    className={`block text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                      tier.popular
                        ? 'btn-gold'
                        : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
                    }`}
                  >
                    Start Free Trial
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-neutral-500 text-sm">
              Need us to run everything for you?{' '}
              <Link href="/packages" className="text-primary-600 hover:text-primary-700 font-medium underline">
                See our managed service packages (\u20a62M\u2013\u20a69M)
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* WHAT MAKES US DIFFERENT                                       */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                This Is Not Just a WhatsApp Tool
              </h2>
              <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
                Other platforms give you a shared inbox. We give you a complete business operating system.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Pidgin-Aware AI', desc: 'Our AI understands \u201cthis thing no correct at all, na wa o\u201d as a complaint. No other Nigerian platform can do this.' },
              { title: 'Built-In Debt Book', desc: 'Track who owes you, send automatic reminders, accept partial payments. No spreadsheet needed.' },
              { title: 'Voice Note Transcription', desc: 'Every voice note automatically converted to searchable text with action items extracted.' },
              { title: 'Customer Trust Scores', desc: 'Every customer scored 0\u2013100 based on payment speed, order frequency, and communication. Know who to trust.' },
              { title: 'Invoice System', desc: 'Create and send professional invoices, quotations, and receipts directly via WhatsApp.' },
              { title: 'Inventory Tracking', desc: 'Know what you have, get alerts when stock is low, track which products sell fastest.' },
              { title: 'Loyalty Programme', desc: 'Reward your best customers automatically. Points, tiers, and referral bonuses \u2014 all built in.' },
              { title: 'Ban Protection', desc: 'Seven built-in safety rules protect your WhatsApp number from being banned by Meta.' },
            ].map((item, i) => (
              <ScrollReveal key={i}>
                <div className="bg-neutral-800/50 rounded-xl border border-neutral-700 p-6 h-full">
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-neutral-400 text-sm">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FAQ                                                           */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-neutral-900 mb-4">
                Common Questions
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i}>
                <details className="group bg-white rounded-xl border border-neutral-200 overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-neutral-50 transition-colors">
                    <span className="font-semibold text-neutral-900 pr-4">{faq.q}</span>
                    <svg
                      className="w-5 h-5 text-neutral-400 flex-shrink-0 transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-6 text-neutral-600 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FINAL CTA                                                     */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">
              Every Day Without a System,
              <br />
              <span className="text-amber-400">You\u2019re Losing Customers You Already Won</span>
            </h2>
            <p className="text-lg text-neutral-300 max-w-2xl mx-auto mb-10">
              Your competitors are not better than you. They just have systems that don\u2019t leak. Get yours today.
            </p>
            <Link href="/book" className="btn-gold text-lg px-10 py-4">
              Start Your 30-Day Free Trial
            </Link>
            <p className="text-sm text-neutral-500 mt-4">
              No credit card \u00b7 No commitment \u00b7 Full access \u00b7 Cancel anytime
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
