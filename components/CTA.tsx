import Link from 'next/link'
import ScrollReveal from './ScrollReveal'

export default function CTA() {
  return (
    <section className="section bg-white">
      <div className="container">
        <ScrollReveal>
          <div className="bg-gradient-to-br from-primary-950 via-primary-900 to-accent-950 rounded-3xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Your competitors are getting the customers that should be yours
            </h2>
            <p className="text-lg text-neutral-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              Every month you wait, they get stronger online and you fall further behind.
              A 30-minute strategy call costs you nothing. Walking away from it could cost you everything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-heading font-bold rounded-xl hover:bg-neutral-100 transition-all text-lg">
                Book a Strategy Call
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/pricing" className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-heading font-semibold rounded-xl hover:bg-white/10 transition-all text-lg">
                See Pricing
              </Link>
            </div>
            <p className="mt-6 text-sm text-neutral-400">
              30 minutes. No pitch, no pressure. We review your situation and tell you honestly if we can help.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
