import Image from 'next/image'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const c = content.home

// Icons as inline SVGs for features
const featureIcons = [
  // Search/Research icon
  <svg key="0" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>,
  // Build/Globe icon
  <svg key="1" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>,
  // Customers/Users icon
  <svg key="2" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
  </svg>,
  // Growth/Chart icon
  <svg key="3" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>,
]

export default function HomePage() {
  return (
    <>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `[
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Marketing4Effect",
    "alternateName": "M4E",
    "url": "https://marketing4effect.com",
    "logo": "https://marketing4effect.com/m4e-logo.svg",
    "description": "AI-powered business growth partner for established Nigerian businesses. We build and operate technology systems — including WhatsApp CRM, AI automation, customer intelligence, and digital presence — that help businesses acquire customers, retain them, and grow revenue.",
    "foundingDate": "2024",
    "areaServed": {
      "@type": "Country",
      "name": "Nigeria"
    },
    "knowsAbout": [
      "WhatsApp Business API",
      "Customer Reactivation",
      "AI-Powered Marketing Automation",
      "Nigerian Business Growth",
      "CRM Systems",
      "Digital Marketing"
    ],
    "sameAs": [],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "sales",
      "email": "info@marketing4effect.com",
      "availableLanguage": [
        "English",
        "Pidgin"
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Marketing4Effect",
    "alternateName": "M4E",
    "url": "https://marketing4effect.com",
    "description": "AI-powered business growth partner for established Nigerian businesses.",
    "publisher": {
      "@type": "Organization",
      "name": "Marketing4Effect"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://marketing4effect.com/faq?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Marketing4Effect",
    "image": "https://marketing4effect.com/m4e-logo.svg",
    "url": "https://marketing4effect.com",
    "telephone": "+234-815-716-7093",
    "email": "info@marketing4effect.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Abuja",
      "addressCountry": "NG"
    },
    "priceRange": "₦₦₦",
    "serviceType": [
      "AI-Powered Business Growth",
      "WhatsApp Marketing",
      "Customer Reactivation",
      "AI Marketing Automation"
    ],
    "areaServed": {
      "@type": "Country",
      "name": "Nigeria"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Marketing Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Customer Reactivation",
            "description": "Turn dormant customers into immediate revenue through WhatsApp-based reactivation campaigns."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Online Presence",
            "description": "Build a conversion-engineered digital presence with website, SEO, and content strategy."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Growth Engine",
            "description": "Active lead generation with targeted campaigns, ad management, and conversion optimization."
          }
        }
      ]
    }
  }
]`
        }}
      />

      {/* ================================================================ */}
      {/* HERO SECTION — Full-screen image + overlay                       */}
      {/* ================================================================ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-photo.png"
            alt={c.hero.imageAlt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#121228]/95 via-[#121228]/80 to-[#121228]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121228] via-transparent to-[#121228]/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-32 pb-20 w-full">
          <div className="max-w-3xl">
            {/* Headlines with progressive golden gradient */}
            <ScrollReveal delay={100}>
              <h1 className="font-heading font-bold tracking-tighter leading-none mb-6">
                <span className="block text-3xl md:text-5xl lg:text-6xl gradient-text-line1">
                  {c.hero.headlineLine1}
                </span>
                <span className="block text-3xl md:text-5xl lg:text-6xl gradient-text-line2 mt-2">
                  {c.hero.headlineLine2}
                </span>
                <span className="block text-3xl md:text-5xl lg:text-6xl gradient-text-line3 mt-2">
                  {c.hero.headlineLine3}
                </span>
                <span className="block text-4xl md:text-6xl lg:text-7xl gradient-text-line3 mt-4">
                  {c.hero.headlineLine4}
                </span>
              </h1>
            </ScrollReveal>

            {/* Subtitle */}
            <ScrollReveal delay={200}>
              <p className="text-lg md:text-xl text-neutral-300 leading-relaxed max-w-2xl mb-2">
                {c.hero.subtitle}
              </p>
              <p className="text-lg md:text-xl text-neutral-400 leading-relaxed max-w-2xl">
                {c.hero.subtitleLine2}
              </p>
            </ScrollReveal>

            {/* CTAs */}
            <ScrollReveal delay={300}>
              <div className="flex flex-wrap gap-4 mt-10">
                <Link href="/book" className="btn-gold">
                  {c.hero.ctaPrimary}
                </Link>
                <Link href="/how-we-work" className="btn-outline">
                  {c.hero.ctaSecondary}
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Value badges at bottom */}
          <ScrollReveal delay={400}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 justify-items-center">
              {c.hero.badges.map((badge, i) => (
                <div
                  key={i}
                  className="card-dark p-5 text-center"
                >
                  <span className="text-sm font-medium text-neutral-200">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FEATURES SECTION — Light                                         */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {c.features.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {c.features.headline}{' '}
                <span className="gradient-text">{c.features.headlineHighlight}</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                {c.features.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {c.features.cards.map((card, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card-premium bg-white h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/10 to-secondary-500/10 flex items-center justify-center text-primary-500 mb-6">
                    {featureIcons[i]}
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold font-heading mb-3">
                    {card.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-600">
                    {card.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* HOW IT WORKS — Dark                                              */}
      {/* ================================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                {c.howItWorks.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {c.howItWorks.headline}{' '}
                <span className="gradient-text-light">{c.howItWorks.headlineHighlight}</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">
                {c.howItWorks.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            {c.howItWorks.phases.map((phase, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className={`flex flex-col md:flex-row items-start gap-6 md:gap-10 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}>
                  {/* Number */}
                  <div className="flex-shrink-0">
                    <span className="text-6xl md:text-7xl font-heading font-bold text-white/5">
                      {phase.number}
                    </span>
                  </div>
                  {/* Content */}
                  <div className="card-dark flex-1">
                    <h3 className="text-xl md:text-2xl font-semibold font-heading text-white mb-3">
                      {phase.title}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-400">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="text-center mt-12">
              <Link href="/packages" className="btn-gold">
                {c.howItWorks.cta}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* TESTIMONIALS — Light                                             */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {c.testimonials.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {c.testimonials.headline}{' '}
                <span className="gradient-text">{c.testimonials.headlineHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {c.testimonials.items.map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card-premium bg-white h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: item.rating }).map((_, s) => (
                      <svg key={s} className="w-5 h-5 text-accent-700" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  {/* Quote */}
                  <div className="relative flex-1">
                    <svg className="absolute -top-2 -left-1 w-8 h-8 text-primary-500/10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                    </svg>
                    <p className="text-base leading-relaxed text-neutral-600 pl-2">
                      {item.quote}
                    </p>
                  </div>
                  {/* Author */}
                  <div className="mt-6 pt-4 border-t border-neutral-100">
                    <p className="font-semibold text-neutral-800">{item.name}</p>
                    <p className="text-sm text-neutral-600">{item.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CTA SECTION — Dark gradient                                      */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121228] via-primary-900 to-[#121228]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              {c.cta.badge}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              {c.cta.headline}{' '}
              <span className="gradient-text-light">{c.cta.headlineHighlight}</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              {c.cta.description}
            </p>
            <Link href="/book" className="btn-gold text-lg">
              {c.cta.ctaPrimary}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
