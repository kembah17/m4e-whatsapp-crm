import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'
import PricingCard from '@/components/PricingCard'
import FAQAccordion from '@/app/packages/FAQAccordion'

const c = content.pricing

/* ------------------------------------------------------------------ */
/* JSON-LD Schema Data                                                 */
/* ------------------------------------------------------------------ */
const pricingSchema = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does Marketing4Effect cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Marketing4Effect offers packages starting from ₦2,000,000 for Customer Reactivation, ₦3,500,000 for Online Presence, ₦5,000,000 for Growth Engine, and ₦9,000,000 for the Complete Programme. The Unicorn Programme is ₦3,000,000 plus 10-20% revenue share."
        }
      },
      {
        "@type": "Question",
        "name": "What is included in Marketing4Effect's pricing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Every package includes strategy development, implementation, ongoing management, and monthly reporting. There are no hidden fees for our core services. Ad spend for the Growth Engine package and WhatsApp Business API costs are separate and clearly communicated upfront."
        }
      },
      {
        "@type": "Question",
        "name": "How quickly will I see ROI from Marketing4Effect?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Customer Reactivation package typically pays for itself within 60-90 days through reactivated revenue from your existing customer database. Online Presence and Growth Engine packages build compounding returns over 3-6 months as your digital infrastructure matures."
        }
      },
      {
        "@type": "Question",
        "name": "What are the payment terms for Marketing4Effect packages?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer flexible payment terms: 50% upfront to begin work, 50% at project midpoint. For the Complete Programme, we can arrange milestone-based payments across the engagement. Monthly retainers are billed at the start of each month with a minimum 3-month commitment."
        }
      },
      {
        "@type": "Question",
        "name": "Which Marketing4Effect package should I start with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If you have an existing customer database, start with the Customer Reactivation package (₦2,000,000) — it delivers the fastest ROI by turning dormant customers into immediate revenue. If you need a professional online presence first, the Online Presence package (₦3,500,000) builds your digital foundation. Book a free business technology review and we will recommend the right starting point."
        }
      },
      {
        "@type": "Question",
        "name": "Does Marketing4Effect charge for ad spend separately?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, ad spend is separate from our service fees and only applies to the Growth Engine package (Package 3) and the Complete Programme. We recommend a minimum monthly ad budget of ₦500,000 for effective campaigns. You control the ad budget directly and can adjust it based on performance."
        }
      },
      {
        "@type": "Question",
        "name": "What is the Marketing4Effect Unicorn Programme?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Unicorn Programme (₦3,000,000 + 10-20% revenue share) is for high-potential businesses ready for aggressive growth. It includes everything in the Complete Programme plus dedicated strategic partnership, priority support, and performance-based pricing that aligns our incentives with your success."
        }
      },
      {
        "@type": "Question",
        "name": "Can I upgrade my Marketing4Effect package later?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Our packages are designed to build on each other. Many clients start with Customer Reactivation, see results, then add Online Presence and Growth Engine. When you upgrade, previous work carries forward — nothing is wasted. We credit your existing investment toward the Complete Programme price."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": {
      "@type": "ProfessionalService",
      "name": "Marketing4Effect",
      "url": "https://marketing4effect.vercel.app"
    },
    "name": "Marketing4Effect Digital Marketing Services",
    "description": "AI-powered business growth systems for Nigerian businesses. Packages include customer reactivation, brand architecture, digital infrastructure, and growth campaigns.",
    "areaServed": { "@type": "Country", "name": "Nigeria" },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Marketing Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "Customer Reactivation",
          "price": "2000000",
          "priceCurrency": "NGN",
          "description": "Turn your existing customer database into immediate revenue through targeted reactivation campaigns across email, SMS, and WhatsApp."
        },
        {
          "@type": "Offer",
          "name": "Online Presence",
          "price": "3500000",
          "priceCurrency": "NGN",
          "description": "Build a professional digital foundation with brand identity, website, and content strategy that positions your business for growth."
        },
        {
          "@type": "Offer",
          "name": "Growth Engine",
          "price": "5000000",
          "priceCurrency": "NGN",
          "description": "Launch targeted advertising campaigns with conversion-optimised funnels, retargeting, and performance tracking to acquire new customers."
        },
        {
          "@type": "Offer",
          "name": "Complete Programme",
          "price": "9000000",
          "priceCurrency": "NGN",
          "description": "The full Marketing4Effect system combining customer reactivation, online presence, and growth engine into one integrated programme with priority support."
        },
        {
          "@type": "Offer",
          "name": "Unicorn Programme",
          "price": "3000000",
          "priceCurrency": "NGN",
          "description": "Strategic partnership for high-potential businesses. Includes everything in the Complete Programme plus 10-20% revenue share alignment."
        }
      ]
    }
  }
]

