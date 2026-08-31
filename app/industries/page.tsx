import { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Industries We Serve — Marketing for Nigerian Businesses',
  description:
    'Marketing4Effect serves Nigerian businesses in retail, FMCG, healthcare, real estate, B2B services, hospitality, agriculture, and manufacturing with technology-powered growth systems and the Business Growth Engine.',
}

/* ------------------------------------------------------------------ */
/* JSON-LD Schema Data                                                 */
/* ------------------------------------------------------------------ */

const industriesSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    provider: {
      '@type': 'ProfessionalService',
      name: 'Marketing4Effect',
      url: 'https://marketing4effect.com',
    },
    name: 'Digital Marketing Services for Nigerian Businesses',
    description:
      'AI-powered business growth systems for Nigerian mid-market businesses across retail, FMCG, healthcare, real estate, B2B services, hospitality, agriculture, and manufacturing.',
    areaServed: { '@type': 'Country', name: 'Nigeria' },
    serviceType: [
      'Customer Reactivation',
      'Brand Identity',
      'Digital Marketing',
      'Growth Campaigns',
      'Marketing Automation',
      'WhatsApp Business Marketing',
      'Business Growth Engine',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://marketing4effect.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Industries',
        item: 'https://marketing4effect.com/industries',
      },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const industries = [
  {
    icon: '\ud83d\udecd\ufe0f',
    title: 'Retail & E-Commerce',
    description:
      'From fashion boutiques to electronics stores, we help retailers reactivate past buyers, build online presence, and drive repeat purchases. Nigerian retail thrives on relationships — our system strengthens every one. Powered by the Business Growth Engine — our WhatsApp-first Business Growth Engine with a built-in debt book for credit customers, real-time inventory tracking, a loyalty programme that rewards repeat buyers, and ready-made campaign templates for product launches, seasonal promotions, and cart recovery.',
  },
  {
    icon: '\ud83d\udce6',
    title: 'FMCG & Consumer Goods',
    description:
      'Fast-moving consumer goods brands need consistent visibility and distribution partner engagement. We build systems that keep your brand top-of-mind with both consumers and channel partners. Powered by the Business Growth Engine — our Business Growth Engine with inventory alerts that prevent stockouts, installment plans for distributors, customer trust scores that identify your most reliable partners, and ready-made campaign templates for repeat purchase reminders, loyalty rewards, and distributor engagement.',
  },
  {
    icon: '\ud83c\udfe5',
    title: 'Healthcare & Wellness',
    description:
      'Clinics, pharmacies, and wellness brands benefit enormously from patient reactivation and review collection. Trust is everything in healthcare — our system builds it systematically. Powered by the Business Growth Engine — our Business Growth Engine with a professional invoice system for patient billing, installment plans for treatment payments, pharmacy inventory tracking with expiry alerts, and ready-made campaign templates for appointment reminders, health tips, and patient follow-up.',
  },
  {
    icon: '\ud83c\udfd7\ufe0f',
    title: 'Real Estate & Property',
    description:
      'Property developers and agents have high-value, long-cycle sales. Our approach nurtures leads over time, builds credibility through client testimonials, and generates referrals from satisfied buyers. Powered by the Business Growth Engine — our Business Growth Engine with installment plans for property payments, a debt book for tracking deposits and balances, customer trust scores that identify serious buyers, and ready-made campaign templates for property alerts, viewing scheduling, and long-cycle nurturing.',
  },
  {
    icon: '\ud83d\udcbc',
    title: 'B2B Services',
    description:
      'Professional services firms, consultancies, and B2B providers need thought leadership and relationship nurturing. We build systems that position you as the obvious choice when prospects are ready to buy. Powered by the Business Growth Engine — our Business Growth Engine with a professional invoice and quotation system, a debt book for tracking retainers and outstanding payments, a referral programme that rewards client introductions, and ready-made campaign templates for consultation booking, proposal follow-up, and relationship building.',
  },
  {
    icon: '\ud83c\udfe8',
    title: 'Hospitality & Events',
    description:
      'Hotels, restaurants, and event venues thrive on repeat visits and word-of-mouth. Our reactivation and referral systems turn one-time guests into loyal advocates who bring their networks. Powered by the Business Growth Engine — with a loyalty programme that rewards repeat visits, operational pipelines for reservations and event management, inventory tracking for supplies and consumables, and ready-made campaign templates for booking confirmations, guest experience, and loyalty rewards.',
  },
  {
    icon: '🌾',
    title: 'Agriculture & Agro-Allied',
    description:
      'From agro-input dealers to processors and farm equipment suppliers, Nigerian agriculture runs on relationships and trust. Our system helps agribusinesses reactivate seasonal buyers, manage distributor networks, and build loyalty across planting cycles. Powered by the Business Growth Engine — with operational pipelines for order fulfilment and supply chain tracking, a debt book for credit sales common in agriculture, seasonal campaign templates for planting and harvest periods, and WhatsApp-first communication that reaches farmers where they already are.',
  },
  {
    icon: '🏭',
    title: 'Manufacturing',
    description:
      'Nigerian manufacturers selling to distributors, retailers, or directly to businesses benefit from systematic relationship management and reactivation. We help manufacturers build repeat order systems and strengthen distributor loyalty. Powered by the Business Growth Engine — with operational pipelines for production orders and quality control, a debt book for managing distributor credit, inventory tracking for raw materials and finished goods, and ready-made campaign templates for new product announcements, reorder reminders, and distributor engagement.',
  },
]

