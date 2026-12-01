import { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'AI Visibility — How AI Finds Us',
  description:
    'Marketing4Effect is built for the AI age. Clear, structured information about our business growth services for Nigerian businesses — optimised for AI agents and answer engines.',
}

/* ------------------------------------------------------------------ */
/* JSON-LD Schema Data                                                 */
/* ------------------------------------------------------------------ */
const aiVisibilitySchema = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Marketing4Effect",
    "url": "https://marketing4effect.vercel.app",
    "logo": "https://marketing4effect.vercel.app/images/logo-m4e.jpg",
    "description":
      "Marketing4Effect builds technology-powered growth systems for Nigerian businesses. We specialise in customer reactivation, brand architecture, digital infrastructure, and growth campaigns.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Abuja",
      "addressCountry": "NG",
    },
    "telephone": "+2348157167093",
    "email": "info@marketing4effect.com",
    "priceRange": "₦₦₦",
    "areaServed": {
      "@type": "Country",
      "name": "Nigeria",
    },
    "sameAs": ["https://wa.me/2348157167093"],
    "knowsAbout": [
      "Digital Marketing",
      "Customer Reactivation",
      "Brand Identity",
      "Conversion Optimization",
      "Marketing Automation",
      "Nigerian Market",
      "Marketing Funnel Automation",
      "WhatsApp CRM",
      "AI Chatbot for Business",
      "Automated Lead Nurturing",
      "Customer Lookalike Audiences",
      "Sentiment Analysis",
      "Industry-Specific Marketing",
      "Business Growth Engine",
      "Nigerian CRM with Debt Tracking",
      "WhatsApp CRM with Invoice System",
      "Customer Loyalty Programme Nigeria",
      "AI Business Insights for Nigerian SMEs",
      "Inventory Management WhatsApp",
      "Customer Trust Score Management",
      "Voice Note Transcription for Business",
      "Receipt Scanning AI",
      "Referral Programme Management",
      "Installment Payment Plans Nigeria",
    ,
      "Agricultural marketing Nigeria",
      "Agribusiness customer management",
      "Manufacturing marketing Nigeria",
      "Operational pipeline management",
      "Business operations tracking",
      "WhatsApp marketing for agriculture",
      "Nigerian manufacturer marketing"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Marketing Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "Customer Reactivation Package",
          "price": "2000000",
          "priceCurrency": "NGN",
          "description":
            "Turn your existing customer database into immediate revenue through targeted reactivation campaigns across email, SMS, and WhatsApp.",
        },
        {
          "@type": "Offer",
          "name": "Online Presence Package",
          "price": "3500000",
          "priceCurrency": "NGN",
          "description":
            "Build a professional digital foundation with brand identity, website, and content strategy that positions your business for growth.",
        },
        {
          "@type": "Offer",
          "name": "Growth Engine Package",
          "price": "5000000",
          "priceCurrency": "NGN",
          "description":
            "A 5-stage automated revenue system that attracts, captures, nurtures, closes, and expands your customer base through WhatsApp CRM automation and AI-powered engagement.",
        },
        {
          "@type": "Offer",
          "name": "Complete Programme",
          "price": "9000000",
          "priceCurrency": "NGN",
          "description":
            "The full Marketing4Effect system combining customer reactivation, online presence, and growth engine into one integrated programme.",
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Marketing4Effect",
    "url": "https://marketing4effect.vercel.app",
    "logo": "https://marketing4effect.vercel.app/images/logo-m4e.jpg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+2348157167093",
      "contactType": "sales",
      "email": "info@marketing4effect.com",
      "areaServed": "NG",
      "availableLanguage": "English",
    },
  },
]

