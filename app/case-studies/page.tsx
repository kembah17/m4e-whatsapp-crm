import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Our Process | Marketing4Effect',
  description: 'See how our 4-phase system works. Marketing4Effect is building its own case study in real time.',
}

const steps = [
  {
    number: '01',
    title: 'We Listen',
    description: 'Before we touch a single tool, we sit down and understand your business. Who are your best customers? What makes them choose you over competitors? Where are you losing deals? This is not a questionnaire. It is a conversation.',
  },
  {
    number: '02',
    title: 'We Research',
    description: 'We study your competitors. Not just their websites, but their entire online presence. Where they advertise, what they rank for, how they position themselves. We find the gaps they are leaving open for you.',
  },
  {
    number: '03',
    title: 'We Position',
    description: 'Based on what we learn, we craft your positioning. This is the foundation everything else builds on. Your ideal customer profile, what makes you different, your messaging. Written in plain English, not marketing speak.',
  },
  {
    number: '04',
    title: 'We Build',
    description: 'Your brand identity and website come to life. Every colour, every word, every page is designed to turn visitors into conversations. We use AI tools to move fast without cutting corners.',
  },
  {
    number: '05',
    title: 'We Bring Customers',
    description: 'Campaigns go live. LinkedIn outreach to decision-makers. Google ads targeting people actively searching for what you sell. Content that positions you as the go-to in your space.',
  },
  {
    number: '06',
    title: 'We Keep Improving',
    description: 'Every month, we look at what worked and what did not. We put more money behind the winners, cut the losers, and test new approaches. Your marketing gets stronger every single month.',
  },
]

const principles = [
  {
    title: 'Strategy Before Tactics',
    description: 'Most agencies start building before they understand your market. We spend the first 10 days making sure every dollar goes to the right place.',
  },
  {
    title: 'Each Phase Builds on the Last',
    description: 'Phase 1 informs Phase 2. Phase 2 powers Phase 3. Phase 3 feeds Phase 4. The system gets stronger over time, not weaker.',
  },
  {
    title: 'You Own Everything',
    description: 'Every document, every asset, every campaign. If you leave after any phase, you take it all with you. No hostage situations.',
  },
  {
    title: 'Built for Nigerian Business',
    description: 'WhatsApp follow-ups, trust-based selling, relationship-driven decisions. We build for how your customers actually buy.',
  },
]

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl">
                <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Our Process</span>
                <h1 className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-6">
                  How we turn businesses into{' '}
                  <span className="text-primary-400">market leaders</span>
                </h1>
                <p className="text-xl text-neutral-300 leading-relaxed">
                  We are building our own case study in real time. This page shows
                  exactly how our process works, step by step, with nothing hidden.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Steps */}
        <section className="py-20 bg-neutral-950">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              {steps.map((step, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="flex gap-6 mb-12 last:mb-0">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <span className="text-primary-400 font-heading font-bold text-sm">{step.number}</span>
                      </div>
                      {i < steps.length - 1 && (
                        <div className="w-px h-12 bg-neutral-800 mx-auto mt-4" />
                      )}
                    </div>
                    <div className="pb-8">
                      <h3 className="font-heading text-2xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-neutral-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Transparency */}
        <section className="py-20 bg-neutral-900/50">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto">
                <div className="bg-neutral-900 border border-primary/20 rounded-2xl p-10">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary-400 text-xs font-medium rounded-full mb-4">
                    Transparency
                  </span>
                  <h2 className="font-heading text-3xl font-bold text-white mb-6">We are our own first client</h2>
                  <div className="space-y-4 text-neutral-300 leading-relaxed">
                    <p>
                      Marketing4Effect is running the exact same 4-phase system on ourselves.
                      We built our positioning, created our brand identity, launched this website,
                      and are now bringing in our first customers. Every claim we make, we test on ourselves first.
                    </p>
                    <p>
                      As we sign clients and deliver results, their stories will appear here.
                      Real numbers, real outcomes, real businesses. No stock photos of
                      smiling people in suits.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Principles */}
        <section className="py-20 bg-neutral-950">
          <div className="container">
            <ScrollReveal>
              <h2 className="font-heading text-3xl font-bold text-center mb-12">Why this process works</h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {principles.map((p, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
                    <h3 className="font-heading text-lg font-semibold text-white mb-3">{p.title}</h3>
                    <p className="text-neutral-400 leading-relaxed">{p.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container text-center">
            <ScrollReveal>
              <h2 className="font-heading text-4xl font-bold mb-6">Be Our Next Success Story</h2>
              <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto">
                Book a 30-minute strategy call. We will look at your business, your competitors,
                and tell you honestly whether we can help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary text-lg px-8 py-4">
                  Book a Strategy Call
                </Link>
                <Link href="/pricing" className="btn-secondary text-lg px-8 py-4">
                  See Pricing
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
