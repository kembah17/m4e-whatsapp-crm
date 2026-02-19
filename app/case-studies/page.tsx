import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Our Process',
  description: 'See how our 4-Phase Revenue System works. Marketing4Effect is building its own case study in real time.',
}

const processSteps = [
  {
    step: '01',
    title: 'We Listen',
    description: 'Before we touch a single tool, we sit down and understand your business. Who are your best customers? What makes them choose you over competitors? Where are you losing deals? This is not a questionnaire. It is a conversation.',
    duration: 'Day 1-3',
  },
  {
    step: '02',
    title: 'We Research',
    description: 'We study your competitors. Not just their websites, but their entire digital presence. Where they advertise, what they rank for, how they position themselves. We find the gaps they are leaving open for you.',
    duration: 'Day 3-7',
  },
  {
    step: '03',
    title: 'We Position',
    description: 'Based on what we learn, we craft your positioning. This is the foundation everything else builds on. Your ideal customer profile, your unique value, your messaging. Written in plain English, not marketing speak.',
    duration: 'Day 7-10',
  },
  {
    step: '04',
    title: 'We Build',
    description: 'Your brand identity and website come to life. Every color, every word, every page is designed to turn visitors into conversations. We use AI tools to move fast without cutting corners.',
    duration: 'Day 10-24',
  },
  {
    step: '05',
    title: 'We Activate',
    description: 'Campaigns go live. LinkedIn outreach to decision-makers. Google ads targeting people actively searching for what you sell. Content that positions you as the authority in your space.',
    duration: 'Day 24-45',
  },
  {
    step: '06',
    title: 'We Compound',
    description: 'Every month, we look at what worked and what did not. We move budget to winners, cut losers, and test new approaches. Your marketing gets stronger every single month.',
    duration: 'Ongoing',
  },
]

export default function CaseStudiesPage() {
  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-neutral-50 via-primary-50/20 to-accent-50/10">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Process</span>
              <h1 className="mt-4 text-neutral-950">
                How we turn invisible businesses into{' '}
                <span className="gradient-text">market leaders</span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                We are building our own case study in real time. This page shows
                exactly how our process works, step by step, with nothing hidden.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {processSteps.map((item, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <div className="flex gap-8 mb-12 last:mb-0">
                  {/* Timeline */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-white font-heading font-bold text-lg">{item.step}</span>
                    </div>
                    {i < processSteps.length - 1 && (
                      <div className="w-0.5 h-full bg-gradient-to-b from-primary/30 to-transparent mt-4" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-12">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-heading font-bold text-neutral-950">{item.title}</h3>
                      <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-neutral-600 leading-relaxed text-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Own Case Study */}
      <section className="section-gradient">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-sm font-semibold text-primary-300 uppercase tracking-wider">Transparency</span>
              <h2 className="mt-4 text-white">
                We are our own first client
              </h2>
              <p className="mt-6 text-lg text-neutral-300 leading-relaxed">
                Marketing4Effect is running the exact same 4-Phase system on ourselves.
                We built our positioning, created our brand identity, launched this website,
                and are now activating our pipeline. Every claim we make, we test on ourselves first.
              </p>
              <p className="mt-4 text-lg text-neutral-300 leading-relaxed">
                As we sign clients and deliver results, their stories will appear here.
                Real numbers, real outcomes, real businesses. No stock photos of
                smiling people in suits.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-heading font-bold rounded-xl hover:bg-neutral-100 transition-all text-lg">
                  Be Our Next Success Story
                </Link>
                <Link href="/pricing" className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-heading font-semibold rounded-xl hover:bg-white/10 transition-all text-lg">
                  See Pricing
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="section bg-white">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-heading font-bold text-neutral-950 text-center mb-12">
                Why this process works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Strategy Before Tactics',
                    desc: 'Most agencies start building before they understand your market. We spend the first 10 days making sure every dollar goes to the right place.',
                  },
                  {
                    title: 'Each Phase Compounds',
                    desc: 'Phase 1 informs Phase 2. Phase 2 powers Phase 3. Phase 3 feeds Phase 4. The system gets stronger over time, not weaker.',
                  },
                  {
                    title: 'You Own Everything',
                    desc: 'Every document, every asset, every campaign. If you leave after any phase, you take it all with you. No hostage situations.',
                  },
                  {
                    title: 'Built for Nigerian Business',
                    desc: 'WhatsApp follow-ups, trust-based selling, relationship-driven decisions. We build for how your customers actually buy.',
                  },
                ].map((item, i) => (
                  <div key={i} className="card">
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">{item.title}</h3>
                    <p className="text-neutral-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  )
}