/* ------------------------------------------------------------------ */
/* Pricing FAQ Data                                                    */
/* ------------------------------------------------------------------ */
const pricingFAQs = [
  {
    question: 'How quickly will I see results?',
    answer: 'The Customer Reactivation package typically delivers measurable revenue within 60–90 days. Online Presence builds your digital foundation over 6–8 weeks. Growth Engine campaigns start generating leads within the first month, with compounding returns over 3–6 months.'
  },
  {
    question: `What if I'm not sure which package to choose?`,
    answer: `Book a free 30-minute business technology review. We'll review your business, existing assets, and goals, then recommend the right starting point. If you have an existing customer database, we almost always recommend starting with Customer Reactivation — it delivers the fastest ROI.`
  },
  {
    question: 'Are there any hidden costs?',
    answer: 'No. Our package prices cover strategy, implementation, management, and reporting. The only separate costs are ad spend (for Growth Engine and Complete Programme) and WhatsApp Business API fees if applicable. Both are clearly communicated before you commit.'
  },
  {
    question: 'What are the payment terms?',
    answer: '50% upfront to begin work, 50% at project midpoint. For the Complete Programme, we offer milestone-based payments. Monthly retainers are billed at the start of each month with a minimum 3-month commitment.'
  },
  {
    question: 'Can I start with one package and add more later?',
    answer: 'Absolutely. Our packages are designed to build on each other. Many clients start with Customer Reactivation, see results, then add Online Presence and Growth Engine. Previous work carries forward — nothing is wasted.'
  },
  {
    question: 'How does the Unicorn Programme revenue share work?',
    answer: 'The Unicorn Programme combines a ₦3,000,000 base fee with 10–20% of the incremental revenue we generate. This aligns our incentives directly with your growth. We only earn more when you earn more. The exact percentage is agreed during the strategy consultation.'
  },
  {
    question: 'What happens after the initial package is delivered?',
    answer: `After delivery, you can continue with a monthly retainer for ongoing management, optimisation, and growth. Retainer tiers range from ₦150,000 to ₦750,000 per month depending on scope. There's no obligation to continue — everything we build is yours to keep.`
  },
  {
    question: 'Do you offer refunds?',
    answer: `We don't offer blanket refunds, but we do guarantee our work. If a deliverable doesn't meet the agreed specification, we'll revise it until it does. Our strategy call ensures we're aligned before any money changes hands.`
  }
] as const


export const metadata: Metadata = {
  title: 'Transparent Pricing — Packages & Retainers',
  description: 'Clear, transparent pricing for Marketing4Effect services. Project packages from ₦2M to ₦9M, monthly retainers from ₦150K to ₦750K. No hidden fees, no surprises.',
}

