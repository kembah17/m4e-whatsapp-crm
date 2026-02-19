import Link from 'next/link'
import ScrollReveal from './ScrollReveal'

const phases = [
  {
    number: '01',
    title: 'Positioning & Brand Identity',
    duration: '8-12 days',
    price: '$1,700',
    description: 'We decode your market. Deep competitive analysis, ideal customer profiling, and a complete brand identity. You walk away with a strategy any team can execute.',
    color: 'primary',
  },
  {
    number: '02',
    title: 'Authority Website & Messaging',
    duration: '10-14 days',
    price: '$5,000',
    description: 'We build your digital presence. A website designed to turn visitors into qualified leads, backed by messaging that speaks your customer’s language.',
    color: 'secondary',
  },
  {
    number: '03',
    title: 'Pipeline Activation',
    duration: '14-21 days',
    price: '$2,500',
    description: 'We turn on the engine. Targeted campaigns on LinkedIn and Google driving qualified prospects to your website. First conversations within 14 days.',
    color: 'accent',
  },
  {
    number: '04',
    title: 'Optimization & Growth',
    duration: 'Monthly',
    price: '$3,000/mo',
    description: 'We compound your results. Continuous testing, budget reallocation, and expansion. Each month builds on the last.',
    color: 'primary',
  },
]

const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
  primary: { bg: 'from-primary/10 to-primary/5', text: 'text-primary', badge: 'bg-primary-100 text-primary-700' },
  secondary: { bg: 'from-secondary/10 to-secondary/5', text: 'text-secondary', badge: 'bg-secondary-100 text-secondary-700' },
  accent: { bg: 'from-accent/10 to-accent/5', text: 'text-accent', badge: 'bg-accent-100 text-accent-700' },
}

export default function Services() {
  return (
    <section className="section bg-neutral-50">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">How It Works</span>
            <h2 className="mt-4 text-neutral-950">
              A system, not a campaign. Each phase compounds.
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              Four phases. Each one delivers standalone value you keep.
              Start with Phase 1 and see results before committing further.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {phases.map((phase, i) => {
            const colors = colorMap[phase.color]
            return (
              <ScrollReveal key={i} delay={i * 100}>
                <div className={`card h-full bg-gradient-to-br ${colors.bg} border-0`}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className={`text-4xl font-heading font-bold ${colors.text} opacity-40`}>{phase.number}</span>
                    <div>
                      <h3 className="text-xl font-heading font-bold text-neutral-900">{phase.title}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.badge}`}>{phase.duration}</span>
                        <span className="text-sm font-heading font-bold text-neutral-700">{phase.price}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-neutral-600 leading-relaxed">{phase.description}</p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal>
          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary">
              See Full Details
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
