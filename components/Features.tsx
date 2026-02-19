"use client"
import ScrollReveal from './ScrollReveal'

const features = [
  {
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    title: 'You Keep Everything We Build',
    description: 'Every document, website, and campaign we create belongs to you. Stop after any phase and walk away with everything. No hostage situations.',
  },
  {
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'We Only Win When You Win',
    description: 'Our Unicorn Programme means we take a share of the revenue our work brings in. If we do not bring you customers, we do not get paid.',
  },
  {
    icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
    title: 'No Jargon. Ever.',
    description: 'You should not need a marketing degree to understand what your marketing agency is doing. Every report, every conversation — written so a business owner gets it.',
  },
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Fast Without Cutting Corners',
    description: 'We use AI tools to do in days what other agencies take weeks to deliver. Your strategy in 10 days. Your website live in 2 weeks. First customers within 60 days.',
  },
  {
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Built for Nigerian Business',
    description: 'We build for how Nigerian businesses actually work — WhatsApp conversations, trust-based selling, and buying decisions that happen over lunch, not through a checkout page.',
  },
  {
    icon: 'M4 6h16M4 12h8m-8 6h16',
    title: 'Each Phase Stands Alone',
    description: 'No lock-in contracts. Start with Phase 1 for $1,700 and see results before going further. Each phase gives you something your business keeps — whether you continue or not.',
  },
]

export default function Features() {
  return (
    <section className="py-24 bg-neutral-900/50">
      <div className="container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Why Us</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 mb-6">
              Three things no other Nigerian agency offers
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              We checked. No other agency in Nigeria lets you walk away at any phase,
              shares the risk through revenue-based pricing, or explains everything
              without jargon.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
