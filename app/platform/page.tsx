import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Business Growth Engine — CRM Platform',
  description:
    'The M4E Business Growth Engine is a cross-domain intelligence platform combining WhatsApp messaging, voice note transcription, Pidgin-aware sentiment analysis, customer trust scoring, debt tracking, invoicing, inventory, and loyalty programmes — capabilities no other WhatsApp CRM offers. Built for Nigerian businesses.',
  openGraph: {
    title: 'Business Growth Engine — Your WhatsApp Conversations, Payments, and Operations in One Place',
    description:
      'We did not rent a CRM — we built a Business Growth Engine. WhatsApp-first, AI-powered, with financial tools, inventory tracking, loyalty programmes, and 14 campaign templates.',
  },
}

/* ------------------------------------------------------------------ */
/*  Feature cards data                                                 */
/* ------------------------------------------------------------------ */
const features = [
  {
    title: 'One Inbox. Every Conversation. Nothing Lost.',
    tier: 'core' as const,
    description:
      'Every WhatsApp message, voice note, and customer interaction in one place. Your team sees everything — no more conversations trapped on personal phones.',
    href: '/platform/features/whatsapp-inbox',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
  },
  {
    title: 'Launch a Campaign in Minutes, Not Weeks',
    tier: 'core' as const,
    description:
      'Win-back campaigns, birthday messages, abandoned cart recovery, and more. Each template is pre-built with proven messaging — just customise and launch.',
    href: '/platform/features/campaign-templates',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
      </svg>
    ),
  },
  {
    title: 'Customers Get Answers at 2am. You Sleep.',
    tier: 'core' as const,
    description:
      'An intelligent chatbot that understands Pidgin English, handles customer enquiries around the clock, and escalates to your team when a conversation needs human attention.',
    href: '/platform/features/ai-chatbot',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
  {
    title: 'Your Customer List — However You Keep It',
    tier: 'unique' as const,
    description:
      'Send contacts via WhatsApp, photograph your customer notebook, upload a spreadsheet, or paste a Google Sheets link. Our AI reads it all — even handwriting.',
    href: '/platform/features/contact-import',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    title: 'See Your Entire Business on One Screen',
    tier: 'core' as const,
    description:
      'Campaigns, revenue, debts, inventory, and customer health — all on one dashboard. Know exactly what is working and what needs attention, at a glance.',
    href: '/platform/features/analytics',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
  {
    title: 'Your WhatsApp Number Stays Safe',
    tier: 'core' as const,
    description:
      'Automatic message rate limiting, quality score monitoring, warm-up sequences, and template compliance checking. Seven built-in safety rules protect your business number.',
    href: '/platform/features/ban-protection',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Track Every Naira Owed to You',
    tier: 'unique' as const,
    description:
      'Record credit sales, set payment reminders, accept partial payments, and see your outstanding balance at a glance. No other WhatsApp CRM has this.',
    href: '/platform/features/financial-tools',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    title: 'Send Professional Invoices From WhatsApp',
    tier: 'core' as const,
    description:
      'Create invoices, quotations, proforma invoices, receipts, and credit notes. Send them directly via WhatsApp. Track payment status automatically.',
    href: '/platform/features/financial-tools',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    title: `Know What You Have Before You Sell What You Don't`,
    tier: 'core' as const,
    description:
      'Stock levels, low-stock alerts, movement tracking, and sales integration. Never oversell, never run out, never guess.',
    href: '/platform/features/financial-tools',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
  },
  {
    title: 'Customer Issues Resolved, Not Forgotten',
    tier: 'core' as const,
    description:
      'A built-in support desk with ticket tracking, SLA timers, priority routing, and resolution analytics. Every customer complaint becomes a tracked case — not a lost WhatsApp message.',
    href: '/platform/features/whatsapp-inbox',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.712 4.33a9.027 9.027 0 011.652 1.306c.51.51.944 1.064 1.306 1.652M16.712 4.33l-3.448 4.138m3.448-4.138a9.014 9.014 0 00-9.424 0M19.67 7.288l-4.138 3.448m4.138-3.448a9.014 9.014 0 010 9.424m-1.306 1.652a9.027 9.027 0 01-1.652 1.306m0 0l-3.448-4.138m3.448 4.138a9.014 9.014 0 01-9.424 0m-1.652-1.306a9.027 9.027 0 01-1.306-1.652m0 0l4.138-3.448m-4.138 3.448a9.014 9.014 0 010-9.424m1.306-1.652A9.027 9.027 0 017.288 4.33m0 0l3.448 4.138M4.33 7.288l4.138 3.448" />
      </svg>
    ),
  },
  {
    title: 'Know Which Customers Deserve Credit',
    tier: 'unique' as const,
    description:
      'Every customer gets a trust score based on payment history, order patterns, and conversation sentiment. Know who deserves terms and who needs upfront payment. No other WhatsApp CRM has this.',
    href: '/platform/features/intelligence-suite',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: `Your CRM Tells You What You're Missing`,
    tier: 'unique' as const,
    description:
      'AI watches your conversations, payments, inventory, and customer patterns — then tells you what matters. Sales trends, at-risk customers, seasonal patterns, and opportunities you would otherwise miss.',
    href: '/platform/features/intelligence-suite',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
  {
    title: 'Turn Happy Customers Into Your Sales Team',
    tier: 'unique' as const,
    description:
      'Points for purchases, referrals, and reviews. Four loyalty tiers with increasing benefits. Your best customers earn rewards while bringing you new ones. No other WhatsApp CRM has this.',
    href: '/platform/features/growth-tools',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    title: 'Dozens of Voice Notes a Day? We Read Every One.',
    tier: 'unique' as const,
    description:
      'Our AI transcribes every WhatsApp voice note to text, extracts action items with priority levels, detects sentiment, and logs everything to the customer record. No other WhatsApp CRM does this.',
    href: '/platform/features/intelligence-suite',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
      </svg>
    ),
  },
]

