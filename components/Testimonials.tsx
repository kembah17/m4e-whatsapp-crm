import ScrollReveal from './ScrollReveal'

const commitments = [
  {
    quote: 'Every phase delivers something your business keeps. If you stop after Phase 1, you walk away with a complete positioning strategy worth $1,700. No hostage situations.',
    label: 'Our Ownership Promise',
    icon: '🔒',
  },
  {
    quote: 'If our marketing does not bring you customers, we do not get paid. The Unicorn Programme means we take $3,000 upfront and a percentage of the revenue we generate. We only win when you win.',
    label: 'Our Risk-Sharing Model',
    icon: '🤝',
  },
  {
    quote: 'We use AI to do in days what traditional agencies take weeks to deliver. Not because we cut corners — because we have built systems that handle the repetitive work so we can focus on the thinking that matters.',
    label: 'Our Speed Commitment',
    icon: '⚡',
  },
]

export default function Testimonials() {
  return (
    <section className="section-gradient">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary-300 uppercase tracking-wider">Our Commitments</span>
            <h2 className="mt-4 text-white">
              We put these in writing because we mean them
            </h2>
            <p className="mt-4 text-lg text-neutral-300">
              Marketing4Effect is building its own case study in real time.
              These are the promises we hold ourselves to.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {commitments.map((item, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <div className="glass p-8 rounded-2xl h-full flex flex-col">
                <div className="text-4xl mb-4">{item.icon}</div>
                <p className="text-neutral-200 leading-relaxed flex-1 mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="border-t border-white/10 pt-4">
                  <div className="font-heading font-semibold text-white">{item.label}</div>
                  <div className="text-sm text-primary-300">Marketing4Effect Guarantee</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
