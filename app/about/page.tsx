import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

const values = [
  {
    title: 'Plain English Only',
    description: 'We explain everything in language you understand. If we cannot explain it simply, we do not understand it well enough ourselves.',
  },
  {
    title: 'Results You Can Count',
    description: 'Every report shows real numbers: how many people saw your business, how many enquired, and what it cost. No vanity metrics.',
  },
  {
    title: 'Your Success Is Our Success',
    description: 'Our Unicorn Programme means we can share in your results. When you grow, we grow. That is the strongest alignment there is.',
  },
  {
    title: 'No Lock-In Contracts',
    description: 'Every phase stands on its own. You continue because the results justify it, not because a contract forces you to.',
  },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary-950">
        <div className="container py-20 md:py-28">
          <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent-400 mb-4">
            About Us
          </p>
          <h1 className="text-white max-w-3xl">
            Marketing That Makes Sense
          </h1>
          <p className="mt-6 text-lg text-neutral-300 max-w-2xl leading-relaxed">
            We started Marketing4Effect because too many businesses were paying for marketing they did not understand, getting reports they could not read, and seeing no real customers from it.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-white">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <div>
              <h2 className="section-title text-left">Why We Exist</h2>
              <div className="w-16 h-1 bg-accent-500 rounded-full mb-8" />
              <div className="space-y-6 text-neutral-600 leading-relaxed">
                <p>
                  Most marketing agencies speak a language their clients do not understand. They fill reports with impressions, click-through rates, and engagement scores. Meanwhile, the business owner is left wondering: "But did anyone actually buy anything?"
                </p>
                <p>
                  We built Marketing4Effect to fix that. We believe marketing should be simple to understand, easy to measure, and directly connected to the thing that matters most: getting you more customers.
                </p>
                <p>
                  We use modern AI tools to work faster and smarter than traditional agencies. This means you get better results at a fair price, delivered by a team that actually cares whether your phone rings.
                </p>
                <p>
                  Every decision we make starts with one question: <strong>"Will this bring the client more customers?"</strong> If the answer is no, we do not do it.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-neutral-50">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent-500 mb-3">What We Stand For</p>
              <h2 className="section-title">Our Promises to You</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <ScrollReveal key={value.title} delay={idx * 0.1}>
                <div className="bg-white rounded-xl p-8 border border-neutral-200 h-full hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-accent-50 border border-accent-200 flex items-center justify-center mb-4">
                    <svg className="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-3">{value.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="section bg-white">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent-500 mb-3">Who We Work With</p>
              <h2 className="section-title">Is This You?</h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            {[
              'You run a successful business but nobody can find you online',
              'You have tried marketing before but could not tell if it worked',
              'You are tired of agencies that talk in jargon and deliver reports you cannot understand',
              'You want more customers but do not know where to start with digital marketing',
              'Your business does well through referrals but you know there are more customers out there',
            ].map((item, idx) => (
              <ScrollReveal key={item} delay={idx * 0.05}>
                <div className="flex items-start gap-4 p-4 bg-primary-50 rounded-lg border-l-4 border-accent-500">
                  <svg className="w-6 h-6 text-accent-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <p className="text-neutral-700">{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-12">
              <p className="text-neutral-600 mb-6">If any of that sounds familiar, we should talk.</p>
              <Link href="/contact" className="btn-primary text-base px-10 py-4">
                Book a Strategy Call
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
