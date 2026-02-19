import type { Metadata } from 'next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Our 4-Phase Revenue System builds complete marketing infrastructure for Nigerian businesses. From strategy to pipeline in 60 days.',
}

const phases = [
  {
    number: '01',
    title: 'Positioning & Brand Identity',
    subtitle: 'The Foundation',
    duration: '8-12 days',
    price: '$1,700',
    description: 'Before we build anything, we need to know exactly who you serve, what makes you different, and where your competitors are vulnerable. This phase gives you absolute clarity on your market position and a brand identity that reflects it.',
    deliverables: [
      { name: 'Revenue Strategy Brief', desc: 'Complete market analysis, ideal customer definition, and channel strategy' },
      { name: 'Brand Identity Package', desc: 'Color system, typography, voice guidelines, and logo direction' },
      { name: 'Competitive Intelligence', desc: 'Deep analysis of your top competitors and their weaknesses' },
      { name: 'Keyword & Topic Map', desc: 'Search opportunities ranked by impact and difficulty' },
      { name: 'Channel Strategy', desc: 'Which 1-2 channels will deliver fastest results for your business' },
    ],
    outcome: 'You walk away with a complete strategic blueprint and brand identity. Even if you stop here, you have a roadmap any team can execute.',
    color: 'primary',
  },
  {
    number: '02',
    title: 'Authority & Conversion Assets',
    subtitle: 'The Infrastructure',
    duration: '10-14 days',
    price: '$5,000',
    description: 'Now we build your digital presence. A website designed to turn visitors into qualified leads, backed by messaging that speaks your customer\u2019s language.',
    deliverables: [
      { name: 'Authority Website', desc: 'Built on your brand identity, designed to turn visitors into leads' },
      { name: 'Messaging Framework', desc: 'Headlines, value propositions, and objection rebuttals in your voice' },
      { name: 'Lead Capture System', desc: 'Contact forms, intake forms, and qualification scoring' },
      { name: 'Email Nurture Sequence', desc: '4-email automated sequence to warm leads after first contact' },
      { name: 'Analytics & Tracking', desc: 'GA4, conversion tracking, and a reporting dashboard you can understand' },
    ],
    outcome: 'Your digital presence is live and ready to capture leads. Every visitor interaction is tracked and measured.',
    color: 'secondary',
  },
  {
    number: '03',
    title: 'Pipeline Activation',
    subtitle: 'The Engine',
    duration: '14-21 days',
    price: '$2,500',
    description: 'Time to turn on the engine. We activate targeted campaigns on the channels identified in Phase 1, driving qualified prospects to the assets built in Phase 2.',
    deliverables: [
      { name: 'LinkedIn Campaign', desc: 'Founder personal brand content and direct outreach to decision-makers' },
      { name: 'Google Search Ads', desc: 'Campaigns targeting prospects actively searching for what you sell' },
      { name: 'Content Calendar', desc: '3-5 LinkedIn posts per week plus 2 authority articles per month' },
      { name: 'WhatsApp Integration', desc: 'Lead conversion channel with response templates' },
      { name: 'Pipeline Dashboard', desc: 'Real-time tracking of leads, conversations, and conversions' },
    ],
    outcome: 'First qualified conversations within 14 days. A predictable pipeline of prospects who already understand your value.',
    color: 'accent',
  },
  {
    number: '04',
    title: 'Optimization & Growth',
    subtitle: 'The Compound Effect',
    duration: 'Monthly Retainer',
    price: '$3,000/mo',
    description: 'Marketing is not set-and-forget. We continuously test what works, cut what does not, and compound your results month over month.',
    deliverables: [
      { name: 'Monthly Performance Report', desc: 'Clear calculations showing what you spent and what it brought in' },
      { name: 'A/B Testing Program', desc: 'Systematic testing of headlines, calls to action, and landing pages' },
      { name: 'Campaign Adjustments', desc: 'Budget moved to what works, pulled from what does not' },
      { name: 'Conversion Improvements', desc: 'Continuous improvement of website and lead capture' },
      { name: 'Growth Strategy', desc: 'New channel evaluation and expansion planning' },
    ],
    outcome: 'Your marketing compounds. Each month builds on the last, creating an ever-widening gap between you and your competitors.',
    color: 'primary',
  },
]

const colorClasses: Record<string, { gradient: string; badge: string; number: string; dot: string }> = {
  primary: { gradient: 'from-primary/10 to-primary/5', badge: 'bg-primary-100 text-primary-700', number: 'text-primary', dot: 'bg-primary' },
  secondary: { gradient: 'from-secondary/10 to-secondary/5', badge: 'bg-secondary-100 text-secondary-700', number: 'text-secondary', dot: 'bg-secondary' },
  accent: { gradient: 'from-accent/10 to-accent/5', badge: 'bg-accent-100 text-accent-700', number: 'text-accent', dot: 'bg-accent' },
}

export default function ServicesPage() {
  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-neutral-50 via-primary-50/20 to-accent-50/10">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Services</span>
              <h1 className="mt-4 text-neutral-950">
                A system, not a campaign.{' '}
                <span className="gradient-text">Each phase compounds.</span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Our 4-Phase Revenue System builds your marketing infrastructure piece by piece.
                Each phase delivers standalone value. No lock-in. No wasted spend.
                Start with Phase 1 for $1,700 and see results before committing further.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Phases */}
      <section className="section bg-white">
        <div className="container">
          <div className="space-y-20">
            {phases.map((phase, i) => {
              const colors = colorClasses[phase.color]
              return (
                <ScrollReveal key={i}>
                  <div className={`rounded-3xl bg-gradient-to-br ${colors.gradient} p-8 md:p-12 border border-neutral-100`}>
                    {/* Phase header */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
                      <div>
                        <div className="flex items-center gap-4 mb-3">
                          <span className={`text-5xl font-heading font-bold ${colors.number} opacity-50`}>{phase.number}</span>
                          <div>
                            <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">{phase.subtitle}</div>
                            <h2 className="text-3xl font-heading font-bold text-neutral-950">{phase.title}</h2>
                          </div>
                        </div>
                        <p className="text-lg text-neutral-600 max-w-2xl">{phase.description}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${colors.badge}`}>{phase.duration}</span>
                        <span className="text-2xl font-heading font-bold text-neutral-900">{phase.price}</span>
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                      {phase.deliverables.map((d, j) => (
                        <div key={j} className="bg-white rounded-xl p-5 border border-neutral-100">
                          <div className="flex items-start gap-3">
                            <div className={`w-2 h-2 rounded-full ${colors.dot} mt-2 flex-shrink-0`} />
                            <div>
                              <div className="font-heading font-semibold text-neutral-900 mb-1">{d.name}</div>
                              <div className="text-sm text-neutral-500">{d.desc}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Outcome */}
                    <div className="bg-white/80 rounded-xl p-6 border border-neutral-100">
                      <div className="flex items-start gap-3">
                        <svg className={`w-6 h-6 ${colors.number} flex-shrink-0 mt-0.5`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                          <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-1">What You Get</div>
                          <p className="text-neutral-700 font-medium">{phase.outcome}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  )
}