export default function PricingPage() {
  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />

      {/* ================================================================ */}
      {/* HERO — Dark, compact                                             */}
      {/* ================================================================ */}
      <section className="section-dark pt-40 pb-20 md:pt-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/stock/pricing-hero.jpg" alt="Business investment planning" fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121228]/80 via-[#121228]/60 to-[#121228]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121228]/90 via-transparent to-[#121228]/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              {c.hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              {c.hero.headline}{' '}
              <span className="gradient-text-light">{c.hero.headlineHighlight}</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto">
              {c.hero.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* INDIVIDUAL PACKAGES — Light                                      */}
      {/* ================================================================ */}
      <section id="pricing-cards" className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {c.individualPhases.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading">
                {c.individualPhases.headline}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {c.individualPhases.tiers.map((tier, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <PricingCard tier={tier} />
              </ScrollReveal>
            ))}
          </div>

          {/* WhatsApp API cost footnote */}
          {c.individualPhases.footnote && (
            <p className="text-center text-xs text-neutral-400 mt-8 max-w-2xl mx-auto">
              {c.individualPhases.footnote}
            </p>
          )}
        </div>
      </section>

      {/* ================================================================ */}
      {/* FULL ENGAGEMENT — Dark                                           */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative rounded-2xl p-8 md:p-12 border border-accent-500/30 bg-gradient-to-br from-accent-500/5 via-transparent to-primary-500/5">
              {/* Glow effect */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent-500/20 via-transparent to-primary-500/20 blur-sm -z-10" />

              <div className="text-center mb-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                  {c.fullEngagement.badge}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading text-white mb-2">
                  {c.fullEngagement.title}
                </h2>
                <p className="text-lg text-neutral-400 mb-4">
                  {c.fullEngagement.subtitle}
                </p>
                <div className="mb-4">
                  <span className="text-4xl md:text-5xl font-bold font-heading text-white">
                    {c.fullEngagement.price}
                  </span>
                </div>
                <p className="text-base leading-relaxed text-neutral-400 max-w-2xl mx-auto">
                  {c.fullEngagement.description}
                </p>
              </div>

              <div className="mb-10">
                <h3 className="text-sm uppercase tracking-[3px] font-medium text-accent-700 mb-6 text-center">
                  {c.fullEngagement.featuresHeading}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {c.fullEngagement.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-sm text-neutral-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <Link href="/audit" className="btn-gold text-lg">
                  {c.fullEngagement.cta}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* UNICORN PROGRAMME — Light with accent                            */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-2xl p-8 md:p-12 bg-white border border-neutral-200/60 shadow-premium">
              <div className="text-center mb-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-500/10 border border-secondary-500/20 text-secondary-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                  {c.unicorn.badge}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-2">
                  {c.unicorn.title}
                </h2>
                <p className="text-lg text-neutral-600 mb-4">
                  {c.unicorn.subtitle}
                </p>
                <div className="mb-2">
                  <span className="text-4xl md:text-5xl font-bold font-heading text-neutral-900">
                    {c.unicorn.price}
                  </span>
                </div>
                <p className="text-base font-medium text-secondary-500 mb-4">
                  {c.unicorn.share}
                </p>
                <p className="text-base leading-relaxed text-neutral-600 max-w-2xl mx-auto">
                  {c.unicorn.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                {/* What You Get */}
                <div>
                  <h3 className="text-sm uppercase tracking-[3px] font-medium text-accent-700 mb-6">
                    {c.unicorn.whatYouGetHeading}
                  </h3>
                  <ul className="space-y-3">
                    {c.unicorn.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span className="text-sm text-neutral-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Who Qualifies */}
                <div>
                  <h3 className="text-sm uppercase tracking-[3px] font-medium text-secondary-500 mb-6">
                    {c.unicorn.whoQualifiesHeading}
                  </h3>
                  <ul className="space-y-3">
                    {c.unicorn.criteria.map((criterion, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-secondary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-neutral-600">{criterion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <Link href="/audit" className="btn-gold">
                  {c.unicorn.cta}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* MONTHLY RETAINER — Light with accent                             */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-700 text-xs uppercase tracking-[3px] font-medium mb-6">
                {c.retainer.badge}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-4">
                {c.retainer.title}
              </h2>
              <p className="text-lg text-neutral-600 mb-2">
                {c.retainer.subtitle}
              </p>
              <p className="text-base leading-relaxed text-neutral-600 max-w-2xl mx-auto">
                {c.retainer.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10">
            {c.retainer.tiers.map((tier, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="relative rounded-2xl p-8 h-full flex flex-col bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-1 hover:shadow-xl hover:border-primary-200 transition-all duration-500">
                  {/* Tier name */}
                  <h3 className="text-xl md:text-2xl font-semibold font-heading mb-4">
                    {tier.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-4">
                    <span className="text-3xl md:text-4xl font-bold font-heading text-neutral-900">
                      {tier.price}
                    </span>
                    <span className="text-base text-neutral-600 ml-1">
                      {tier.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-neutral-600 mb-6 flex-1">
                    {tier.description}
                  </p>

                  {/* Best for tag */}
                  <div className="mt-auto pt-4 border-t border-neutral-100">
                    <span className="text-xs uppercase tracking-[2px] font-medium text-accent-700">
                      Best for: {tier.bestFor}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="text-center text-sm text-neutral-600">
              {c.retainer.note}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CRM-ONLY PRICING — Just Need the Platform? (Dark)               */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                Standalone Platform
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Just Need the{' '}
                <span className="gradient-text-light">CRM Platform?</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mt-6">
                Use the Business Growth Engine on its own — without a full marketing package.
                All the tools your business needs to manage WhatsApp conversations, run campaigns, and grow customer relationships.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mx-auto mb-12 w-fit">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Included free with all M4E service packages
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '₦50,000',
                period: '/month',
                description: 'Perfect for small businesses getting started with WhatsApp marketing and customer management.',
                features: [
                  'Up to 1,000 contacts',
                  '5 campaigns per month',
                  'WhatsApp inbox & messaging',
                  'Basic campaign templates',
                  'Contact import (CSV, Excel)',
                  'Basic analytics dashboard',
                  'Email support',
                ],
                popular: false,
              },
              {
                name: 'Professional',
                price: '₦120,000',
                period: '/month',
                description: 'For growing businesses that need Artificial Intelligence automation and unlimited campaign power.',
                features: [
                  'Up to 10,000 contacts',
                  'Unlimited campaigns',
                  'Everything in Starter, plus:',
                  'AI-powered chatbot',
                  'All 14 campaign templates',
                  'WhatsApp Import Bridge',
                  'Photo import (AI reads handwritten lists)',
                  'Advanced analytics & RFM scoring',
                  'Ban protection engine',
                  'Priority support',
                ],
                popular: true,
              },
              {
                name: 'Business',
                price: '₦250,000',
                period: '/month',
                description: 'For established businesses that need unlimited scale, dedicated support, and custom integrations.',
                features: [
                  'Unlimited contacts',
                  'Everything in Professional, plus:',
                  'Dedicated account manager',
                  'Custom integrations',
                  'Multi-branch support',
                  'Custom chatbot training',
                  'White-label options',
                  'Phone & WhatsApp support',
                  'Quarterly strategy reviews',
                ],
                popular: false,
              },
            ].map((tier, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div
                  className={`rounded-2xl p-8 h-full flex flex-col ${
                    tier.popular
                      ? 'bg-gradient-to-b from-accent-500/10 to-transparent border-2 border-accent-500/30 relative'
                      : 'bg-white/5 border border-white/10'
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent-500 text-primary-900 text-xs font-bold uppercase tracking-wider">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-semibold font-heading text-white mb-2">
                    {tier.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-bold font-heading text-accent-500">
                      {tier.price}
                    </span>
                    <span className="text-sm text-neutral-400">{tier.period}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-400 mb-6">
                    {tier.description}
                  </p>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-neutral-300">
                        <svg
                          className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.5 12.75l6 6 9-13.5"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/audit"
                    className={`block text-center py-3 px-6 rounded-lg font-medium transition-all ${
                      tier.popular
                        ? 'btn-gold'
                        : 'border border-white/20 text-white hover:bg-white/10'
                    }`}
                  >
                    Start Free Trial
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-10">
              <p className="text-sm text-neutral-400">
                Save 20% with annual billing. All plans include a 14-day free trial.
                WhatsApp Business API messaging costs are billed separately at Meta&apos;s standard rates.
              </p>
              <p className="text-sm text-accent-500 mt-3 font-medium">
                Or get full CRM access included free with any{' '}
                <Link href="#pricing-cards" className="underline hover:text-accent-400">
                  M4E service package
                </Link>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CTA — Dark                                                       */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121228] via-primary-900 to-[#121228]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              {c.cta.headline}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              {c.cta.description}
            </p>
            <Link href="/audit" className="btn-gold text-lg">
              {c.cta.ctaPrimary}
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PRICING GUIDE — Understanding Your Investment (Light)            */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-700 text-xs uppercase tracking-[3px] font-medium mb-6">
                Investment Guide
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading">
                Understanding{' '}
                <span className="gradient-text">Your Investment</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600 mt-6">
                Every business is different. Here's what shapes your investment and what you can expect at each level.
              </p>
            </div>
          </ScrollReveal>

          {/* What Drives Costs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <ScrollReveal>
              <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium h-full">
                <h3 className="text-xl md:text-2xl font-semibold font-heading mb-6">
                  What Shapes Your Investment
                </h3>
                <div className="space-y-5">
                  {[
                    { title: 'Customer Database Size', desc: 'Larger databases require more segmentation, personalised messaging, and multi-wave campaigns to maximise reactivation rates.' },
                    { title: 'Number of Channels', desc: 'Email-only campaigns cost less than multi-channel approaches combining email, SMS, WhatsApp, and retargeting ads.' },
                    { title: 'Creative Complexity', desc: 'Custom brand identity, professional photography, and video production add depth to your marketing but require more investment.' },
                    { title: 'Market Competition', desc: 'Highly competitive industries need more sophisticated targeting, higher ad budgets, and more frequent optimisation cycles.' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-sm font-bold text-primary-500">{i + 1}</span>
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-neutral-900 mb-1">{item.title}</h4>
                        <p className="text-sm leading-relaxed text-neutral-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium h-full">
                <h3 className="text-xl md:text-2xl font-semibold font-heading mb-6">
                  ROI Expectations by Package
                </h3>
                <div className="space-y-6">
                  {[
                    { name: 'Customer Reactivation', price: '₦2M', roi: 'Typically pays for itself within 60–90 days through reactivated revenue. Average 3–5x return on dormant customer databases.', color: 'accent' },
                    { name: 'Online Presence', price: '₦3.5M', roi: 'Builds your digital foundation over 6–8 weeks. Returns compound as your professional presence attracts higher-quality leads.', color: 'primary' },
                    { name: 'Growth Engine', price: '₦5M', roi: 'Active lead generation starts within 30 days. Expect 2–4x return on combined investment within 6 months as campaigns optimise.', color: 'secondary' },
                  ].map((item, i) => (
                    <div key={i} className={`rounded-xl p-5 border ${
                      item.color === 'accent' ? 'bg-accent-500/5 border-accent-500/20' :
                      item.color === 'primary' ? 'bg-primary-500/5 border-primary-500/20' :
                      'bg-secondary-500/5 border-secondary-500/20'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-base font-semibold text-neutral-900">{item.name}</h4>
                        <span className={`text-sm font-bold ${
                          item.color === 'accent' ? 'text-accent-700' :
                          item.color === 'primary' ? 'text-primary-500' :
                          'text-secondary-500'
                        }`}>{item.price}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-neutral-600">{item.roi}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* BUDGET VS PREMIUM — Choosing the Right Level (Dark)             */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                Choosing Your Package
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Choosing the{' '}
                <span className="gradient-text-light">Right Level</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400 mt-6">
                Honest guidance to help you invest wisely. Not every business needs every package.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {[
              {
                title: 'Start Here If…',
                subtitle: 'You have an existing customer database',
                recommendation: 'Customer Reactivation (₦2M)',
                points: [
                  `You've been in business 2+ years`,
                  'You have customer records (even in spreadsheets)',
                  'You want the fastest possible ROI',
                  'You need to prove marketing works before investing more',
                ],
                highlight: 'Best first step for most businesses',
                color: 'accent',
              },
              {
                title: 'Level Up When…',
                subtitle: 'You need a professional digital presence',
                recommendation: 'Online Presence (₦3.5M)',
                points: [
                  'Your website is outdated or non-existent',
                  `You're losing credibility to competitors online`,
                  'You need consistent branding across channels',
                  'You want to attract higher-value clients',
                ],
                highlight: 'Essential for businesses going digital',
                color: 'primary',
              },
              {
                title: 'Go All-In When…',
                subtitle: `You're ready for aggressive growth`,
                recommendation: 'Complete Programme (₦9M)',
                points: [
                  `You've validated your market and product`,
                  'You have budget for ongoing ad spend',
                  'You want an integrated system, not piecemeal tactics',
                  `You're targeting significant revenue growth this year`,
                ],
                highlight: 'Maximum impact, maximum efficiency',
                color: 'secondary',
              },
            ].map((card, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full flex flex-col bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
                  <div className={`text-xs uppercase tracking-[2px] font-medium mb-4 ${
                    card.color === 'accent' ? 'text-accent-500' :
                    card.color === 'primary' ? 'text-primary-400' :
                    'text-secondary-400'
                  }`}>
                    {card.title}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold font-heading text-white mb-2">
                    {card.subtitle}
                  </h3>
                  <p className={`text-sm font-bold mb-6 ${
                    card.color === 'accent' ? 'text-accent-500' :
                    card.color === 'primary' ? 'text-primary-400' :
                    'text-secondary-400'
                  }`}>
                    → {card.recommendation}
                  </p>
                  <ul className="space-y-3 mb-6 flex-1">
                    {card.points.map((point, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          card.color === 'accent' ? 'text-accent-500' :
                          card.color === 'primary' ? 'text-primary-400' :
                          'text-secondary-400'
                        }`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span className="text-sm text-neutral-300">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4 border-t border-white/10">
                    <span className={`text-xs uppercase tracking-[2px] font-medium ${
                      card.color === 'accent' ? 'text-accent-500' :
                      card.color === 'primary' ? 'text-primary-400' :
                      'text-secondary-400'
                    }`}>
                      {card.highlight}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center">
              <p className="text-base text-neutral-400 mb-6">
                Not sure where to start? We'll help you decide during a free strategy call.
              </p>
              <Link href="/audit" className="btn-outline">
                Get Your Free Business Technology Review
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* COST TRANSPARENCY — No Hidden Costs (Light)                     */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-700 text-xs uppercase tracking-[3px] font-medium mb-6">
                Full Transparency
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading">
                No Hidden{' '}
                <span className="gradient-text">Costs</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600 mt-6">
                We believe in complete pricing transparency. Here's exactly what's included and what's separate.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {/* Included */}
            <ScrollReveal>
              <div className="rounded-2xl p-8 h-full bg-white border border-neutral-200/60 shadow-premium">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900">
                  Included in Every Package
                </h3>
                <ul className="space-y-3">
                  {[
                    'Strategy development & planning',
                    'Full implementation & setup',
                    'Ongoing campaign management',
                    'Monthly performance reporting',
                    'Direct access to your strategist',
                    'All creative assets produced',
                    'Technical setup & integrations',
                    'Post-delivery handover & training',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-sm text-neutral-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Separate Costs */}
            <ScrollReveal delay={100}>
              <div className="rounded-2xl p-8 h-full bg-white border border-neutral-200/60 shadow-premium">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900">
                  Separate Costs
                </h3>
                <ul className="space-y-4">
                  {[
                    { item: 'Advertising spend', detail: 'Applies to Growth Engine & Complete Programme. You control the budget directly. We recommend minimum ₦500,000/month.' },
                    { item: 'WhatsApp Business API', detail: 'Per-conversation fees charged by Meta. Typically ₦15–45 per conversation depending on type.' },
                    { item: 'Premium stock assets', detail: 'Only if your project requires licensed premium photography or video beyond what we produce.' },
                  ].map((cost, i) => (
                    <li key={i}>
                      <span className="text-sm font-semibold text-neutral-900 block mb-1">{cost.item}</span>
                      <span className="text-sm leading-relaxed text-neutral-600">{cost.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Payment Terms */}
            <ScrollReveal delay={200}>
              <div className="rounded-2xl p-8 h-full bg-white border border-neutral-200/60 shadow-premium">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900">
                  Payment Terms
                </h3>
                <div className="space-y-5">
                  {[
                    { term: 'Individual Packages', detail: '50% upfront to begin work, 50% at project midpoint.' },
                    { term: 'Complete Programme', detail: 'Milestone-based payments spread across the engagement timeline.' },
                    { term: 'Monthly Retainers', detail: 'Billed at the start of each month. Minimum 3-month commitment.' },
                    { term: 'Unicorn Programme', detail: '₦3M base fee upfront, revenue share calculated and invoiced monthly.' },
                  ].map((payment, i) => (
                    <div key={i}>
                      <span className="text-sm font-semibold text-neutral-900 block mb-1">{payment.term}</span>
                      <span className="text-sm leading-relaxed text-neutral-600">{payment.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* PRICING FAQ — Dark                                               */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Pricing{' '}
                <span className="gradient-text-light">FAQ</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <FAQAccordion items={pricingFAQs} isDark={true} />
          </ScrollReveal>

          <ScrollReveal>
            <div className="text-center mt-12">
              <p className="text-base text-neutral-400 mb-6">
                Still have questions? Let's talk through your specific situation.
              </p>
              <Link href="/audit" className="btn-gold">
                Get Your Free Business Technology Review
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
