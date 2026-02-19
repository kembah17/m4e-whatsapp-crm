"use client"
import Link from 'next/link'
import ScrollReveal from './ScrollReveal'

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
      <div className="container relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              30 minutes could change how your business grows
            </h2>
            <p className="text-xl text-neutral-300 mb-8 leading-relaxed">
              A strategy call costs you nothing. We review your situation,
              look at what your competitors are doing online, and tell you
              honestly whether we can help. No pitch, no pressure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-lg px-8 py-4">
                Book a Strategy Call
                <svg className="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/pricing" className="btn-secondary text-lg px-8 py-4">
                See Pricing
              </Link>
            </div>
            <p className="text-neutral-500 text-sm mt-6">
              30 minutes. No pitch, no pressure. We review your situation and tell you honestly if we can help.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
