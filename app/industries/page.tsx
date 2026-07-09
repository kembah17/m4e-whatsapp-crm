import { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Industries We Serve — Marketing for Nigerian Businesses',
  description:
    'Marketing4Effect serves Nigerian businesses in retail, FMCG, healthcare, real estate, B2B services, and hospitality with self-reinforcing marketing systems.',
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
      url: 'https://marketing4effect.vercel.app',
    },
    name: 'Digital Marketing Services for Nigerian Businesses',
    description:
      'Self-reinforcing marketing systems for Nigerian mid-market businesses across retail, FMCG, healthcare, real estate, B2B services, and hospitality.',
    areaServed: { '@type': 'Country', name: 'Nigeria' },
    serviceType: [
      'Customer Reactivation',
      'Brand Identity',
      'Digital Marketing',
      'Growth Campaigns',
      'Marketing Automation',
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
        item: 'https://marketing4effect.vercel.app',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Industries',
        item: 'https://marketing4effect.vercel.app/industries',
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
      'From fashion boutiques to electronics stores, we help retailers reactivate past buyers, build online presence, and drive repeat purchases. Nigerian retail thrives on relationships — our system strengthens every one. Includes a ready-made funnel setup optimised for product launches, seasonal promotions, and cart recovery.',
  },
  {
    icon: '\ud83d\udce6',
    title: 'FMCG & Consumer Goods',
    description:
      'Fast-moving consumer goods brands need consistent visibility and distribution partner engagement. We build systems that keep your brand top-of-mind with both consumers and channel partners. Includes a ready-made funnel setup optimised for repeat purchase reminders, loyalty rewards, and distributor engagement.',
  },
  {
    icon: '\ud83c\udfe5',
    title: 'Healthcare & Wellness',
    description:
      'Clinics, pharmacies, and wellness brands benefit enormously from patient reactivation and review collection. Trust is everything in healthcare — our system builds it systematically. Includes a ready-made funnel setup optimised for appointment reminders, health tips, and patient follow-up.',
  },
  {
    icon: '\ud83c\udfd7\ufe0f',
    title: 'Real Estate & Property',
    description:
      'Property developers and agents have high-value, long-cycle sales. Our approach nurtures leads over time, builds credibility through client testimonials, and generates referrals from satisfied buyers. Includes a ready-made funnel setup optimised for property alerts, viewing scheduling, and long-cycle nurturing.',
  },
  {
    icon: '\ud83d\udcbc',
    title: 'B2B Services',
    description:
      'Professional services firms, consultancies, and B2B providers need thought leadership and relationship nurturing. We build systems that position you as the obvious choice when prospects are ready to buy. Includes a ready-made funnel setup optimised for consultation booking, proposal follow-up, and relationship building.',
  },
  {
    icon: '\ud83c\udfe8',
    title: 'Hospitality & Events',
    description:
      'Hotels, restaurants, and event venues thrive on repeat visits and word-of-mouth. Our reactivation and referral systems turn one-time guests into loyal advocates who bring their networks. Includes a ready-made funnel setup optimised for booking confirmations, guest experience, and loyalty rewards.',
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
      <section className="section-dark pt-32 pb-20 md:pb-28">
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
              Our self-reinforcing methodology works across industries. What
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
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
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
                      className="w-5 h-5 text-accent-500"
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
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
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
              Book a free strategy call. We’ll assess whether our methodology is
              right for your industry and business stage.
            </p>
            <Link href="/book" className="btn-gold">
              Book a Free Strategy Call
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
