import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'About Us | Marketing4Effect',
  description: 'Marketing4Effect is an online marketing agency built for Nigerian businesses. We make businesses that need you, know you.',
}

const values = [
  {
    title: 'Radical Transparency',
    description: 'You see exactly what we spend, what it brings in, and what we recommend next. No vanity metrics. No hiding behind jargon.',
  },
  {
    title: 'Skin in the Game',
    description: 'Our Unicorn Programme means we take a share of the revenue we bring in. If we do not deliver, we do not get paid. That is how confident we are.',
  },
  {
    title: 'Simplicity Over Complexity',
    description: 'Marketing does not need to be complicated. We focus on what works, explain it in plain English, and cut everything that does not bring results.',
  },
  {
    title: 'Built for Africa',
    description: 'We understand how business works in Nigeria. WhatsApp conversations, trust-based relationships, and decisions made over lunch. We build for that reality.',
  },
]

const comparison = [
  { feature: 'Reports you understand', us: true, them: false },
  { feature: 'You own everything we build', us: true, them: false },
  { feature: 'No lock-in contracts', us: true, them: false },
  { feature: 'Revenue-share pricing option', us: true, them: false },
  { feature: 'AI-powered speed', us: true, them: false },
  { feature: 'Nigerian market expertise', us: true, them: 'partial' },
  { feature: 'Transparent spending', us: true, them: false },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl">
                <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">About Us</span>
                <h1 className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-6">
                  We make businesses that need you,{' '}
                  <span className="text-accent-400">know you.</span>
                </h1>
                <p className="text-xl text-neutral-300 leading-relaxed">
                  Marketing4Effect exists because Nigerian businesses deserve marketing
                  that actually works. Not vanity metrics. Not jargon-filled reports.
                  Real customers walking through your door.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 bg-neutral-950">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto">
                <h2 className="font-heading text-3xl font-bold mb-8">Why we started this</h2>
                <div className="space-y-6 text-neutral-300 text-lg leading-relaxed">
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
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-neutral-900/50">
          <div className="container">
            <ScrollReveal>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="text-accent-400 font-heading text-4xl font-bold">60</div>
                  <div className="text-neutral-400 mt-2">Days from start to first customers</div>
                </div>
                <div className="text-center">
                  <div className="text-accent-400 font-heading text-4xl font-bold">$1,700</div>
                  <div className="text-neutral-400 mt-2">Starting price for Phase 1 — no lock-in</div>
                </div>
                <div className="text-center">
                  <div className="text-accent-400 font-heading text-4xl font-bold">0</div>
                  <div className="text-neutral-400 mt-2">Jargon in our reports. We checked.</div>
                </div>
                <div className="text-center">
                  <div className="text-accent-400 font-heading text-4xl font-bold">100%</div>
                  <div className="text-neutral-400 mt-2">Of assets we build belong to you</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-neutral-950">
          <div className="container">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Our Values</span>
                <h2 className="font-heading text-4xl font-bold mt-3">What we believe</h2>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {values.map((value, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
                    <h3 className="font-heading text-xl font-semibold text-white mb-3">{value.title}</h3>
                    <p className="text-neutral-400 leading-relaxed">{value.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="py-20 bg-neutral-900/50">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto">
                <h2 className="font-heading text-3xl font-bold text-center mb-4">How we are different</h2>
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden mt-8">
                  <div className="grid grid-cols-3 gap-0 border-b border-neutral-800 p-4 bg-neutral-800/50">
                    <div className="font-semibold text-white">What You Get</div>
                    <div className="font-semibold text-neutral-400 text-center">Typical Agency</div>
                    <div className="font-semibold text-primary-400 text-center">Marketing4Effect</div>
                  </div>
                  {comparison.map((row, i) => (
                    <div key={i} className="grid grid-cols-3 gap-0 border-b border-neutral-800/50 p-4">
                      <div className="text-neutral-300 text-sm">{row.feature}</div>
                      <div className="text-center">
                        {row.them === true ? (
                          <span className="text-green-400">✓</span>
                        ) : row.them === 'partial' ? (
                          <span className="text-yellow-400">~</span>
                        ) : (
                          <span className="text-red-400">✗</span>
                        )}
                      </div>
                      <div className="text-center">
                        <span className="text-green-400">✓</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container text-center">
            <ScrollReveal>
              <h2 className="font-heading text-4xl font-bold mb-6">Ready to talk?</h2>
              <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto">
                Book a 30-minute strategy call. We will look at your business, your competitors,
                and tell you honestly whether we can help.
              </p>
              <Link href="/contact" className="btn-primary text-lg px-8 py-4">
                Book a Strategy Call
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