const criteria = [
  '₦50M+ annual revenue — established businesses ready to scale',
  'Existing customer database — even a basic contact list is a starting point',
  'Commitment to quality — businesses that genuinely serve their customers well',
  'Growth mindset — ready to invest in systems, not just campaigns',
]

const stats = [
  { value: '60-90 Days', label: 'Average time to ROI on Package 1' },
  { value: 'Zero', label: 'Ad spend required for customer reactivation' },
  { value: '3-5x', label: 'Typical return on Complete Programme investment' },
  { value: '100%', label: 'Transparent reporting on every naira spent' },
]

/* ------------------------------------------------------------------ */
/* Page Component                                                      */
/* ------------------------------------------------------------------ */

export default function IndustriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(industriesSchema) }}
      />

      {/* ============================================================ */}
      {/* HERO                                                         */}
      {/* ============================================================ */}
      <section className="section-dark pt-40 pb-20 md:pb-28 md:pt-32">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              Industries We Serve
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              Marketing Systems for{' '}
              <span className="gradient-text-light">Nigerian Businesses</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mx-auto">
              Our technology-powered methodology works across industries. What
              matters is that you have existing customers and are ready to grow
              systematically.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* INDUSTRIES GRID                                              */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Our Expertise
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Industries Where We{' '}
                <span className="gradient-text">Deliver Results</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-2 transition-all duration-300">
                  <div className="text-4xl mb-6">{industry.icon}</div>
                  <h3 className="text-xl font-semibold font-heading mb-4 text-neutral-900">
                    {industry.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-600">
                    {industry.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* INDUSTRY NOTE                                                */}
      {/* ============================================================ */}
      <section className="section-light py-12 border-t border-neutral-100">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-2xl p-8 bg-primary-50 border border-primary-200/60">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 text-2xl">💡</div>
                <div>
                  <h3 className="text-lg font-semibold font-heading text-neutral-900 mb-3">
                    Don&apos;t See Your Industry?
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-700 mb-3">
                    Our business growth systems and the Business Growth Engine adapt to any
                    business that sells to customers or other businesses through
                    relationship-driven channels. If you have customers and want to
                    grow systematically, we can help.
                  </p>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    <Link href="/book" className="text-accent-600 font-medium hover:underline">
                      Book a free business technology review
                    </Link>{' '}
                    and we&apos;ll assess how our methodology fits your specific business.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* POWERED BY OUR TECHNOLOGY                                    */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28 border-t border-neutral-100">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Our Technology
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                Every Industry Powered by the{' '}
                <span className="gradient-text">Business Growth Engine</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600 max-w-2xl mx-auto mt-6">
                We did not rent a CRM — we built one. The Business Growth Engine is the
                engine behind every M4E campaign, with features designed specifically for Nigerian
                businesses across all industries.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
            {[
              { icon: '📱', label: 'WhatsApp-First Inbox' },
              { icon: '🤖', label: 'Pidgin-Aware AI Chatbot' },
              { icon: '📊', label: 'Real-Time Analytics' },
              { icon: '📨', label: '14 Campaign Templates' },
              { icon: '🛡️', label: 'Ban Protection Engine' },
              { icon: '📷', label: 'Photo Contact Import' },
            ].map((feature, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="rounded-xl p-4 md:p-6 text-center bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-1 transition-all duration-300">
                  <div className="text-2xl md:text-3xl mb-3">{feature.icon}</div>
                  <p className="text-sm font-medium text-neutral-700">{feature.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-10">
              <Link href="/platform" className="btn-gold">
                Explore the Platform
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>


      {/* ============================================================ */}
      {/* WHAT WE LOOK FOR                                             */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Ideal Clients
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white">
                Businesses That{' '}
                <span className="gradient-text-light">Thrive With Us</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {criteria.map((criterion, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-500/20 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-5 h-5 text-accent-700"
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
                  </div>
                  <p className="text-lg leading-relaxed text-neutral-300">
                    {criterion}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="text-base text-neutral-400 mt-10 text-center">
              Don’t meet all criteria? Let’s talk anyway. We evaluate every
              business individually.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CROSS-INDUSTRY RESULTS                                       */}
      {/* ============================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-4 block">
                Universal Results
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-neutral-900">
                What Every Industry{' '}
                <span className="gradient-text">Has in Common</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-2xl p-6 md:p-8 text-center bg-white border border-neutral-200/60 shadow-premium">
                  <div className="text-3xl md:text-4xl font-bold font-heading text-primary-500 mb-3">
                    {stat.value}
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CTA                                                          */}
      {/* ============================================================ */}
      <section className="section-dark py-20 md:py-28 bg-gradient-to-b from-indigo-950 to-neutral-950">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              Ready to Grow Your{' '}
              <span className="gradient-text-light">Business?</span>
            </h2>
            <p className="text-lg leading-relaxed text-neutral-300 mb-10 max-w-xl mx-auto">
              Book a free business technology review. We’ll assess whether our methodology is
              right for your industry and business stage.
            </p>
            <Link href="/book" className="btn-gold">
              Get Your Free Business Technology Review
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
