"use client"
import ScrollReveal from './ScrollReveal'

const phases = [
  {
    number: '01',
    title: 'Know Your Market',
    description: 'We study your competitors, define your ideal customer, and build your brand identity. You walk away with a clear strategy any team can follow.',
  },
  {
    number: '02',
    title: 'Build Your Presence',
    description: 'We create your website and write the words that turn visitors into enquiries. Every page is designed to start conversations with the right people.',
  },
  {
    number: '03',
    title: 'Get Customers',
    description: 'We run targeted campaigns on LinkedIn and Google to bring qualified buyers to your website. First conversations within 14 days.',
  },
  {
    number: '04',
    title: 'Grow Every Month',
    description: 'We test what works, cut what does not, and put more money behind the winners. Each month builds on the last.',
  },
]

export default function Services() {
  return (
    <section className="py-24">
      <div className="container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 mb-6">
              Four phases. Each one pays for itself.
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Start with Phase 1 and see results before going further.
              No lock-in. No wasted spend. Each phase gives you something your business keeps.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {phases.map((phase, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 h-full">
                <span className="text-primary-400 font-heading text-sm font-bold">
                  Phase {phase.number}
                </span>
                <h3 className="font-heading text-2xl font-bold text-white mt-2 mb-4">
                  {phase.title}
                </h3>
                <p className="text-neutral-400 leading-relaxed">{phase.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="text-center">
            <a href="/services" className="btn-secondary">
              See Full Details
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
