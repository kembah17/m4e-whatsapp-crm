import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Our Services | Marketing4Effect',
  description: 'Our 4-phase system takes your business from invisible online to getting real customers. From strategy to your first new customers in 60 days.',
}

const phases = [
  {
    number: '01',
    title: 'Know Your Market',
    subtitle: 'The Foundation',
    price: '$1,700',
    timeline: '8-12 days',
    description: 'Before we build anything, we need to know exactly who your best customers are, what makes you different, and where your competitors are weak. This phase gives you total clarity on where you stand and a brand identity that shows it.',
    deliverables: [
      { name: 'Revenue Strategy Brief', detail: 'Complete market study, ideal customer definition, and channel plan' },
      { name: 'Brand Identity Package', detail: 'Colours, fonts, voice guidelines, and logo direction' },
      { name: 'Competitive Intelligence', detail: 'Deep study of your top competitors and their weaknesses' },
      { name: 'Keyword and Topic Map', detail: 'Search opportunities ranked by impact and difficulty' },
      { name: 'Channel Plan', detail: 'Which 1-2 channels will bring you customers fastest' },
    ],
    outcome: 'You walk away with a complete strategic blueprint and brand identity. Even if you stop here, you have a roadmap any team can follow.',
  },
  {
    number: '02',
    title: 'Build Your Presence',
    subtitle: 'Your Digital Home',
    price: '$3,500',
    timeline: '10-15 days',
    description: 'Now we build your online presence. A website designed to turn visitors into enquiries, backed by words that speak your customer’s language.',
    deliverables: [
      { name: 'Professional Website', detail: 'Built on your brand identity, designed to turn visitors into enquiries' },
      { name: 'Messaging That Sells', detail: 'Headlines, value statements, and answers to common objections — in your voice' },
      { name: 'Enquiry Capture System', detail: 'Contact forms, intake forms, and a way to score which enquiries are worth your time' },
      { name: 'Email Follow-Up Sequence', detail: '4 emails that keep interested prospects warm' },
      { name: 'Tracking and Measurement', detail: 'So you can see exactly where your visitors come from and what they do' },
    ],
    outcome: 'Your online presence is live and ready to capture enquiries. Every visitor interaction is tracked and measured.',
  },
  {
    number: '03',
    title: 'Get Customers',
    subtitle: 'Turn It On',
    price: '$4,000',
    timeline: '14-20 days',
    description: 'Time to bring buyers to your door. We run targeted campaigns on the channels we identified in Phase 1, sending qualified prospects to the website we built in Phase 2.',
    deliverables: [
      { name: 'LinkedIn Campaign', detail: 'Your personal brand content and direct outreach to decision-makers' },
      { name: 'Google Search Ads', detail: 'Campaigns targeting people actively searching for what you sell' },
      { name: 'Content Calendar', detail: '3-5 posts per week that position you as the go-to in your space' },
      { name: 'WhatsApp Channel', detail: 'Response templates and a system for converting enquiries into meetings' },
      { name: 'Results Dashboard', detail: 'Real-time tracking of enquiries, conversations, and new customers' },
    ],
    outcome: 'First qualified conversations within 14 days. A steady flow of prospects who already understand what you do.',
  },
  {
    number: '04',
    title: 'Grow Every Month',
    subtitle: 'Keep Getting Better',
    price: '$3,000/mo',
    timeline: 'Ongoing',
    description: 'Marketing is not something you set up and forget. We test what works, cut what does not, and put more money behind the winners. Each month builds on the last.',
    deliverables: [
      { name: 'Monthly Performance Report', detail: 'Clear numbers showing what you spent and what it brought in — in plain English' },
      { name: 'Testing Programme', detail: 'We test different headlines, calls to action, and landing pages to find what works best' },
      { name: 'Campaign Adjustments', detail: 'Budget moved to what works, pulled from what does not' },
      { name: 'Website Improvements', detail: 'Continuous improvements to turn more visitors into enquiries' },
      { name: 'Growth Planning', detail: 'New channel evaluation and expansion when you are ready' },
    ],
    outcome: 'Your marketing gets stronger every single month, creating an ever-widening gap between you and your competitors.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl">
                <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Our Services</span>
                <h1 className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-6">
                  Four phases.<br />
                  <span className="text-primary-400">Each one pays for itself.</span>
                </h1>
                <p className="text-xl text-neutral-300 leading-relaxed">
                  Our 4-phase system builds your online marketing piece by piece.
                  Each phase gives you something valuable on its own. No lock-in. No wasted spend.
                  Start with Phase 1 for $1,700 and see results before going further.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Phases */}
        {phases.map((phase, i) => (
          <section key={i} className={`py-20 ${i % 2 === 0 ? 'bg-neutral-950' : 'bg-neutral-900/50'}`}>
            <div className="container">
              <ScrollReveal>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                  {/* Left - Info */}
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-primary-400 font-heading text-sm font-bold">Phase {phase.number}</span>
                      <span className="text-neutral-600">|</span>
                      <span className="text-neutral-500 text-sm">{phase.subtitle}</span>
                    </div>
                    <h2 className="font-heading text-4xl font-bold text-white mb-2">{phase.title}</h2>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-accent-400 font-heading text-2xl font-bold">{phase.price}</span>
                      <span className="text-neutral-500">|</span>
                      <span className="text-neutral-400">{phase.timeline}</span>
                    </div>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-8">{phase.description}</p>
                    <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
                      <p className="text-neutral-300 italic">{phase.outcome}</p>
                    </div>
                  </div>

                  {/* Right - Deliverables */}
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white mb-6">What You Get</h3>
                    <div className="space-y-4">
                      {phase.deliverables.map((d, j) => (
                        <div key={j} className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
                          <div className="flex items-start gap-3">
                            <svg className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                              <h4 className="font-semibold text-white">{d.name}</h4>
                              <p className="text-neutral-400 text-sm mt-1">{d.detail}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="py-24 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container text-center">
            <ScrollReveal>
              <h2 className="font-heading text-4xl font-bold mb-6">Ready to start?</h2>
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
