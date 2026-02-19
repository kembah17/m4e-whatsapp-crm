import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Marketing4Effect is an AI-powered digital marketing agency built for Nigerian businesses. We make the businesses that need you, know you.',
}

const values = [
  {
    title: 'Radical Transparency',
    description: 'You see exactly what we spend, what it brings in, and what we recommend next. No vanity metrics. No hiding behind jargon.',
  },
  {
    title: 'Skin in the Game',
    description: 'Our Unicorn Programme means we take a percentage of the revenue we generate. If we do not deliver, we do not get paid. That is how confident we are.',
  },
  {
    title: 'Simplicity Over Complexity',
    description: 'Marketing does not need to be complicated. We focus on what works, explain it in plain English, and cut everything that does not move the needle.',
  },
  {
    title: 'Built for Africa',
    description: 'We understand how business works in Nigeria. WhatsApp conversations, trust-based relationships, and decisions made over lunch. We build for that reality.',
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
                We make the businesses that need you,{' '}
                <span className="gradient-text">know you.</span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Marketing4Effect exists because Nigerian businesses deserve marketing
                that actually works. Not vanity metrics. Not jargon-filled reports.
                Real customers walking through your door.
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
                <h2 className="text-3xl font-heading font-bold text-neutral-950 mb-6">
                  Why we started this
                </h2>
                <div className="space-y-4 text-neutral-600 leading-relaxed">
                  <p>
                    We watched too many Nigerian businesses get burned by marketing agencies.
                    Agencies that charged premium fees, delivered reports full of numbers
                    that meant nothing, and disappeared when asked about actual results.
                  </p>
                  <p>
                    The pattern was always the same: big promises, confusing jargon,
                    months of waiting, and nothing to show for it. Business owners felt
                    stupid for not understanding their own marketing reports. They were
                    not stupid. The reports were designed to confuse.
                  </p>
                  <p>
                    We built Marketing4Effect to be the opposite. Every report is written
                    so a business owner can understand it. Every phase delivers something
                    you keep. And with our Unicorn Programme, we literally share the risk
                    with you.
                  </p>
                  <p>
                    We use AI tools to work faster and smarter, but the thinking behind
                    every strategy is deeply human. We understand Nigerian business culture,
                    Nigerian buyers, and what it takes to build trust in this market.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="bg-gradient-to-br from-primary-950 via-primary-900 to-accent-950 rounded-3xl p-10">
                <div className="space-y-8">
                  <div>
                    <div className="text-4xl font-heading font-bold text-white">60</div>
                    <div className="text-sm text-neutral-300 mt-1">Days from start to first qualified leads</div>
                  </div>
                  <div>
                    <div className="text-4xl font-heading font-bold text-white">$1,700</div>
                    <div className="text-sm text-neutral-300 mt-1">Starting price for Phase 1 &mdash; no lock-in</div>
                  </div>
                  <div>
                    <div className="text-4xl font-heading font-bold text-white">0</div>
                    <div className="text-sm text-neutral-300 mt-1">Jargon in our reports. We checked.</div>
                  </div>
                  <div>
                    <div className="text-4xl font-heading font-bold text-accent-400">100%</div>
                    <div className="text-sm text-neutral-300 mt-1">Of assets we build belong to you</div>
                  </div>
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
              <h2 className="mt-4 text-neutral-950">
                What we believe
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card h-full">
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiator */}
      <section className="section bg-white">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-heading font-bold text-neutral-950 mb-8 text-center">
                How we are different
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-neutral-200">
                      <th className="text-left py-4 pr-4 font-heading font-semibold text-neutral-500 text-sm uppercase tracking-wider">What You Get</th>
                      <th className="text-center py-4 px-4 font-heading font-semibold text-neutral-500 text-sm uppercase tracking-wider">Typical Agency</th>
                      <th className="text-center py-4 pl-4 font-heading font-semibold text-primary text-sm uppercase tracking-wider">Marketing4Effect</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      ['Reports you understand', false, true],
                      ['Own everything we build', false, true],
                      ['No lock-in contracts', false, true],
                      ['Revenue-share pricing option', false, true],
                      ['60-day results timeline', false, true],
                      ['AI-powered speed', false, true],
                      ['Nigerian market expertise', 'partial', true],
                      ['Transparent spending', false, true],
                    ].map(([feature, typical, m4e], i) => (
                      <tr key={i} className="border-b border-neutral-100">
                        <td className="py-3 pr-4 text-neutral-700">{feature as string}</td>
                        <td className="py-3 px-4 text-center">
                          {typical === true ? (
                            <span className="text-green-500">&#10003;</span>
                          ) : typical === 'partial' ? (
                            <span className="text-amber-500">~</span>
                          ) : (
                            <span className="text-neutral-300">&#10005;</span>
                          )}
                        </td>
                        <td className="py-3 pl-4 text-center">
                          <span className="text-primary font-bold">&#10003;</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
