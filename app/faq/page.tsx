import { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import FAQAccordion from '@/app/packages/FAQAccordion'

export const metadata: Metadata = {
  title: 'FAQ — Frequently Asked Questions',
  description:
    'Answers to common questions about Marketing4Effect services, pricing, process, and results. Learn how our technology-powered growth systems work for Nigerian businesses.',
}

/* ------------------------------------------------------------------ */
/* FAQ Data                                                            */
/* ------------------------------------------------------------------ */

const gettingStartedFAQs = [
  {
    question: 'What exactly does Marketing4Effect do?',
    answer:
      'Marketing4Effect builds technology-powered growth systems for Nigerian businesses. We start by reactivating your existing customer database to generate immediate revenue at zero ad cost, then build your digital infrastructure and brand, and finally launch targeted growth campaigns. Every satisfied customer funds the acquisition of the next one.',
  },
  {
    question: 'How do I know which package to start with?',
    answer:
      'If you have an existing customer database (even a basic phone list or WhatsApp contacts), start with Package 1: Customer Reactivation. It generates revenue from day one with no new advertising spend. If you’re a newer business without an existing customer base, Package 2: Online Presence gives you the digital foundation to start attracting customers. Book a free 30-minute business technology review and we’ll recommend the right starting point for your specific situation.',
  },
  {
    question: 'Do I need to buy all three packages?',
    answer:
      'No. Each package delivers standalone value. Package 1 alone typically pays for itself within 60-90 days. However, the packages are designed to compound — results from Package 1 fund Package 2, and both feed into Package 3. The Complete Programme (all three) delivers the strongest results because the system reinforces itself from day one.',
  },
  {
    question: 'What industries do you work with?',
    answer:
      'We work with established Nigerian businesses across retail, FMCG, healthcare, real estate, B2B services, and hospitality. Our methodology works for any business that has existing customers and wants to grow systematically. The common thread is businesses with ₦50M+ annual revenue that are ready to invest in sustainable growth rather than one-off campaigns.',
  },
  {
    question: 'How long before I see results?',
    answer:
      'Package 1 (Customer Reactivation) typically generates measurable revenue within 2-4 weeks as dormant customers respond to reactivation sequences. Package 2 (Online Presence) establishes your digital foundation in 6-8 weeks. Package 3 (Growth Engine) begins generating new leads within 30 days of campaign launch. The Complete Programme shows compounding results from month two onward.',
  },
] as const

const pricingFAQs = [
  {
    question: 'How much does Marketing4Effect cost?',
    answer:
      'Our packages range from ₦2,000,000 for Customer Reactivation to ₦9,000,000 for the Complete Programme. The Unicorn Programme is ₦3,000,000 plus 10-20% of measurable growth we generate together. Monthly retainers after package delivery start from ₦150,000/month. Every package includes strategy, implementation, management, and reporting — no hidden costs.',
  },
  {
    question: 'Is there a payment plan?',
    answer:
      'Yes. Package 1 is typically paid in two instalments. Packages 2 and 3 can be structured across three payments aligned with delivery milestones. The Complete Programme is paid in four monthly instalments. We’re flexible and will discuss terms that work for your cash flow during our strategy call.',
  },
  {
    question: 'What’s the ROI I can expect?',
    answer:
      'Package 1 clients typically recover their full investment within 60-90 days through reactivated customer revenue. The Complete Programme clients see 3-5x return within the first six months. We track every naira and provide monthly performance reports so you always know exactly what your investment is generating.',
  },
  {
    question: 'Are there any hidden costs?',
    answer:
      'No. Our package prices include strategy, implementation, management, and monthly reporting. The only separate costs are: advertising spend for Package 3 campaigns (we recommend starting at ₦200,000-500,000/month, transparently managed), WhatsApp Business API messaging costs (billed by Meta at standard rates), and premium stock photography if needed (we use your real business photos wherever possible).',
  },
  {
    question: 'What if it doesn’t work?',
    answer:
      'We’ve designed our system to minimise risk. Package 1 starts with your existing customers — people who already know and trust your business — so response rates are significantly higher than cold outreach. We provide monthly performance reports and quarterly strategic reviews. If something isn’t working, we adjust the approach. Our Unicorn Programme even aligns our compensation with your results — we only earn more when you do.',
  },
] as const

const processFAQs = [
  {
    question: 'What happens during the free strategy call?',
    answer:
      'It’s a focused 30-minute conversation where we understand your business, current marketing situation, and growth goals. We’ll assess whether our approach is right for your business and, if so, recommend which package to start with. You’ll leave with actionable insights regardless of whether you engage us. No pitch. No pressure. Book at marketing4effect.vercel.app/book.',
  },
  {
    question: 'How much of my time will this require?',
    answer:
      'We handle the heavy lifting. During onboarding (week 1), we’ll need 2-3 hours of your time for business discovery and access setup. After that, expect 1-2 hours per month for review meetings and approvals. We communicate primarily via WhatsApp and email, and you’ll have direct access to the founder throughout.',
  },
  {
    question: 'Do you work with businesses outside Abuja?',
    answer:
      'Yes. While we’re based in Abuja, we serve businesses across Nigeria. Our process is designed to work remotely — strategy calls via video, communication via WhatsApp and email, and all deliverables shared digitally. We’ve worked with businesses in Lagos, Port Harcourt, and other major cities.',
  },
  {
    question: 'What do I need to provide to get started?',
    answer:
      'For Package 1, we need access to your customer database (CRM, spreadsheets, phone contacts, or WhatsApp lists), your business story and key differentiators, and any existing marketing materials. For Package 2, add your brand preferences and competitor information. We guide you through everything during onboarding — most clients have everything we need within their existing business records.',
  },
  {
    question: 'How do I get my customer data into the CRM?',
    answer:
      'We make it incredibly easy — no technical skills needed. You can send contacts directly via WhatsApp: forward contact cards, send a photo of your customer notebook (our AI reads handwriting automatically), or share a spreadsheet. You can also upload CSV, Excel, or vCard files through the web dashboard, or paste a Google Sheets link. Each method supports thousands of contacts at once — up to 10,000 per file — and you can import up to 100,000 contacts per day across multiple sessions.',
  },
] as const

const resultsFAQs = [
  {
    question: 'How do you measure results?',
    answer:
      'Every package includes monthly performance reporting with clear metrics: reactivated customers and revenue (Package 1), website traffic, leads, and conversion rates (Package 2), campaign performance, cost per lead, and return on ad spend (Package 3). We use real-time dashboards so you can check progress anytime, and we review results together in monthly strategy sessions.',
  },
  {
    question: 'Can you guarantee results?',
    answer:
      'We don’t make guarantees because every business is different. What we can tell you is that the methodology is well-established in marketing research: reactivating existing customers consistently delivers higher ROI than cold acquisition because these people already know and trust your business. We’re transparent about what’s working and what needs adjustment, and we optimise continuously based on data.',
  },
  {
    question: 'How is Marketing4Effect different from other approaches to growing a business?',
    answer:
      'Three things. First, we start with your existing customers rather than immediately spending on ads — this generates revenue from day one. Second, our system is technology-powered: satisfied customers generate reviews, referrals, and content that attract new customers, who then do the same. Third, we’re transparent about everything — pricing, process, results, and what’s working or not. No vanity metrics. No smoke and mirrors.',
  },
] as const

const funnelFAQs = [
  {
    question: 'What is the M4E Growth Funnel Engine?',
    answer:
      'The M4E Growth Funnel Engine is a 5-stage automated system that finds new customers, starts conversations on WhatsApp, builds trust through personalised messages, closes sales, and turns happy buyers into people who recommend you. It runs largely on autopilot once set up.',
  },
  {
    question: 'How does the funnel system work?',
    answer:
      'The system works in five automatic stages: paid ads and social media attract prospects, WhatsApp captures them as contacts, AI-powered messages nurture their interest, automated campaigns close the sale, and post-purchase messages turn them into reviewers and referrers who bring you more business.',
  },
  {
    question: 'What industries does the funnel system support?',
    answer:
      'The system includes ready-made setups for Restaurant, Retail and E-commerce, Real Estate, Professional Services, and Healthcare businesses. If your industry is different, our Custom Industry tool asks six simple questions about how you sell and creates a tailored configuration.',
  },
  {
    question: 'How long does it take to set up the funnel?',
    answer:
      'A complete funnel setup takes about 10 working hours over 5 days — roughly 75% faster than traditional campaign-based marketing which can take 80+ hours. You start seeing the system work within the first week.',
  },
  {
    question: 'What is a customer lookalike audience?',
    answer:
      'A lookalike audience is a group of people who share characteristics with your existing customers. We take your best buyers from the CRM, share their anonymous profile with Meta (Facebook/Instagram), and Meta finds similar people to show your ads to. It is like finding more people who are already likely to buy from you.',
  },
  {
    question: 'How often will I receive performance reports?',
    answer:
      'Report frequency depends on your industry — weekly for fast-moving businesses like restaurants, every two weeks for retail and healthcare, and monthly for real estate and professional services. You can also customise the schedule. Reports arrive directly on your WhatsApp.',
  },
  {
    question: 'Can the funnel system work for my specific industry?',
    answer:
      'Yes. If your industry is not in our preset list, the Custom Industry tool asks six diagnostic questions about your sales cycle, typical transaction value, customer communication channels, and buying patterns to generate a tailored funnel configuration that fits how your business actually works.',
  },
  {
    question: 'What makes this different from regular business growth?',
    answer:
      'Traditional business growth sells activities — running ads, creating content, building pages. The M4E Growth Funnel Engine installs a system that runs automatically, monitors itself, learns from data, and gets stronger every month. You are buying a machine, not a service.',
  },
  {
    question: 'How does the AI chatbot learn about my business?',
    answer:
      'You upload your business knowledge — FAQs, product info, pricing, policies — via WhatsApp messages, file upload, or our web interface. The AI chatbot uses this information to answer customer questions accurately around the clock. You can update it anytime by sending new information.',
  },
  {
    question: 'What happens after the initial 12-week setup?',
    answer:
      'After 12 weeks, the funnel system runs largely on autopilot with 6–8 hours per week of M4E oversight. You transition to a monthly retainer for ongoing fine-tuning, content production, and strategic reviews. The system keeps working and improving even between our check-ins.',
  },
] as const

const platformFAQs = [
  {
    question: 'What is the Business Growth Engine?',
    answer:
      'The Business Growth Engine is a WhatsApp-first CRM (Customer Relationship Management) platform built by Marketing4Effect. It helps Nigerian businesses manage customer conversations, run reactivation campaigns, and automate follow-ups — all through WhatsApp, the channel your customers already use every day. Think of it as your business command centre for customer relationships.',
  },
  {
    question: 'Can I use the CRM without buying a marketing package?',
    answer:
      'Yes. The Business Growth Engine is available as a standalone product with three plans: Starter at ₦50,000 per month (up to 1,000 contacts), Professional at ₦120,000 per month (up to 10,000 contacts with AI chatbot), and Business at ₦250,000 per month (unlimited contacts with dedicated support). However, if you purchase any M4E service package, full CRM access is included at no extra cost.',
  },
  {
    question: 'How is the Business Growth Engine different from Siteti, Respond.io, or WATI?',
    answer:
      'Three key differences. First, it was built specifically for Nigerian businesses — it understands Nigerian Pidgin English, integrates with Nigerian payment systems, and is priced in Naira. Second, it includes 14 ready-made campaign templates designed for Nigerian buying patterns, so you can launch a win-back or birthday campaign in minutes. Third, it has a unique WhatsApp Import Bridge that lets you send your customer contacts directly via WhatsApp — no spreadsheets or technical skills needed.',
  },
  {
    question: 'Does the CRM work with my existing WhatsApp Business number?',
    answer:
      'Yes. The Business Growth Engine connects to your existing WhatsApp Business number through the official WhatsApp Business API (Application Programming Interface). This means you keep your current number and all your existing conversations. The setup process takes about 24 to 48 hours, and our team handles the technical configuration for you.',
  },
  {
    question: 'How do I import my existing customer data into the platform?',
    answer:
      'We have made importing as easy as possible with five different methods. You can send contacts directly via WhatsApp (our Import Bridge), take a photo of your handwritten customer notebook (our AI reads it automatically), upload a CSV or Excel spreadsheet, import vCard files, or paste a Google Sheets link. Each method supports thousands of contacts at once, and you can import up to 100,000 contacts per day.',
  },
  {
    question: 'What happens to my data if I cancel my subscription?',
    answer:
      'Your data belongs to you. If you cancel, you have 30 days to export all your contacts, conversation history, and campaign data. We provide easy export tools for CSV, Excel, and vCard formats. After 30 days, your data is permanently deleted from our servers in accordance with Nigerian Data Protection Regulation (NDPR) requirements.',
  },
  {
    question: 'Does the platform support multiple branches or locations?',
    answer:
      'Yes. The Business plan includes multi-branch support, allowing you to manage separate WhatsApp numbers and contact lists for each location while viewing consolidated analytics across all branches. Each branch can have its own team members, campaigns, and chatbot configuration, while head office maintains oversight of everything.',
  },
  {
    question: 'Is the CRM suitable for small businesses?',
    answer:
      'Absolutely. The Starter plan at ₦50,000 per month is designed specifically for small businesses with up to 1,000 contacts. It includes the WhatsApp inbox, basic campaign templates, and contact import tools — everything you need to start managing customer relationships professionally. Many of our users are small business owners who previously managed everything through personal WhatsApp.',
  },
] as const

const businessToolsFAQs = [
  {
    question: 'What is the Debt & Credit Book?',
    answer: 'The Debt & Credit Book tracks who owes you and who you owe. Record credit sales, loans, and advance payments. Set automatic WhatsApp reminders for overdue balances. Accept partial payments and see your total outstanding balance at a glance. Available on the Professional plan and above.',
  },
  {
    question: 'Can I create invoices from the CRM?',
    answer: 'Yes. Create professional invoices, quotations, proforma invoices, receipts, and credit notes directly from the platform. Send them to customers via WhatsApp with one click. The system tracks payment status automatically and links payments to your debt book.',
  },
  {
    question: 'How does inventory tracking work?',
    answer: 'Add stock quantities to your products. The system tracks every sale, restock, adjustment, return, and transfer. You get WhatsApp alerts when stock drops below your set minimum. You can also set alerts for items approaching their expiry date.',
  },
  {
    question: 'What is the Customer Trust Score?',
    answer: 'A score from 0 to 100 based on payment history, order frequency, spending, communication responsiveness, referrals, and return history. The score updates automatically as you interact with customers. It helps you decide who gets credit, who needs follow-up, and who your most valuable customers are.',
  },
  {
    question: 'How does the Loyalty Programme work?',
    answer: 'Customers earn points for purchases, referrals, and reviews. Four tiers \u2014 Bronze, Silver, Gold, and Platinum \u2014 unlock increasing discounts and benefits. You configure the rules: how many points per naira spent, what rewards are available, and when points expire. Everything runs automatically.',
  },
  {
    question: 'What is the Referral Programme?',
    answer: 'Give customers a unique referral code. When their referral makes a purchase, both the referrer and the new customer get rewarded \u2014 with points, discounts, or cashback. Track everything automatically on a leaderboard.',
  },
  {
    question: 'Can the CRM read my voice notes?',
    answer: 'Yes. When customers send WhatsApp voice notes, our Artificial Intelligence transcribes them to text and extracts action items like orders, complaints, or questions. Nothing falls through the cracks, even when you are busy.',
  },
  {
    question: 'What is the Receipt Scanner?',
    answer: 'Take a photo of a payment receipt. Our Artificial Intelligence reads the amount, date, and reference, then matches it to the correct debt, invoice, or installment \u2014 saving you manual data entry.',
  },
  {
    question: 'What are AI Business Insights?',
    answer: 'The system analyses your sales, customers, inventory, and payment data to spot trends, risks, and opportunities. It tells you things like "Your Tuesday sales dropped 30% this month" or "Customer X has not ordered in 45 days" or "Stock of Product Y will run out in 5 days". Think of it as a business analyst that never sleeps.',
  },
  {
    question: 'Can I set up installment payment plans?',
    answer: 'Yes. Create weekly, biweekly, or monthly payment plans for any sale. Set grace periods and late fees if needed. The system generates the payment schedule, tracks each payment, and sends automatic WhatsApp reminders for upcoming or overdue installments.',
  },
]

const requirementsFAQs = [
  {
    question: 'What do I need before signing up?',
    answer:
      'You need six things to get started: your CAC (Corporate Affairs Commission) certificate for Meta Business Verification, a dedicated business phone number for WhatsApp, your existing customer database in any format, a high-resolution business logo, a product or service list with pricing, and an active business email address. Don\u2019t worry if some items aren\u2019t polished \u2014 we help you prepare everything during onboarding.',
  },
  {
    question: 'How does Meta Business Verification work?',
    answer:
      'Meta requires every business using the WhatsApp Business API to be verified. M4E handles the entire process for you. We submit your CAC certificate, business details, and Facebook Business Page to Meta for review. Verification typically takes 24 to 72 hours. You\u2019ll need an active Facebook Business Page and your CAC registration \u2014 we take care of the rest.',
  },
  {
    question: 'How long does onboarding take?',
    answer:
      'From your first strategy call to your first live reactivation campaign takes 10 business days. Days 1\u20132 cover welcome and discovery, Days 3\u20135 handle data import and CRM configuration, Days 6\u20138 are for testing and refinement, and Days 9\u201310 are launch day. Most of your time commitment is in the first two days \u2014 after that, we handle the heavy lifting.',
  },
  {
    question: 'What are WhatsApp API messaging costs?',
    answer:
      'WhatsApp Business API uses per-conversation pricing set by Meta (not by M4E). In Nigeria, Marketing conversations (promotions, offers) cost approximately \u20A645\u2013\u20A675 per conversation, Utility conversations (order updates, reminders) cost approximately \u20A620\u2013\u20A635, and Service conversations (customer-initiated support) are free for the first 1,000 per month. Each conversation covers a 24-hour messaging window. M4E does not add any markup to these costs.',
  },
  {
    question: 'Can I keep using my WhatsApp Business App?',
    answer:
      'Yes. Meta\u2019s Coexistence feature allows you to use both the WhatsApp Business App and the WhatsApp Business API simultaneously on the same phone number. This means your team can continue handling day-to-day conversations in the app while the CRM manages automated campaigns, chatbot responses, and bulk messaging through the API. There is no disruption to your existing workflow.',
  },
  {
    question: 'What formats can I send my customer database in?',
    answer:
      'Literally any format. You can send contact cards directly via WhatsApp, upload a CSV or Excel spreadsheet, share a Google Sheets link, import vCard files, or even take a photo of your handwritten customer notebook \u2014 our AI reads it automatically. Each method supports thousands of contacts at once (up to 10,000 per file), and you can import up to 100,000 contacts per day across multiple sessions.',
  },
] as const

/* ------------------------------------------------------------------ */
/* JSON-LD Schema                                                      */
/* ------------------------------------------------------------------ */

const allFAQs = [
  ...gettingStartedFAQs,
  ...pricingFAQs,
  ...processFAQs,
  ...requirementsFAQs,
  ...resultsFAQs,
  ...funnelFAQs,
  ...platformFAQs,
  ...businessToolsFAQs,
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: allFAQs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://marketing4effect.vercel.app',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'FAQ',
      item: 'https://marketing4effect.vercel.app/faq',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Page Component                                                      */
/* ------------------------------------------------------------------ */

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqSchema, breadcrumbSchema]) }}
      />

      {/* ============================================================ */}
      {/* HERO                                                         */}
      {/* ============================================================ */}
      <section className="section-dark pt-40 pb-20 md:pb-28 md:pt-32">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              Frequently Asked Questions
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              Everything You Need to{' '}
              <span className="gradient-text-light">Know</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mx-auto">
              Honest answers to the questions Nigerian business owners ask most
              about marketing investment, our process, and what to expect.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* GETTING STARTED FAQs                                         */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Getting Started
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Beginning Your{' '}
                <span className="gradient-text">Growth Journey</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={gettingStartedFAQs} isDark={false} />
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* PRICING & INVESTMENT FAQs                                    */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Pricing & Investment
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Understanding Your{' '}
                <span className="gradient-text-light">Investment</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={pricingFAQs} isDark={true} />
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* OUR PROCESS FAQs                                             */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Our Process
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                How We{' '}
                <span className="gradient-text">Work</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={processFAQs} isDark={false} />
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* GETTING STARTED & REQUIREMENTS FAQs                          */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Getting Started & Requirements
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Before You{' '}
                <span className="gradient-text-light">Sign Up</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={requirementsFAQs} isDark={true} />
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* RESULTS & ROI FAQs                                           */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Results & ROI
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Measuring{' '}
                <span className="gradient-text">Success</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={resultsFAQs} isDark={false} />
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* GROWTH FUNNEL ENGINE FAQs                                    */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Growth Funnel Engine
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Your Automated{' '}
                <span className="gradient-text-light">Revenue System</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={funnelFAQs} isDark={true} />
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CRM PLATFORM FAQs                                            */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                CRM Platform
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                The Business{' '}
                <span className="gradient-text">Growth Engine</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={platformFAQs} isDark={false} />
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BUSINESS OPERATIONS FAQs                                     */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Business Operations
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Financial Tools &{' '}
                <span className="gradient-text-light">Business Intelligence</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={businessToolsFAQs} isDark={true} />
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CTA                                                          */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28 bg-gradient-to-b from-indigo-950 to-neutral-950">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              Still Have{' '}
              <span className="gradient-text-light">Questions?</span>
            </h2>
            <p className="text-lg leading-relaxed text-neutral-300 mb-10 max-w-xl mx-auto">
              Book a free 30-minute business technology review. We’ll answer every question
              and help you understand exactly how our approach would work for
              your business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book" className="btn-gold">
                Get Your Free Business Technology Review
              </Link>
              <Link
                href="/contact"
                className="btn-outline"
              >
                Or send us a message
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
