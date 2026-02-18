import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Our Process',
  description: 'See how our 4-Phase Revenue System transforms businesses from invisible to generating consistent qualified leads.',
}

const processSteps = [
  {
    phase: 'Phase 1',
    title: 'We Decode Your Market',
    description: 'Deep competitive analysis, ideal customer profiling, and channel strategy. You get absolute clarity on where to focus.',
    details: [
      'Analyze 10+ competitors in your space',
      'Define your ideal customer with precision',
      'Identify the 1-2 channels that will deliver fastest ROI',
      'Map keywords and topics your prospects are searching',
      'Build complete brand identity aligned to your positioning',
    ],
    result: 'A Revenue Strategy Brief that any team can execute. Your brand identity package with colors, typography, and voice guidelines.',
    color: 'primary',
  },
  {
    phase: 'Phase 2',
    title: 'We Build Your Digital Presence',
    description: 'A lean authority website designed to convert visitors into qualified leads, backed by messaging that resonates.',
    details: [
      'SEO-optimized website with your brand identity',
      'Messaging framework with tested headlines and CTAs',
      'Lead capture system with qualification scoring',
      'Email nurture sequence to warm leads automatically',
      'Analytics tracking so every interaction is measured',
    ],
    result: 'A live website that captures and qualifies leads 24/7. Complete analytics showing exactly what is working.',
    color: 'secondary',
  },
  {
    phase: 'Phase 3',
    title: 'We Activate Your Pipeline',
    description: 'Targeted campaigns on the channels identified in Phase 1, driving qualified prospects to the assets built in Phase 2.',
    details: [
      'LinkedIn outbound targeting decision-makers in your ICP',
      'Google Search ads capturing high-intent prospects',
      'Content calendar building your authority week by week',
      'WhatsApp integration for Nigerian-style lead conversion',
      'Real-time pipeline dashboard tracking every lead',
    ],
    result: 'First qualified conversations within 14 days. A predictable pipeline of prospects who already understand your value.',
    color: 'accent',
  },
  {
    phase: 'Phase 4',
    title: 'We Compound Your Results',
    description: 'Continuous optimization based on real data. We double down on what works and cut what does not.',
    details: [
      'Monthly performance reports with clear ROI calculations',
      'A/B testing of headlines, CTAs, and landing pages',
      'Budget reallocation based on performance data',
      'Conversion rate optimization across the funnel',
      'New channel evaluation and expansion planning',
    ],
    result: 'Your marketing compounds month over month. Each period builds on the last, creating an ever-widening competitive moat.',
    color: 'primary',
  },
]

const colorMap: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  primary: { bg: 'bg-primary-50', text: 'text-primary', border: 'border-primary-200', badge: 'bg-primary-100 text-primary-700' },
  secondary: { bg: 'bg-secondary-50', text: 'text-secondary', border: 'border-secondary-200', badge: 'bg-secondary-100 text-secondary-700' },
  accent: { bg: 'bg-accent-50', text: 'text-accent', border: 'border-accent-200', badge: 'bg-accent-100 text-accent-700' },
}

export default function CaseStudiesPage() {
  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-neutral-50 via-primary-50/20 to-accent-50/10">
        <div className="container">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Process</span>
              <h1 className="mt-4 text-neutral-950">
                From invisible to{' '}
                <span className="gradient-text">undeniable</span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Here is exactly how we transform businesses from relying on referrals
                to generating consistent, qualified leads through a systematic approach.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, i) => {
              const colors = colorMap[step.color]
              return (
                <ScrollReveal key={i}>
                  <div className={`relative mb-16 last:mb-0 ${
                    i < processSteps.length - 1 ? 'pb-16' : ''
                  }`}>
                    {/* Connector line */}
                    {i < processSteps.length - 1 && (
                      <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 to-accent-200 hidden md:block" />
                    )}

                    <div className="flex gap-8">
                      {/* Phase indicator */}
                      <div className="hidden md:flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full ${colors.badge} flex items-center justify-center font-heading font-bold text-sm flex-shrink-0`}>
                          {String(i + 1).padStart(2, '0')}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${colors.badge} mb-3`}>
                          {step.phase}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-heading font-bold text-neutral-950 mb-3">
                          {step.title}
                        </h2>
                        <p className="text-lg text-neutral-600 mb-6">{step.description}</p>

                        <div className={`${colors.bg} rounded-xl p-6 border ${colors.border} mb-6`}>
                          <h4 className="font-heading font-semibold text-neutral-900 mb-4">What we do:</h4>
                          <ul className="space-y-3">
                            {step.details.map((detail, j) => (
                              <li key={j} className="flex items-start gap-3">
                                <svg className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-0.5`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-neutral-700">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-white rounded-xl p-6 border border-neutral-100 shadow-sm">
                          <div className="flex items-start gap-3">
                            <svg className={`w-6 h-6 ${colors.text} flex-shrink-0 mt-0.5`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                              <span className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">The Result</span>
                              <p className="text-neutral-800 font-medium mt-1">{step.result}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Bottom CTA */}
          <ScrollReveal>
            <div className="text-center mt-16">
              <p className="text-lg text-neutral-600 mb-6">
                Ready to start your transformation?
              </p>
              <Link href="/contact" className="btn-primary text-lg">
                Book Your Free Audit
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  )
}
