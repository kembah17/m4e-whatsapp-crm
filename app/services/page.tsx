import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

const phases = [
  {
    number: '01',
    name: 'Know Your Market',
    duration: '8-12 days',
    description: 'We study your business, your competitors, and the people most likely to buy from you. By the end, you will have a clear picture of exactly where your best opportunities are.',
    includes: [
      'Deep dive into your business and goals',
      'Research on your competitors and what they do well (and badly)',
      'A detailed profile of your ideal customer',
      'Your brand identity: colours, fonts, voice, and style',
      'A clear strategy for which marketing channels to use',
    ],
    result: 'A complete strategy document that becomes the blueprint for everything we build.',
  },
  {
    number: '02',
    name: 'Build Your Presence',
    duration: '2-3 weeks',
    description: 'We build your digital home base: a professional website designed to turn visitors into enquiries, with messaging that speaks directly to your ideal customers.',
    includes: [
      'Professional website built to convert visitors into leads',
      'Clear, compelling messaging throughout every page',
      'Contact forms designed to capture qualified enquiries',
      'Analytics setup so you can see exactly what is happening',
      'Search engine basics so people can find you on Google',
    ],
    result: 'A website you are proud of that actually brings in business.',
  },
  {
    number: '03',
    name: 'Get Customers',
    duration: 'Ongoing',
    description: 'We put your business in front of the right people using targeted campaigns. You start seeing enquiries within weeks, and you know exactly where every naira goes.',
    includes: [
      'Targeted advertising campaigns on the right platforms',
      'Search engine campaigns so customers find you first',
      'Content that positions you as the expert in your field',
      'Lead tracking so you know which campaigns bring customers',
      'Weekly reports in plain English, not marketing jargon',
    ],
    result: 'A steady flow of qualified enquiries from people who need what you sell.',
  },
  {
    number: '04',
    name: 'Grow Every Month',
    duration: 'Monthly',
    description: 'Marketing is not a one-time project. We review your results every month, cut what is not working, double down on what is, and continuously improve your return.',
    includes: [
      'Monthly performance review with clear recommendations',
      'Campaign adjustments based on real data',
      'New opportunities identified and tested',
      'Competitor monitoring so you stay ahead',
      'Quarterly strategy sessions to plan ahead',
    ],
    result: 'Marketing that gets better and cheaper every month.',
  },
]

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary-950">
        <div className="container py-20 md:py-28">
          <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent-400 mb-4">
            Our Services
          </p>
          <h1 className="text-white max-w-3xl">
            A Clear Process That Gets Results
          </h1>
          <p className="mt-6 text-lg text-neutral-300 max-w-2xl leading-relaxed">
            No mystery. No jargon. Four clear steps from "nobody knows we exist" to "we have more enquiries than we can handle."
          </p>
        </div>
      </section>

      {/* Phases */}
      <section className="section bg-white">
        <div className="container">
          <div className="space-y-16">
            {phases.map((phase, idx) => (
              <ScrollReveal key={phase.number}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${idx % 2 === 1 ? 'lg:direction-rtl' : ''}`}>
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent-500 text-white font-heading text-xl font-bold">
                        {phase.number}
                      </span>
                      <div>
                        <h2 className="text-2xl font-heading font-bold text-neutral-900">{phase.name}</h2>
                        <p className="text-sm text-accent-600 font-body font-semibold">{phase.duration}</p>
                      </div>
                    </div>
                    <p className="text-neutral-600 leading-relaxed mb-6">{phase.description}</p>
                    <div className="bg-accent-50 rounded-lg p-4 border border-accent-100">
                      <p className="text-sm font-body font-semibold text-accent-800 mb-1">The Result:</p>
                      <p className="text-neutral-700">{phase.result}</p>
                    </div>
                  </div>
                  <div className="bg-neutral-50 rounded-xl p-8 border border-neutral-100">
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-4">What is included:</h3>
                    <ul className="space-y-3">
                      {phase.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-neutral-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-24 h-1 bg-accent-500 mx-auto rounded-full" />

      {/* CTA */}
      <section className="section bg-primary-950">
        <div className="container text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Ready to Start?
            </h2>
            <p className="text-lg text-neutral-300 max-w-2xl mx-auto mb-8">
              Book a free 30-minute strategy call. We will look at your business, your market, and tell you exactly what we would do to get you more customers.
            </p>
            <Link href="/contact" className="btn-primary bg-primary-500 hover:bg-primary-400 text-base px-10 py-4">
              Book a Strategy Call
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
