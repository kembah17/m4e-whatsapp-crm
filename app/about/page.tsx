import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'We are an AI-powered digital marketing agency building revenue systems for Nigerian businesses. Built for this market, not imported from abroad.',
}

const values = [
  {
    title: 'Systems Over Tactics',
    description: 'We build marketing infrastructure that compounds. Every piece connects to the next, creating a machine that generates leads predictably.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h8m-8 6h16" />
      </svg>
    ),
  },
  {
    title: 'Transparency First',
    description: 'No vanity metrics. No hidden fees. Every naira is tracked, every result is measured, and every report tells the truth.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: 'De-Risked Partnership',
    description: 'Each phase delivers standalone value. You see results before committing further. Our Unicorn Model means we only win when you win.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Built for Nigeria',
    description: 'We understand the Nigerian market. WhatsApp-first communication, trust-based selling, and strategies that work in this economy.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function AboutPage() {
  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-neutral-50 via-primary-50/20 to-accent-50/10">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">About Us</span>
              <h1 className="mt-4 text-neutral-950">
                We make the people who need you,{' '}
                <span className="gradient-text">know you.</span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Marketing4Effect is an AI-powered digital marketing agency that builds
                revenue systems for established Nigerian businesses. We combine strategic
                thinking with AI-powered execution to deliver results in weeks, not months.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Story</span>
                <h2 className="mt-4 text-neutral-950 mb-6">Born from frustration with the status quo</h2>
                <div className="space-y-4 text-neutral-600 leading-relaxed">
                  <p>
                    We saw too many Nigerian businesses with excellent products and services
                    struggling to find customers. Not because they were not good enough, but
                    because nobody knew they existed.
                  </p>
                  <p>
                    Meanwhile, traditional agencies were charging premium fees for random acts
                    of marketing &mdash; a social media post here, a Google ad there &mdash; with no
                    coherent system connecting it all.
                  </p>
                  <p>
                    We built Marketing4Effect to solve this. A systematic, phased approach that
                    builds real marketing infrastructure. Not campaigns that disappear when the
                    budget runs out, but systems that compound over time.
                  </p>
                  <p>
                    By leveraging AI, we deliver in weeks what traditional agencies take months
                    to produce &mdash; at a fraction of the cost. And our phased model means you
                    see results before committing further.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="grid grid-cols-2 gap-6">
                <div className="card text-center">
                  <div className="text-4xl font-heading font-bold gradient-text mb-2">4</div>
                  <div className="text-sm text-neutral-500">Phase System</div>
                </div>
                <div className="card text-center">
                  <div className="text-4xl font-heading font-bold gradient-text mb-2">60</div>
                  <div className="text-sm text-neutral-500">Days to Pipeline</div>
                </div>
                <div className="card text-center">
                  <div className="text-4xl font-heading font-bold gradient-text mb-2">AI</div>
                  <div className="text-sm text-neutral-500">Powered Research</div>
                </div>
                <div className="card text-center">
                  <div className="text-4xl font-heading font-bold gradient-text mb-2">0</div>
                  <div className="text-sm text-neutral-500">Lock-in Contracts</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-neutral-50">
        <div className="container">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Values</span>
              <h2 className="mt-4 text-neutral-950">What we believe</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center text-primary mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-3">{value.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section-gradient">
        <div className="container">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm font-semibold text-primary-300 uppercase tracking-wider">Our Approach</span>
              <h2 className="mt-4 text-white">How we are different</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Traditional Agency',
                items: ['Random campaigns', 'Monthly retainer from day one', 'Vanity metrics', 'Generic strategies', '3-6 month timelines'],
                highlight: false,
              },
              {
                title: 'Marketing4Effect',
                items: ['Systematic 4-phase approach', 'Pay per phase, see results first', 'Pipeline metrics tied to revenue', 'Built for Nigerian market', '60 days to qualified leads'],
                highlight: true,
              },
              {
                title: 'DIY / Freelancers',
                items: ['Disconnected tactics', 'No strategic foundation', 'Inconsistent quality', 'No accountability', 'Slow trial and error'],
                highlight: false,
              },
            ].map((col, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className={`rounded-2xl p-8 h-full ${
                  col.highlight
                    ? 'bg-white text-neutral-900 shadow-2xl ring-2 ring-primary'
                    : 'glass'
                }`}>
                  <h3 className={`text-xl font-heading font-bold mb-6 ${
                    col.highlight ? 'gradient-text' : 'text-white'
                  }`}>{col.title}</h3>
                  <ul className="space-y-3">
                    {col.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        {col.highlight ? (
                          <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                        <span className={col.highlight ? 'text-neutral-700' : 'text-neutral-300'}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  )
}
