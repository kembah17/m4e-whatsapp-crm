import Image from 'next/image'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'
import { SectionDivider } from '@/components/SectionDivider'
import { GridBackground } from '@/components/GridBackground'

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
    "description": "WhatsApp Customer Intelligence Platform for Nigerian businesses. Voice note transcription, Pidgin-aware sentiment analysis, customer trust scoring, debt tracking, invoicing, inventory, and loyalty programmes \u2014 capabilities no other WhatsApp CRM offers.",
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
    "priceRange": "\u20a6\u20a6\u20a6",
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
      {/* HERO SECTION \u2014 Full-screen image + overlay                       */}
      {/* ================================================================ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-photo.jpg"
            alt={c.hero.imageAlt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#121228]/80 via-[#121228]/60 to-[#121228]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121228]/90 via-transparent to-[#121228]/20" />
          {/* Spotlight gradient overlay */}
          <div className="absolute inset-0 bg-spotlight" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-40 pb-20 md:pt-32 w-full">
          <div className="max-w-3xl">
            {/* Headlines with progressive golden gradient */}
            <ScrollReveal delay={100}>
              <h1 className="font-heading font-bold tracking-tighter leading-none mb-6">
                <span className="block text-3xl md:text-5xl lg:text-6xl gradient-text-line1">
                  Your <span className="text-[#25D366] drop-shadow-[0_0_12px_rgba(37,211,102,0.4)]" style={{ fontStyle: 'italic', fontWeight: 800 }}>WhatsApp</span> Knows
                </span>
                <span className="block text-3xl md:text-5xl lg:text-6xl gradient-text-line2 mt-2">
                  Who Will Buy.
                </span>
                <span className="block text-3xl md:text-5xl lg:text-6xl gradient-text-line3 mt-2">
                  Your Business Doesn&apos;t?
                </span>
                <span className="block text-4xl md:text-6xl lg:text-7xl mt-4 text-white font-extrabold" style={{ textShadow: '0 0 30px rgba(232,185,49,0.3)' }}>
                  We Change That.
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
                <Link href="/audit" className="btn-gold">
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
                  className="card-dark p-5 text-center hover-lift"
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
      {/* BRIDGE SECTION \u2014 Dark band (compact)                             */}
      {/* ================================================================ */}
      <section className="section-dark py-10 md:py-14 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
              {/* Stat */}
              <div className="flex-shrink-0 text-center md:text-left">
                <span className="text-5xl md:text-6xl font-heading font-bold gradient-text-light">
                  {c.bridge.stat}
                </span>
                <p className="text-sm text-neutral-400 mt-1">
                  {c.bridge.statLabel}
                </p>
                <p className="text-xs text-neutral-600 mt-1">
                  Source: {c.bridge.statSource}
                </p>
              </div>
              {/* Description + Question */}
              <div className="flex-1">
                <p className="text-base md:text-lg leading-relaxed text-neutral-300 mb-4">
                  {c.bridge.description}
                </p>
                <p className="text-base md:text-lg leading-relaxed text-accent-400 italic font-medium">
                  {c.bridge.pivotalQuestion}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Divider: Bridge (dark) \u2192 Features (light) */}
      <SectionDivider variant="gradient" color="rgba(79, 70, 229, 0.3)" />

      {/* ================================================================ */}
      {/* FEATURES SECTION \u2014 Light                                         */}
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
                <div className="card-premium bg-white h-full hover-lift">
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

      {/* Divider: Features (light) \u2192 Conversation Intelligence (dark) */}
      <SectionDivider variant="gradient" color="rgba(79, 70, 229, 0.3)" />

      {/* ================================================================ */}
      {/* CONVERSATION INTELLIGENCE \u2014 Dark                                  */}
      {/* ================================================================ */}
      <GridBackground variant="dots" fade="radial" opacity={0.08}>
        <section className="section-dark py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <ScrollReveal>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                  {c.conversationIntelligence.sectionLabel}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                  {c.conversationIntelligence.headline}{' '}
                  <span className="gradient-text-light">{c.conversationIntelligence.headlineHighlight}</span>
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-neutral-400">
                  {c.conversationIntelligence.description}
                </p>
              </div>
            </ScrollReveal>

            {/* Intelligence Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
              {c.conversationIntelligence.features.map((feature, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="card-dark h-full hover-glow">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl font-heading font-bold gradient-text-light">
                        {feature.stat}
                      </span>
                      <span className="text-sm text-neutral-500">{feature.statLabel}</span>
                    </div>
                    <h3 className="text-xl font-semibold font-heading text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-400">
                      {feature.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Pidgin Showcase */}
            <ScrollReveal delay={300}>
              <div className="max-w-4xl mx-auto">
                <h3 className="text-xl md:text-2xl font-semibold font-heading text-white text-center mb-8">
                  {c.conversationIntelligence.pidginShowcase.title}
                </h3>
                <div className="space-y-4">
                  {c.conversationIntelligence.pidginShowcase.examples.map((example, i) => (
                    <div
                      key={i}
                      className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-colors"
                    >
                      {/* Message bubble */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-white/90 text-base italic leading-relaxed">
                            &ldquo;{example.message}&rdquo;
                          </p>
                        </div>
                      </div>
                      {/* AI Analysis */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pl-14">
                        <div>
                          <span className="text-xs text-neutral-500 block mb-1">Sentiment</span>
                          <span className={`text-sm font-medium ${
                            example.sentimentColor === 'red' ? 'text-red-400' :
                            example.sentimentColor === 'green' ? 'text-green-400' :
                            'text-amber-400'
                          }`}>
                            {example.sentiment}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-neutral-500 block mb-1">Detected</span>
                          <span className="text-sm text-white/80">{example.detected}</span>
                        </div>
                        <div>
                          <span className="text-xs text-neutral-500 block mb-1">Auto-Action</span>
                          <span className="text-sm text-white/80">{example.action}</span>
                        </div>
                        <div>
                          <span className="text-xs text-neutral-500 block mb-1">Urgency</span>
                          <span className={`text-sm font-medium ${
                            example.urgency === 'High' ? 'text-red-400' :
                            example.urgency === 'Medium' ? 'text-amber-400' :
                            'text-green-400'
                          }`}>
                            {example.urgency}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="text-center mt-12">
                <Link href={c.conversationIntelligence.ctaHref} className="btn-gold">
                  {c.conversationIntelligence.cta}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </GridBackground>

      {/* Divider: Conversation Intelligence (dark) \u2192 Escalation (light) */}
      <SectionDivider variant="gradient" color="rgba(79, 70, 229, 0.3)" />

      {/* ================================================================ */}
      {/* ESCALATION SECTION \u2014 Light                                       */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {c.escalation.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {c.escalation.headline}{' '}
                <span className="gradient-text">{c.escalation.headlineHighlight}</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                {c.escalation.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {c.escalation.capabilities.map((cap, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card-premium bg-white h-full hover-lift">
                  <h3 className="text-xl md:text-2xl font-semibold font-heading mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-600">
                    {cap.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Divider: Escalation (light) \u2192 Technology (dark) */}
      <SectionDivider variant="gradient" color="rgba(79, 70, 229, 0.3)" />

      {/* ================================================================ */}
      {/* TECHNOLOGY SECTION \u2014 Dark                                        */}
      {/* ================================================================ */}
      <GridBackground variant="dots" fade="radial" opacity={0.08}>
        <section className="section-dark py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <ScrollReveal>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                  {c.poweredBy.sectionLabel}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                  {c.poweredBy.headline}{' '}
                  <span className="gradient-text-light">{c.poweredBy.headlineHighlight}</span>
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-neutral-400">
                  {c.poweredBy.description}
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {c.poweredBy.cards.map((card, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <Link href={card.href} className="block">
                    <div className="card-dark h-full hover:bg-white/[0.07] transition-colors hover-glow">
                      <h3 className="text-xl md:text-2xl font-semibold font-heading text-white mb-3">
                        {card.title}
                      </h3>
                      <p className="text-base leading-relaxed text-neutral-400">
                        {card.description}
                      </p>
                      <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-accent-400">
                        Learn more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>

            {/* Competitive Differentiators */}
            {c.poweredBy.differentiators && (
              <ScrollReveal delay={400}>
                <div className="flex flex-wrap justify-center gap-3 mt-12">
                  {c.poweredBy.differentiators.map((d: string, i: number) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-300"
                    >
                      <svg className="w-4 h-4 flex-shrink-0 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {d}
                    </span>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {/* Badges */}
            {c.poweredBy.badges && (
              <ScrollReveal delay={450}>
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  {c.poweredBy.badges.map((badge: string, i: number) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-accent-500/30 bg-accent-500/10 text-sm font-medium text-accent-400"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                      {badge}
                    </span>
                  ))}
                </div>
              </ScrollReveal>
            )}

            <ScrollReveal delay={500}>
              <div className="text-center mt-10">
                <Link href={c.poweredBy.ctaHref} className="btn-gold">
                  {c.poweredBy.cta}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </GridBackground>

      {/* Divider: Technology (dark) \u2192 How It Works (light) */}
      <SectionDivider variant="gradient" color="rgba(79, 70, 229, 0.3)" />

      {/* ================================================================ */}
      {/* HOW IT WORKS \u2014 Light                                             */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {c.howItWorks.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {c.howItWorks.headline}{' '}
                <span className="gradient-text">{c.howItWorks.headlineHighlight}</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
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
                    <span className="text-6xl md:text-7xl font-heading font-bold text-neutral-200">
                      {phase.number}
                    </span>
                  </div>
                  {/* Content */}
                  <div className="card-premium bg-white flex-1 hover-lift">
                    <h3 className="text-xl md:text-2xl font-semibold font-heading text-neutral-800 mb-3">
                      {phase.title}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-600 mb-4">
                      {phase.description}
                    </p>
                    {/* Package badge */}
                    {'package' in phase && (
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-xs font-medium text-primary-700">
                          {(phase as typeof phase & { package: string }).package}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-50 border border-accent-200 text-xs font-medium text-accent-700">
                          {(phase as typeof phase & { price: string }).price}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Pricing Note */}
          {'pricingNote' in c.howItWorks && (
            <ScrollReveal delay={350}>
              <p className="text-center text-sm md:text-base text-neutral-500 mt-10 max-w-2xl mx-auto">
                {(c.howItWorks as typeof c.howItWorks & { pricingNote: string }).pricingNote}
              </p>
            </ScrollReveal>
          )}

          <ScrollReveal delay={400}>
            <div className="text-center mt-12">
              <Link href="/packages" className="btn-gold">
                {c.howItWorks.cta}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Divider: How It Works (light) \u2192 Belief (dark) \u2014 Gold */}
      <SectionDivider variant="gradient" color="rgba(212, 148, 10, 0.3)" />

      {/* ================================================================ */}
      {/* BELIEF SECTION \u2014 Dark                                            */}
      {/* ================================================================ */}
      <GridBackground variant="dots" fade="radial" opacity={0.06}>
        <section className="section-dark py-20 md:py-28">
          <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
            <ScrollReveal>
              {/* Decorative quotation mark */}
              <svg className="w-16 h-16 mx-auto mb-6 text-accent-500/30" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold italic leading-tight gradient-text-light mb-8">
                {c.belief.statement}
              </blockquote>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">
                {c.belief.elaboration}
              </p>
            </ScrollReveal>
          </div>
        </section>
      </GridBackground>

      {/* Divider: Belief (dark) \u2192 Testimonials (light) \u2014 Gold */}
      <SectionDivider variant="gradient" color="rgba(212, 148, 10, 0.3)" />

      {/* ================================================================ */}
      {/* TESTIMONIALS \u2014 Light                                             */}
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
                <div className="card-premium bg-white h-full flex flex-col hover-lift">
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

      {/* Divider: Testimonials (light) \u2192 Objections (dark) */}
      <SectionDivider variant="gradient" color="rgba(79, 70, 229, 0.3)" />

      {/* ================================================================ */}
      {/* OBJECTIONS SECTION \u2014 Dark                                        */}
      {/* ================================================================ */}
      <GridBackground variant="dots" fade="radial" opacity={0.08}>
        <section className="section-dark py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <ScrollReveal>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                  {c.objections.sectionLabel}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                  {c.objections.headline}{' '}
                  <span className="gradient-text-light">{c.objections.headlineHighlight}</span>
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {c.objections.items.map((item, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="card-dark h-full hover-glow">
                    <h3 className="text-lg md:text-xl font-semibold font-heading text-white mb-3">
                      {item.question}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-400">
                      {item.answer}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </GridBackground>

      {/* Divider: Objections (dark) \u2192 Positioning (light) */}
      <SectionDivider variant="gradient" color="rgba(79, 70, 229, 0.3)" />

      {/* ================================================================ */}
      {/* POSITIONING SECTION \u2014 Light                                      */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                {c.positioning.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                {c.positioning.headline}{' '}
                <span className="gradient-text">{c.positioning.headlineHighlight}</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                {c.positioning.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {c.positioning.comparisons.map((comp, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card-premium bg-white h-full hover-lift">
                  <h3 className="text-lg font-semibold font-heading text-neutral-800 mb-4">
                    {comp.category}
                  </h3>
                  <div className="mb-4">
                    <span className="text-xs uppercase tracking-wider text-neutral-400 block mb-1">Their Limitation</span>
                    <p className="text-sm leading-relaxed text-neutral-500">
                      {comp.limitation}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-neutral-100">
                    <span className="text-xs uppercase tracking-wider text-accent-700 block mb-1">M4E Difference</span>
                    <p className="text-sm leading-relaxed text-neutral-700 font-medium">
                      {comp.mfeDifference}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Divider: Positioning (light) \u2192 Video (dark) */}
      <SectionDivider variant="gradient" color="rgba(79, 70, 229, 0.3)" />

      {/* ================================================================ */}
      {/* VIDEO SECTION \u2014 Dark (before CTA)                    */}
      {/* ================================================================ */}
      <GridBackground variant="dots" fade="radial" opacity={0.08}>
        <section className="section-dark py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <ScrollReveal>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                  {c.video.sectionLabel}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                  {c.video.headline}{' '}
                  <span className="gradient-text-light">{c.video.headlineHighlight}</span>
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-neutral-400">
                  {c.video.description}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="max-w-4xl mx-auto">
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10">
                  {/* Play button */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-accent-500/20 border-2 border-accent-500/40 flex items-center justify-center backdrop-blur-sm hover:bg-accent-500/30 transition-colors cursor-pointer">
                      <svg className="w-8 h-8 text-accent-500 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
                      Coming Soon
                    </span>
                  </div>
                  {/* Decorative gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121228]/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </GridBackground>

      {/* ================================================================ */}
      {/* CTA SECTION \u2014 Dark gradient                                      */}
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
            <Link href="/audit" className="btn-gold text-lg">
              {c.cta.ctaPrimary}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