/* ------------------------------------------------------------------ */
/*  CRM-only pricing tiers                                             */
/* ------------------------------------------------------------------ */
const crmTiers = [
  {
    name: 'Starter',
    price: '₦50,000',
    period: '/month',
    description: 'Everything you need to start managing customers on WhatsApp.',
    features: [
      'Up to 1,000 contacts',
      '5 active campaigns',
      'WhatsApp inbox & quick replies',
      'Contact management with Nigerian fields',
      'Product catalogue',
      'Sales pipeline',
      'Basic analytics dashboard',
      'Broadcast messaging',
      'Email support',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: '₦120,000',
    period: '/month',
    description: 'Run your entire business from WhatsApp — finances, inventory, and intelligence included.',
    features: [
      'Up to 10,000 contacts',
      'Unlimited campaigns',
      'Everything in Starter, plus:',
      'Debt & credit book',
      'Invoice & quotation system',
      'Inventory tracking with alerts',
      'Installment plan management',
      'Customer trust scores',
      'Voice note transcription',
      'Receipt scanner (AI-powered)',
      'Price negotiation tracking',
      'AI-powered chatbot',
      'All 14 campaign templates',
      'Advanced analytics with RFM scoring',
      'Priority support',
    ],
    popular: true,
  },
  {
    name: 'Business',
    price: '₦250,000',
    period: '/month',
    description: 'The complete Business Growth Engine with loyalty, referrals, AI insights, and dedicated support.',
    features: [
      'Unlimited contacts',
      'Everything in Professional, plus:',
      'Loyalty programme (4 tiers)',
      'Referral programme with rewards',
      'AI business insights & recommendations',
      'Growth funnel engine',
      'E-commerce integrations (Shopify, WooCommerce)',
      'Dedicated account manager',
      'Custom integrations',
      'Multi-branch support',
      'WhatsApp ban protection',
      'Quarterly strategy reviews',
    ],
    popular: false,
  },
]

/* ------------------------------------------------------------------ */
/*  Competitor comparison data                                         */
/* ------------------------------------------------------------------ */
const comparisonRows = [
  { feature: 'Built for Nigerian businesses', m4e: true, go4whatsup: true, siteti: true, respondio: false, wati: false },
  { feature: 'Nigerian Pidgin AI chatbot', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'WhatsApp contact import bridge', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Photo import (AI reads handwritten lists)', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Built-in ban protection engine', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: true },
  { feature: '14 ready-made campaign templates', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Satisfaction-gated review collection', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Gamified referral programme', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'RFM customer scoring', m4e: true, go4whatsup: false, siteti: false, respondio: true, wati: false },
  { feature: 'Multi-channel (WhatsApp + Email + SMS)', m4e: true, go4whatsup: true, siteti: true, respondio: true, wati: true },
  { feature: 'Built-in debt & credit book', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Invoice & quotation generation', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Inventory tracking with alerts', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Customer trust scoring', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'AI business insights', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Loyalty & referral programme', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Voice note transcription', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Receipt scanning (AI-powered)', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Offline payment tracking (bank transfer, POS, cash)', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Deal pipeline with physical stage support', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Support desk with SLA tracking', m4e: true, go4whatsup: false, siteti: false, respondio: false, wati: false },
  { feature: 'Two-factor authentication (2FA)', m4e: true, go4whatsup: false, siteti: false, respondio: true, wati: true },
  { feature: 'Starting price (monthly)', m4e: '₦50k', go4whatsup: '₦15k', siteti: '₦15k', respondio: '$79', wati: '$49' },
]

/* ------------------------------------------------------------------ */
/*  FAQ data                                                           */
/* ------------------------------------------------------------------ */
const faqs = [
  {
    q: 'What is the M4E Business Growth Engine?',
    a: 'The M4E Business Growth Engine is a WhatsApp-first platform built by Marketing4Effect with 16 integrated subsystems. It combines customer messaging, AI chatbot, campaign automation, financial tools (debt book, invoicing), inventory tracking, customer trust scoring, loyalty programmes, and business intelligence — all from one dashboard. It goes far beyond a traditional CRM.',
  },
  {
    q: 'How is it different from Go4whatsup, Siteti, Respond.io, or WATI?',
    a: 'Unlike other platforms, the M4E Business Growth Engine was built specifically for Nigerian businesses. It understands Nigerian Pidgin English, includes a WhatsApp contact import bridge, has built-in ban protection, and comes with 14 ready-made campaign templates. But it also goes beyond messaging — with a built-in debt book, invoice system, inventory tracking, customer trust scoring, loyalty programmes, and AI business insights that single-domain messaging tools simply cannot provide.',
  },
  {
    q: 'Can I use it without buying a marketing package?',
    a: 'Yes. The M4E Business Growth Engine is available as a standalone product starting at ₦50,000 per month. You do not need to purchase any of our marketing service packages to use it. However, every M4E service package includes full CRM access at no extra cost.',
  },
  {
    q: 'Does it work with my existing WhatsApp Business number?',
    a: 'Yes. The platform connects to your existing WhatsApp Business number through the official Meta Cloud API (Application Programming Interface). Your customers continue messaging the same number they already know.',
  },
  {
    q: 'How do I import my customer data?',
    a: 'We made this as easy as possible. You can send contacts directly via WhatsApp (just forward contact cards), take a photo of your handwritten customer notebook (our Artificial Intelligence reads it automatically), upload CSV or Excel files, import vCard files, or paste a Google Sheets link. You can import up to 100,000 contacts per day.',
  },
  {
    q: 'Is it suitable for small businesses?',
    a: 'Absolutely. The Starter plan supports up to 1,000 contacts at ₦50,000 per month — designed specifically for small businesses. As you grow, you can upgrade to Professional or Business plans without losing any data.',
  },
  {
    q: 'What happens to my data if I cancel?',
    a: 'Your data belongs to you. If you cancel, we provide a full export of all your contacts, conversation history, and campaign data in standard formats (CSV, JSON). We retain your data for 30 days after cancellation in case you change your mind, then permanently delete it.',
  },
  {
    q: 'Does it support multiple branches?',
    a: 'Yes. The Business plan includes multi-branch support, allowing you to manage separate locations with their own contact lists, campaigns, and team members — all from one central dashboard.',
  },
  {
    q: 'What does RFM scoring mean?',
    a: 'RFM stands for Recency, Frequency, and Monetary value. It is a method of categorising your customers based on how recently they bought from you, how often they buy, and how much they spend. The platform uses this scoring automatically to help you identify your best customers, at-risk customers, and dormant customers — so you can send the right message to the right person.',
  },
  {
    q: 'What is the Debt & Credit Book?',
    a: 'The Debt & Credit Book tracks who owes you and who you owe. Record credit sales, loans, and advance payments. Set automatic WhatsApp reminders for overdue balances. Accept partial payments and see your total outstanding balance at a glance. Available on the Professional plan and above.',
  },
  {
    q: 'Can I create invoices from the CRM?',
    a: 'Yes. Create professional invoices, quotations, proforma invoices, receipts, and credit notes directly from the platform. Send them to customers via WhatsApp with one click. The system tracks payment status automatically and links payments to your debt book.',
  },
  {
    q: 'How does the Customer Trust Score work?',
    a: 'Every customer receives a score from 0 to 100 based on payment speed, order frequency, spending, communication responsiveness, referrals, and return history. The score updates automatically as you interact with customers. It helps you decide who gets credit, who needs follow-up, and who your most valuable customers are.',
  },
  {
    q: 'What are AI Business Insights?',
    a: 'The system analyses your sales, customers, inventory, and payment data to spot trends, risks, and opportunities. It tells you things like \"Your Tuesday sales dropped 30% this month\" or \"Customer X has not ordered in 45 days\" or \"Stock of Product Y will run out in 5 days\". Think of it as a business analyst that never sleeps.',
  },
  {
    q: 'How does the Loyalty Programme work?',
    a: 'Customers earn points for purchases, referrals, and reviews. Four tiers — Bronze, Silver, Gold, and Platinum — unlock increasing discounts and benefits. You configure the rules: how many points per naira spent, what rewards are available, and when points expire. Everything runs automatically.',
  },
]

/* ================================================================== */
/*  PAGE COMPONENT                                                     */
/* ================================================================== */
export default function PlatformPage() {
  return (
    <>
      {/* -------------------------------------------------------------- */}
      {/* HERO                                                            */}
      {/* -------------------------------------------------------------- */}
      <section className="section-dark pt-40 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        {/* Hero background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/website-active/platform.jpg"
            alt="Analytics dashboard with real-time data tracking"
            fill
            className="object-cover opacity-15"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#121228]/60 via-[#121228]/90 to-[#121228]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-6">
                Built In-House &middot; Business Growth Engine &middot; AI Powered
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-6">
                The{' '}
                <span className="gradient-text-light">Business Growth Engine</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-3xl mx-auto mb-10">
                Built by Marketing4Effect. Powered by Artificial Intelligence. Made for Nigerian businesses.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/audit" className="btn-gold">
                  Start Free Trial
                </Link>
                <Link href="#crm-pricing" className="btn-outline">
                  See Pricing
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
            {/* WHAT MAKES US DIFFERENT                                        */}
      {/* -------------------------------------------------------------- */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-6">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                What Makes Us Different
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Six Capabilities{' '}
                <span className="gradient-text-light">No Other WhatsApp CRM Has</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">
                Other WhatsApp tools help you send messages. We help you run your business. These six cross-domain intelligence features feed our wide-breadth analytics — connecting conversations, voice notes, payments, inventory, customer trust, and sentiment into one unified view. The result: insights that no single-domain CRM can build. Verified across 18+ competitors.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.filter(f => f.tier === 'unique').map((f, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <Link href={f.href} className="block h-full">
                  <div className="card-dark h-full group hover:border-accent-500/30 transition-all duration-300 ring-1 ring-accent-500/20">
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mb-5 group-hover:bg-accent-500/20 transition-colors">
                      {f.icon}
                    </div>
                    <h3 className="text-lg font-semibold font-heading text-white mb-3">
                      {f.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-neutral-400 mb-4">
                      {f.description}
                    </p>
                    <span className="text-xs font-medium text-accent-500 group-hover:text-accent-400 transition-colors">
                      Learn more &rarr;
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* EVERYTHING ELSE YOU NEED                                        */}
      {/* -------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Everything Else You Need
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6 text-neutral-900">
                Plus Every Feature You'd Expect{' '}
                <span className="gradient-text">Done Well</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                Shared inbox, chatbot, campaigns, analytics, invoicing, inventory — everything the best WhatsApp CRMs offer, built into the same platform as our unique intelligence layer.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.filter(f => f.tier === 'core').map((f, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <Link href={f.href} className="block h-full">
                  <div className="bg-white border border-neutral-200 rounded-2xl p-6 h-full group hover:border-accent-500/30 hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 mb-5 group-hover:bg-primary-100 transition-colors">
                      {f.icon}
                    </div>
                    <h3 className="text-lg font-semibold font-heading text-neutral-900 mb-3">
                      {f.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-neutral-600 mb-4">
                      {f.description}
                    </p>
                    <span className="text-xs font-medium text-primary-600 group-hover:text-accent-700 transition-colors">
                      Learn more &rarr;
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* HOW IT POWERS M4E SERVICES                                      */}
      {/* -------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                The Engine Behind Every Package
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                One Platform Powers{' '}
                <span className="gradient-text">All Three Packages</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                Every Marketing4Effect client gets full access to the M4E Business Growth Engine as part of their service package — at no extra cost.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                number: '01',
                title: 'Customer Reactivation',
                desc: 'The CRM powers your reactivation campaigns — automated WhatsApp outreach, satisfaction screening, review collection, and referral tracking.',
                href: '/packages/customer-reactivation',
              },
              {
                number: '02',
                title: 'Online Presence',
                desc: 'Lead capture forms feed directly into the CRM. Automated email nurture sequences keep prospects engaged while you focus on your business.',
                href: '/packages/online-presence',
              },
              {
                number: '03',
                title: 'Growth Engine',
                desc: 'The 5-stage automated funnel runs entirely on the CRM — from ad-driven lead capture through AI chatbot nurturing to automated close and referral.',
                href: '/packages/growth-engine',
              },
            ].map((pkg, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <Link href={pkg.href} className="block h-full">
                  <div className="card-premium bg-white h-full group">
                    <span className="text-5xl font-heading font-bold text-neutral-100 block mb-4">
                      {pkg.number}
                    </span>
                    <h3 className="text-xl font-semibold font-heading mb-3">{pkg.title}</h3>
                    <p className="text-sm leading-relaxed text-neutral-600 mb-4">{pkg.desc}</p>
                    <span className="text-xs font-medium text-accent-700 group-hover:text-accent-600 transition-colors">
                      View package &rarr;
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="mt-10 text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500/5 border border-primary-500/10">
                <svg className="w-5 h-5 text-accent-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-medium text-neutral-700">
                  Full CRM access included free with every M4E service package
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* TWO WAYS TO USE                                                 */}
      {/* -------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Choose Your Path
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6 text-neutral-900">
                Two Ways to Use the{' '}
                <span className="gradient-text">Business Growth Engine</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Option A: Managed Service */}
            <ScrollReveal delay={0}>
              <div className="relative rounded-2xl p-8 lg:p-10 h-full flex flex-col bg-primary-900 border border-primary-700 shadow-xl">
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-accent-500/20 text-accent-500 text-xs font-semibold uppercase tracking-wider">
                    Recommended
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-white mb-4">
                  We Run It For You
                </h3>
                <p className="text-base leading-relaxed text-neutral-300 mb-6">
                  M4E builds, configures, and operates the entire system for your business. Strategy, execution, campaign management, and ongoing optimisation — all included. You focus on running your business; we focus on growing it.
                </p>
                <ul className="space-y-3 mb-8 flex-grow">
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Full platform setup and configuration
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Campaign strategy and execution
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Dedicated account management
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Monthly reporting and optimisation
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Full CRM access included at no extra cost
                  </li>
                </ul>
                <Link
                  href="/packages"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-accent-600 to-accent-500 text-white font-semibold text-sm hover:from-accent-500 hover:to-accent-400 transition-all duration-300 shadow-lg shadow-accent-500/25"
                >
                  View Our Packages
                </Link>
              </div>
            </ScrollReveal>

            {/* Option B: Self-Service */}
            <ScrollReveal delay={100}>
              <div className="relative rounded-2xl p-8 lg:p-10 h-full flex flex-col bg-white border border-neutral-200 shadow-lg">
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold uppercase tracking-wider">
                    Self-Service
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-neutral-900 mb-4">
                  Run It Yourself
                </h3>
                <p className="text-base leading-relaxed text-neutral-600 mb-6">
                  Your staff reply customers from personal phones. Contacts leave when they do. Voice notes pile up unread. You have no idea which customers owe you or who your best buyers are. The Business Growth Engine fixes all of this — and you control it yourself.
                </p>
                <ul className="space-y-3 mb-8 flex-grow">
                  <li className="flex items-start gap-3 text-sm text-neutral-600">
                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    One company inbox — no more personal phone chaos
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-600">
                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Every contact stays with your business, not your staff
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-600">
                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Debt book, invoicing, and inventory built in
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-600">
                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    AI chatbot that understands Pidgin and works 24/7
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-600">
                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Voice notes transcribed automatically
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-600">
                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    30-day free trial — first results in 48 hours
                  </li>
                </ul>
                <Link
                  href="/subscribe"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-primary-500 text-primary-700 font-semibold text-sm hover:bg-primary-50 transition-all duration-300"
                >
                  See What You Are Losing — Start Free Trial
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* CRM-ONLY PRICING                                                */}
      {/* -------------------------------------------------------------- */}
      <section id="crm-pricing" className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Self-Service Plans
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Run It{' '}
                <span className="gradient-text-light">Yourself</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">
                Every month without a system, you lose contacts, miss follow-ups, and forget who owes you. Start with a 30-day free trial — no marketing package required.
              </p>
              <p className="text-sm text-neutral-500 mt-3">
                <Link href="/subscribe" className="text-accent-500 hover:text-accent-400 underline">See the 7 ways WhatsApp leakage costs you money →</Link>
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {crmTiers.map((tier, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div
                  className={`relative rounded-2xl p-8 h-full flex flex-col transition-all duration-500 ${
                    tier.popular
                      ? 'bg-white border-2 border-primary-500 shadow-xl shadow-primary-500/10 md:-translate-y-4'
                      : 'bg-white/5 border border-white/10 hover:-translate-y-1 hover:border-accent-500/30'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500 text-white text-xs font-semibold uppercase tracking-wider">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <h3 className={`text-xl font-semibold font-heading mb-2 ${tier.popular ? 'text-neutral-900' : 'text-white'}`}>
                    {tier.name}
                  </h3>

                  <div className="mb-4">
                    <span className={`text-3xl md:text-4xl font-bold font-heading ${tier.popular ? 'text-neutral-900' : 'text-white'}`}>
                      {tier.price}
                    </span>
                    <span className={`text-sm ${tier.popular ? 'text-neutral-600' : 'text-neutral-400'}`}>
                      {tier.period}
                    </span>
                  </div>

                  <p className={`text-sm leading-relaxed mb-8 ${tier.popular ? 'text-neutral-600' : 'text-neutral-400'}`}>
                    {tier.description}
                  </p>

                  <ul className="space-y-3 mb-8 flex-1">
                    {tier.features.map((feat, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span className={`text-sm ${tier.popular ? 'text-neutral-600' : 'text-neutral-300'}`}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/audit"
                    className={`block w-full text-center rounded-full py-3.5 font-semibold text-sm transition-all duration-300 mt-auto ${
                      tier.popular
                        ? 'btn-gold'
                        : 'border border-white/20 text-white hover:bg-white/10 hover:-translate-y-0.5'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="mt-10 text-center space-y-3">
              <p className="text-sm text-neutral-400">
                Save 20% with annual billing. WhatsApp Business API messaging costs billed separately at Meta&apos;s standard rates.
              </p>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-500/10 border border-accent-500/20">
                <svg className="w-4 h-4 text-accent-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
                <span className="text-sm font-medium text-accent-700">
                  Included free with all M4E service packages
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

            {/* -------------------------------------------------------------- */}
      {/* DATA PROTECTION & SECURITY                                      */}
      {/* -------------------------------------------------------------- */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs uppercase tracking-[3px] font-medium mb-6">
                Your Data, Protected
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-heading text-white mb-4">
                NDPR-Compliant by Design
              </h2>
              <p className="text-base md:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                The M4E Business Growth Engine is built with Nigerian data protection law at its core — not bolted on as an afterthought.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                ),
                title: 'NDPR & NDP Act 2023 Compliant',
                description: 'Full compliance with the Nigeria Data Protection Regulation and the Nigeria Data Protection Act 2023. Your customers&apos; data rights are built into every feature.',
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                ),
                title: 'Encrypted Data Storage',
                description: 'All customer data — conversations, financial records, voice note transcriptions — is encrypted at rest and in transit. Your business data stays yours.',
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-1.997M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                  </svg>
                ),
                title: 'Consent-Based Messaging',
                description: 'WhatsApp opt-in verification, message rate limiting, and template compliance checking ensure you only message customers who have given consent.',
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                ),
                title: 'Full Data Portability',
                description: 'Export all your data at any time — contacts, conversations, financial records, campaign history — in standard formats. Your data is never held hostage.',
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                ),
                title: 'Right to Deletion',
                description: 'Customers can request deletion of their personal data at any time. We honour every request within the NDPR-mandated timeframe — no questions asked.',
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
                  </svg>
                ),
                title: 'No Third-Party Data Sharing',
                description: 'We never sell, rent, or share your customer data with third parties. Your business intelligence stays exclusively within your organisation.',
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-primary-900/40 border border-primary-800/50 rounded-2xl p-6 h-full">
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold font-heading text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.3}>
            <div className="mt-12 text-center">
              <p className="text-sm text-neutral-500">
                For full details on how we handle your data, read our{' '}
                <Link href="/privacy" className="text-accent-400 hover:text-accent-300 underline underline-offset-2 transition-colors">Privacy Policy</Link>{' '}
                and{' '}
                <Link href="/terms" className="text-accent-400 hover:text-accent-300 underline underline-offset-2 transition-colors">Terms of Service</Link>.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

{/* -------------------------------------------------------------- */}
      {/* ORIGIN STORY                                                    */}
      {/* -------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div>
                <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                  Why We Built It
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
                  We Built It Ourselves —{' '}
                  <span className="gradient-text">Because Nigerian Businesses Deserve Better Tools</span>
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-neutral-600">
                  <p>
                    When we started delivering marketing services for Nigerian businesses, we quickly discovered that the available tools were not designed for this market. Global platforms assumed customers use email as their primary channel. They did not understand Nigerian Pidgin. They had no concept of importing contacts from a handwritten exercise book.
                  </p>
                  <p>
                    So we built our own. The M4E Business Growth Engine started as a WhatsApp-first CRM — and has evolved into a complete platform with 16 integrated subsystems. Beyond marketing, it now manages your finances with a built-in debt book and invoice system, tracks your inventory, scores customer trust, runs loyalty and referral programmes, transcribes voice notes, scans receipts, and delivers AI-powered business insights. All designed from the ground up for how Nigerian businesses actually operate.
                  </p>
                  <p className="font-semibold text-neutral-800">
                    We did not buy or rent a CRM. We built a complete Business Growth Engine because Nigerian businesses deserve tools that do more than just send messages.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Pidgin-Aware AI', desc: 'Our chatbot understands Nigerian Pidgin English — not just formal English.' },
                  { label: 'WhatsApp-First', desc: 'Built around WhatsApp because that is where Nigerian customers actually are.' },
                  { label: 'Nigerian Payments', desc: 'Integrated with local payment systems — no dollar-denominated pricing walls.' },
                  { label: 'Offline-Friendly Import', desc: 'Photo import reads handwritten customer lists. No spreadsheet skills needed.' },
                ].map((item, i) => (
                  <div key={i} className="card-premium bg-white">
                    <h3 className="text-sm font-semibold text-neutral-900 mb-2">{item.label}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* COMPETITOR COMPARISON                                           */}
      {/* -------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                How We Compare
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Built for Nigeria,{' '}
                <span className="gradient-text">Not Adapted From Abroad</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                Most WhatsApp marketing tools are built for global markets and retrofitted for Africa. We started with Nigerian businesses and built outward.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm">
                <thead>
                  <tr className="border-b-2 border-neutral-200">
                    <th className="text-left py-4 pr-4 font-semibold text-neutral-900">Feature</th>
                    <th className="text-center py-4 px-3 font-semibold text-accent-600 bg-accent-50/50 rounded-t-lg">M4E BGE</th>
                    <th className="text-center py-4 px-3 font-semibold text-neutral-600">Go4whatsup</th>
                    <th className="text-center py-4 px-3 font-semibold text-neutral-600">Siteti</th>
                    <th className="text-center py-4 px-3 font-semibold text-neutral-600">Respond.io</th>
                    <th className="text-center py-4 px-3 font-semibold text-neutral-600">WATI</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={i} className="border-b border-neutral-100">
                      <td className="py-3.5 pr-4 text-neutral-700">{row.feature}</td>
                      {(['m4e', 'go4whatsup', 'siteti', 'respondio', 'wati'] as const).map((col) => (
                        <td
                          key={col}
                          className={`text-center py-3.5 px-3 ${col === 'm4e' ? 'bg-accent-50/50 font-medium' : ''}`}
                        >
                          {typeof row[col] === 'boolean' ? (
                            row[col] ? (
                              <span className="text-green-600">&#10003;</span>
                            ) : (
                              <span className="text-neutral-300">&mdash;</span>
                            )
                          ) : (
                            <span className={col === 'm4e' ? 'text-accent-600 font-semibold' : 'text-neutral-600'}>
                              {row[col]}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* FAQ                                                             */}
      {/* -------------------------------------------------------------- */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Frequently Asked{' '}
                <span className="gradient-text-light">Questions</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <details className="group card-dark">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="text-base font-semibold text-white pr-4">{faq.q}</span>
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    {faq.a}
                  </p>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* FINAL CTA                                                       */}
      {/* -------------------------------------------------------------- */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
              Get Started
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
              Ready to Reactivate Your{' '}
              <span className="gradient-text">Dormant Customers?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-600 max-w-2xl mx-auto mb-10">
              Book a business technology review and we will show you exactly how the M4E Business Growth Engine can work for your business. No obligation. No pressure.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/audit" className="btn-gold">
                Start Free Trial
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-300 text-neutral-700 font-semibold text-sm hover:bg-neutral-100 hover:-translate-y-0.5 transition-all duration-300">
                Talk to Us First
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* JSON-LD SCHEMA                                                  */}
      {/* -------------------------------------------------------------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'M4E Business Growth Engine',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              description:
                'A WhatsApp-first Business Growth Engine built by Marketing4Effect for Nigerian businesses. Features financial tools (debt book, invoicing), inventory tracking, customer trust scoring, loyalty programmes, AI business insights, voice note transcription, 14 campaign templates, and ban protection.',
              offers: [
                {
                  '@type': 'Offer',
                  name: 'Starter',
                  price: '50000',
                  priceCurrency: 'NGN',
                  priceValidUntil: '2027-12-31',
                  description: 'Up to 1,000 contacts, 5 campaigns, basic analytics',
                },
                {
                  '@type': 'Offer',
                  name: 'Professional',
                  price: '120000',
                  priceCurrency: 'NGN',
                  priceValidUntil: '2027-12-31',
                  description: 'Up to 10,000 contacts, unlimited campaigns, AI chatbot',
                },
                {
                  '@type': 'Offer',
                  name: 'Business',
                  price: '250000',
                  priceCurrency: 'NGN',
                  priceValidUntil: '2027-12-31',
                  description: 'Unlimited contacts, all features, dedicated account manager',
                },
              ],
              creator: {
                '@type': 'Organization',
                name: 'Marketing4Effect',
                url: 'https://marketing4effect.vercel.app',
              },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.a,
                },
              })),
            },
          ]),
        }}
      />
    </>
  )
}
