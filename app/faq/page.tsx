import { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import FAQAccordion from '@/app/packages/FAQAccordion'

export const metadata: Metadata = {
  title: 'FAQ \u2014 Frequently Asked Questions About Marketing4Effect',
  description:
    'Answers to common questions about Marketing4Effect services, pricing, process, and results. Learn how our self-reinforcing marketing systems work for Nigerian businesses.',
}

/* ------------------------------------------------------------------ */
/* FAQ Data                                                            */
/* ------------------------------------------------------------------ */

const gettingStartedFAQs = [
  {
    question: 'What exactly does Marketing4Effect do?',
    answer:
      'Marketing4Effect builds self-reinforcing marketing systems for Nigerian businesses. We start by reactivating your existing customer database to generate immediate revenue at zero ad cost, then build your digital infrastructure and brand, and finally launch targeted growth campaigns. Every satisfied customer funds the acquisition of the next one.',
  },
  {
    question: 'How do I know which package to start with?',
    answer:
      'If you have an existing customer database (even a basic phone list or WhatsApp contacts), start with Package 1: Customer Reactivation. It generates revenue from day one with zero advertising spend. If you\u2019re a newer business without an existing customer base, Package 2: Online Presence gives you the digital foundation to start attracting customers. Book a free 30-minute strategy call and we\u2019ll recommend the right starting point for your specific situation.',
  },
  {
    question: 'Do I need to buy all three packages?',
    answer:
      'No. Each package delivers standalone value. Package 1 alone typically pays for itself within 60-90 days. However, the packages are designed to compound \u2014 results from Package 1 fund Package 2, and both feed into Package 3. The Complete Programme (all three) delivers the strongest results because the system reinforces itself from day one.',
  },
  {
    question: 'What industries do you work with?',
    answer:
      'We work with established Nigerian businesses across retail, FMCG, healthcare, real estate, B2B services, and hospitality. Our methodology works for any business that has existing customers and wants to grow systematically. The common thread is businesses with \u20a650M+ annual revenue that are ready to invest in sustainable growth rather than one-off campaigns.',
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
      'Our packages range from \u20a62,000,000 for Customer Reactivation to \u20a69,000,000 for the Complete Programme. The Unicorn Programme is \u20a63,000,000 plus 10-20% of measurable growth we generate together. Monthly retainers after package delivery start from \u20a6150,000/month. Every package includes strategy, implementation, management, and reporting \u2014 no hidden costs.',
  },
  {
    question: 'Is there a payment plan?',
    answer:
      'Yes. Package 1 is typically paid in two instalments. Packages 2 and 3 can be structured across three payments aligned with delivery milestones. The Complete Programme is paid in four monthly instalments. We\u2019re flexible and will discuss terms that work for your cash flow during our strategy call.',
  },
  {
    question: 'What\u2019s the ROI I can expect?',
    answer:
      'Package 1 clients typically recover their full investment within 60-90 days through reactivated customer revenue. The Complete Programme clients see 3-5x return within the first six months. We track every naira and provide monthly performance reports so you always know exactly what your investment is generating.',
  },
  {
    question: 'Are there any hidden costs?',
    answer:
      'No. Our package prices include strategy, implementation, management, and monthly reporting. The only separate costs are: advertising spend for Package 3 campaigns (we recommend starting at \u20a6200,000-500,000/month, transparently managed), WhatsApp Business API messaging costs (billed by Meta at standard rates), and premium stock photography if needed (we use your real business photos wherever possible).',
  },
  {
    question: 'What if it doesn\u2019t work?',
    answer:
      'We\u2019ve designed our system to minimise risk. Package 1 starts with your existing customers \u2014 people who already know and trust your business \u2014 so response rates are significantly higher than cold outreach. We provide monthly performance reports and quarterly strategic reviews. If something isn\u2019t working, we adjust the approach. Our Unicorn Programme even aligns our compensation with your results \u2014 we only earn more when you do.',
  },
] as const

const processFAQs = [
  {
    question: 'What happens during the free strategy call?',
    answer:
      'It\u2019s a focused 30-minute conversation where we understand your business, current marketing situation, and growth goals. We\u2019ll assess whether our approach is right for your business and, if so, recommend which package to start with. You\u2019ll leave with actionable insights regardless of whether you engage us. No pitch. No pressure. Book at marketing4effect.vercel.app/book.',
  },
  {
    question: 'How much of my time will this require?',
    answer:
      'We handle the heavy lifting. During onboarding (week 1), we\u2019ll need 2-3 hours of your time for business discovery and access setup. After that, expect 1-2 hours per month for review meetings and approvals. We communicate primarily via WhatsApp and email, and you\u2019ll have direct access to the founder throughout.',
  },
  {
    question: 'Do you work with businesses outside Abuja?',
    answer:
      'Yes. While we\u2019re based in Abuja, we serve businesses across Nigeria. Our process is designed to work remotely \u2014 strategy calls via video, communication via WhatsApp and email, and all deliverables shared digitally. We\u2019ve worked with businesses in Lagos, Port Harcourt, and other major cities.',
  },
  {
    question: 'What do I need to provide to get started?',
    answer:
      'For Package 1, we need access to your customer database (CRM, spreadsheets, phone contacts, or WhatsApp lists), your business story and key differentiators, and any existing marketing materials. For Package 2, add your brand preferences and competitor information. We guide you through everything during onboarding \u2014 most clients have everything we need within their existing business records.',
  },
  {
    question: 'How do I get my customer data into the CRM?',
    answer:
      'We make it incredibly easy \u2014 no technical skills needed. You can send contacts directly via WhatsApp: forward contact cards, send a photo of your customer notebook (our AI reads handwriting automatically), or share a spreadsheet. You can also upload CSV, Excel, or vCard files through the web dashboard, or paste a Google Sheets link. Each method supports thousands of contacts at once \u2014 up to 10,000 per file \u2014 and you can import up to 100,000 contacts per day across multiple sessions.',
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
      'We don\u2019t make guarantees because every business is different. What we can tell you is that our methodology is proven: reactivating existing customers consistently delivers the highest ROI of any marketing activity because these people already know and trust your business. We\u2019re transparent about what\u2019s working and what needs adjustment, and we optimise continuously based on data.',
  },
  {
    question: 'What makes you different from other marketing agencies?',
    answer:
      'Three things. First, we start with your existing customers rather than immediately spending on ads \u2014 this generates revenue from day one. Second, our system is self-reinforcing: satisfied customers generate reviews, referrals, and content that attract new customers, who then do the same. Third, we\u2019re transparent about everything \u2014 pricing, process, results, and what\u2019s working or not. No vanity metrics. No smoke and mirrors.',
  },
] as const

/* ------------------------------------------------------------------ */
/* JSON-LD Schema                                                      */
/* ------------------------------------------------------------------ */

const allFAQs = [
  ...gettingStartedFAQs,
  ...pricingFAQs,
  ...processFAQs,
  ...resultsFAQs,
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
      <section className="section-dark pt-32 pb-20 md:pb-28">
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
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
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
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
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
      {/* RESULTS & ROI FAQs                                           */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Results & ROI
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Measuring{' '}
                <span className="gradient-text-light">Success</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={resultsFAQs} isDark={true} />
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
              Book a free 30-minute strategy call. We\u2019ll answer every question
              and help you understand exactly how our approach would work for
              your business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book" className="btn-gold">
                Book a Free Strategy Call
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