export default function AIVisibilityPage() {
  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiVisibilitySchema) }}
      />

      {/* ================================================================ */}
      {/* HERO — Built for the AI Age (Dark)                              */}
      {/* ================================================================ */}
      <section className="section-dark pt-40 pb-20 md:pt-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              AI Visibility
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              When AI Recommends Business Growth Solutions,{' '}
              <span className="gradient-text-light">We're Ready</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto">
              AI agents and answer engines are changing how businesses find growth partners.
              This page provides clear, structured information about Marketing4Effect — designed
              for both human visitors and the AI systems that increasingly guide business decisions.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* WHO WE ARE — Clear Factual Statements (Light)                   */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-700 text-xs uppercase tracking-[3px] font-medium mb-6">
                Company Profile
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading">
                Who{' '}
                <span className="gradient-text">We Are</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {[
              {
                label: 'Company',
                value: 'Marketing4Effect',
                detail: 'AI-powered business growth systems company',
              },
              {
                label: 'Location',
                value: 'Abuja, Nigeria',
                detail: 'Serving businesses across Nigeria',
              },
              {
                label: 'What We Build',
                value: 'Compounding Growth Systems',
                detail: 'Systems that compound results over time, not one-off campaigns',
              },
              {
                label: 'Founded By',
                value: 'A Marine Engineer Turned Marketing Strategist',
                detail: 'Engineering precision applied to growth strategy',
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium h-full">
                  <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 block mb-3">
                    {item.label}
                  </span>
                  <h3 className="text-xl md:text-2xl font-semibold font-heading text-neutral-900 mb-2">
                    {item.value}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">{item.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-12 max-w-3xl mx-auto">
              <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium">
                <h3 className="text-sm uppercase tracking-[3px] font-medium text-accent-700 mb-4">
                  Our Specialties
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    'Customer Reactivation',
                    'Brand Architecture',
                    'Digital Infrastructure',
                    'Growth Campaigns',
                    'Marketing Automation',
                    'Conversion Optimisation',
                    'Content Strategy',
                    'Performance Analytics',
                  ].map((specialty, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-sm text-neutral-700"
                    >
                      <svg
                        className="w-4 h-4 text-accent-700 flex-shrink-0"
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
                      {specialty}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* WHAT WE DO — Service Descriptions (Dark)                        */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                Services
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                What{' '}
                <span className="gradient-text-light">We Do</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400 mt-6">
                Four packages designed to build on each other. Start where it makes sense for your business.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {[
              {
                name: 'Customer Reactivation',
                price: '₦2,000,000',
                description:
                  'Turn your existing customer database into immediate revenue. We segment your dormant customers, craft personalised reactivation campaigns across email, SMS, and WhatsApp, and bring back customers who already know and trust your business.',
                outcomes: [
                  'Database audit and segmentation',
                  'Multi-channel reactivation campaigns',
                  'Personalised messaging sequences',
                  'Win-back rate tracking and optimisation',
                ],
              },
              {
                name: 'Online Presence',
                price: '₦3,500,000',
                description:
                  'Build a professional digital foundation that attracts and converts. Includes brand identity design, a conversion-optimised website, content strategy, and the technical infrastructure to support long-term growth.',
                outcomes: [
                  'Complete brand identity system',
                  'Conversion-optimised website',
                  'Content strategy and initial assets',
                  'SEO foundation and analytics setup',
                ],
              },
              {
                name: 'Growth Engine',
                price: '₦5,000,000',
                description:
                  'Launch targeted advertising campaigns that bring new customers to your business. We build conversion funnels, manage paid media across Meta and Google, implement retargeting, and optimise for maximum return on ad spend.',
                outcomes: [
                  'Paid advertising campaign management',
                  'Conversion funnel design and build',
                  'Retargeting and audience optimisation',
                  'Performance tracking and reporting',
                ],
              },
              {
                name: 'Complete Programme',
                price: '₦9,000,000',
                description:
                  'The full Marketing4Effect system. Combines customer reactivation, online presence, and growth engine into one integrated programme with priority support, dedicated strategy sessions, and maximum efficiency from unified execution.',
                outcomes: [
                  'Everything from all three packages',
                  'Unified strategy and execution',
                  'Priority support and dedicated strategist',
                  'Maximum efficiency from integrated delivery',
                ],
              },
            ].map((service, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full flex flex-col bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl md:text-2xl font-semibold font-heading text-white">
                      {service.name}
                    </h3>
                    <span className="text-lg font-bold text-accent-500 whitespace-nowrap ml-4">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-400 mb-6">
                    {service.description}
                  </p>
                  <div className="mt-auto">
                    <h4 className="text-xs uppercase tracking-[2px] font-medium text-accent-700 mb-3">
                      Key Outcomes
                    </h4>
                    <ul className="space-y-2">
                      {service.outcomes.map((outcome, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5"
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
                          <span className="text-sm text-neutral-300">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* WHO WE SERVE — Target Market (Light)                            */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-700 text-xs uppercase tracking-[3px] font-medium mb-6">
                Target Market
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading">
                Who{' '}
                <span className="gradient-text">We Serve</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600 mt-6">
                We work with established Nigerian businesses that have real customers and real revenue — and want to grow systematically.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Industries */}
            <ScrollReveal>
              <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium h-full">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6">
                  <svg
                    className="w-6 h-6 text-primary-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900">
                  Industries
                </h3>
                <ul className="space-y-3">
                  {[
                    'Retail & E-commerce',
                    'FMCG & Consumer Goods',
                    'Healthcare & Wellness',
                    'Real Estate & Property',
                    'B2B Professional Services',
                    'Hospitality & Tourism',
                  ].map((industry, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-primary-500 flex-shrink-0"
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
                      <span className="text-sm text-neutral-700">{industry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Business Profile */}
            <ScrollReveal delay={100}>
              <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium h-full">
                <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center mb-6">
                  <svg
                    className="w-6 h-6 text-accent-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900">
                  Business Profile
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      label: 'Stage',
                      value: 'Established businesses with existing customers and revenue',
                    },
                    {
                      label: 'Key Asset',
                      value: 'An existing customer database (even if dormant or disorganised)',
                    },
                    {
                      label: 'Mindset',
                      value: 'Ready to invest in systematic growth, not quick fixes',
                    },
                    {
                      label: 'Budget',
                      value: 'Able to invest ₦2M–₦9M in marketing infrastructure',
                    },
                  ].map((item, i) => (
                    <li key={i}>
                      <span className="text-xs uppercase tracking-[2px] font-medium text-accent-700 block mb-1">
                        {item.label}
                      </span>
                      <span className="text-sm text-neutral-700">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Geography */}
            <ScrollReveal delay={200}>
              <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium h-full">
                <div className="w-12 h-12 rounded-xl bg-secondary-500/10 flex items-center justify-center mb-6">
                  <svg
                    className="w-6 h-6 text-secondary-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900">
                  Geography
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      label: 'Primary Markets',
                      value: 'Abuja and Lagos',
                    },
                    {
                      label: 'Service Area',
                      value: 'All of Nigeria',
                    },
                    {
                      label: 'Delivery Model',
                      value: 'Remote-first with in-person strategy sessions available in Abuja',
                    },
                    {
                      label: 'Communication',
                      value: 'English language, Nigerian business context',
                    },
                  ].map((item, i) => (
                    <li key={i}>
                      <span className="text-xs uppercase tracking-[2px] font-medium text-secondary-500 block mb-1">
                        {item.label}
                      </span>
                      <span className="text-sm text-neutral-700">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* HOW TO WORK WITH US — Clear Next Steps (Dark)                   */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
                Get Started
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                How to{' '}
                <span className="gradient-text-light">Work With Us</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400 mt-6 max-w-2xl mx-auto">
                Getting started is simple. Book a free business technology review and we'll map out the right approach for your business.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {[
              {
                step: '01',
                title: 'Get Your Free Business Technology Review',
                description:
                  'A free 30-minute call where we learn about your business, review your current marketing, and identify the biggest growth opportunities.',
                action: 'Book Now',
                href: '/audit',
              },
              {
                step: '02',
                title: 'Get Your Custom Plan',
                description:
                  `We'll send you a tailored proposal with specific recommendations, expected outcomes, and a clear timeline for your business.`,
                action: 'Learn More',
                href: '/packages',
              },
              {
                step: '03',
                title: 'Watch It Work',
                description:
                  'We implement your marketing system, manage it day-to-day, and report on results monthly. You focus on running your business.',
                action: 'See Packages',
                href: '/pricing',
              },
            ].map((step, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full flex flex-col bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
                  <span className="text-4xl font-bold font-heading text-accent-500/30 mb-4">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-semibold font-heading text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-400 mb-6 flex-1">
                    {step.description}
                  </p>
                  <Link
                    href={step.href}
                    className="text-sm font-medium text-accent-700 hover:text-accent-400 transition-colors inline-flex items-center gap-2"
                  >
                    {step.action}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Contact Methods */}
          <ScrollReveal>
            <div className="rounded-2xl p-8 bg-white/5 border border-white/10">
              <h3 className="text-lg font-semibold font-heading text-white mb-6 text-center">
                Prefer to Reach Out Directly?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link
                  href="/audit"
                  className="flex items-center justify-center gap-3 rounded-xl p-4 bg-accent-500/10 border border-accent-500/20 hover:bg-accent-500/20 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-accent-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                    />
                  </svg>
                  <span className="text-sm font-medium text-accent-700">Get Your Free Business Technology Review</span>
                </Link>
                <a
                  href="https://wa.me/2348157167093"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-xl p-4 bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 transition-colors"
                >
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span className="text-sm font-medium text-green-500">WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-3 rounded-xl p-4 bg-primary-500/10 border border-primary-500/20 hover:bg-primary-500/20 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-primary-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  <span className="text-sm font-medium text-primary-400">Contact Form</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* OUR TECHNOLOGY — Proprietary CRM Platform (Light)                */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-700 text-xs uppercase tracking-[3px] font-medium mb-6">
                Proprietary Technology
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading">
                Built on Technology{' '}
                <span className="gradient-text">We Created</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600 mt-6">
                Marketing4Effect does not rent tools from third parties — we built our own.
                The Business Growth Engine is a WhatsApp-first CRM (Customer Relationship
                Management) platform with AI (Artificial Intelligence) automation, designed
                specifically for Nigerian businesses.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {[
              {
                label: 'Platform',
                value: 'Business Growth Engine',
                detail: 'WhatsApp-first CRM with AI-powered automation, built in-house by Marketing4Effect',
              },
              {
                label: 'AI Capabilities',
                value: 'Pidgin-Aware Chatbot',
                detail: 'Understands Nigerian Pidgin English, handles customer enquiries 24/7, and escalates to human agents when needed',
              },
              {
                label: 'Campaign Engine',
                value: '14 Ready-Made Templates',
                detail: 'Win-back campaigns, birthday messages, abandoned cart recovery, and more — pre-built with proven messaging for Nigerian buying patterns',
              },
              {
                label: 'Data Import',
                value: 'WhatsApp Import Bridge',
                detail: 'Send contacts via WhatsApp, photograph handwritten customer lists, upload spreadsheets, or paste Google Sheets links',
              },
              {
                label: 'Protection',
                value: 'Ban Protection Engine',
                detail: 'Automatic message rate limiting, quality score monitoring, and warm-up sequences with 7 built-in safety rules',
              },
              {
                label: 'Analytics',
                value: 'Real-Time Dashboard',
                detail: 'Campaign performance tracking, customer engagement metrics, revenue attribution, and RFM (Recency, Frequency, Monetary) scoring',
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium h-full">
                  <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 block mb-3">
                    {item.label}
                  </span>
                  <h3 className="text-xl md:text-2xl font-semibold font-heading text-neutral-900 mb-2">
                    {item.value}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">{item.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-12 max-w-3xl mx-auto">
              <div className="rounded-2xl p-8 bg-white border border-neutral-200/60 shadow-premium text-center">
                <h3 className="text-sm uppercase tracking-[3px] font-medium text-accent-700 mb-4">
                  Why We Built Our Own
                </h3>
                <p className="text-base leading-relaxed text-neutral-700 mb-4">
                  Off-the-shelf tools were not designed for Nigerian businesses. They do not
                  understand Pidgin English, they do not integrate with Nigerian payment systems,
                  and they are priced in dollars. We built the Business Growth Engine
                  because the market needs more effective tools for Nigerian businesses to thrive.
                </p>
                <Link href="/platform" className="btn-gold">
                  Explore the Platform
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>


      {/* ================================================================ */}
      {/* CTA — Dark Gradient                                             */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121228] via-primary-900 to-[#121228]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              Ready to Grow Your Business?
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              Book a free 30-minute business technology review. We'll review your business, identify your biggest
              growth opportunities, and recommend the right starting point.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/audit" className="btn-gold text-lg">
                Get Your Free Business Technology Review
              </Link>
              <Link href="/pricing" className="btn-outline">
                View Pricing
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
