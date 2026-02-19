"use client"
import ScrollReveal from './ScrollReveal'

const commitments = [
  {
    title: 'Our Ownership Promise',
    text: 'Every phase gives you something your business keeps. Stop after Phase 1 and you walk away with a complete strategy worth $1,700. No hostage situations.',
  },
  {
    title: 'Our Risk-Sharing Model',
    text: 'If our marketing does not bring you customers, we do not get paid. The Unicorn Programme means we take $3,000 upfront and a share of the revenue we bring in. We only win when you win.',
  },
  {
    title: 'Our Speed Promise',
    text: 'We use AI to do in days what other agencies take weeks to deliver. Not because we cut corners — because we have built systems that handle the repetitive work so we can focus on the thinking that matters.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-neutral-900/50">
      <div className="container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Our Commitments</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 mb-6">
              We put these in writing because we mean them
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Marketing4Effect is building its own case study in real time.
              These are the promises we hold ourselves to.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {commitments.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <span className="text-accent-400 font-heading font-bold text-xl">M4E</span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{item.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.5}>
          <p className="text-center text-neutral-500 text-sm mt-8">
            Marketing4Effect Guarantee
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
