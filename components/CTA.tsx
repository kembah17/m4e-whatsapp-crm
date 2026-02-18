"use client"
import Link from 'next/link'
import ScrollReveal from './ScrollReveal'

export default function CTA() {
  return (
    <section className="section-gradient relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-white mb-6">
              Ready to become the obvious choice?
            </h2>
            <p className="text-xl text-neutral-300 mb-10 leading-relaxed">
              Book a free 30-minute marketing audit. We will review your online presence,
              analyze your competitors, and show you exactly where the opportunities are.
              No pitch. Just clarity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-white text-primary font-heading font-bold rounded-lg hover:bg-neutral-100 transition-all duration-300 shadow-xl hover:shadow-2xl text-lg">
                Book Free Audit
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/pricing" className="inline-flex items-center justify-center px-10 py-4 border-2 border-white/30 text-white font-heading font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 text-lg">
                View Pricing
              </Link>
            </div>
            <p className="mt-8 text-sm text-neutral-400">
              No commitment required. Takes 30 minutes. You keep the insights either way.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
