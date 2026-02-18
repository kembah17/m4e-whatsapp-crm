"use client"
import ScrollReveal from './ScrollReveal'

const testimonials = [
  {
    quote: "Before Marketing4Effect, we were invisible online. Within 60 days, we had a complete marketing system generating qualified leads every week.",
    name: "Future Client",
    role: "CEO, Tech Company",
    metric: "Process Showcase",
  },
  {
    quote: "The phased approach meant we could see results before committing to the full engagement. Phase 1 alone transformed how we think about our market.",
    name: "Future Client",
    role: "Founder, Services Firm",
    metric: "De-Risked Investment",
  },
  {
    quote: "What impressed us most was the speed. AI-powered research and strategy in days, not months. And the quality was exceptional.",
    name: "Future Client",
    role: "MD, Manufacturing",
    metric: "AI-Powered Speed",
  },
]

export default function Testimonials() {
  return (
    <section className="section bg-neutral-50">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">What To Expect</span>
            <h2 className="mt-4 text-neutral-950">
              Built for <span className="gradient-text">results</span>
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              Our system is designed to deliver measurable outcomes at every phase.
              Here is what our process delivers.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <div className="card h-full flex flex-col">
                <div className="flex-1">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-neutral-700 leading-relaxed mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-neutral-100 pt-4 flex items-center justify-between">
                  <div>
                    <div className="font-heading font-semibold text-neutral-900">{t.name}</div>
                    <div className="text-sm text-neutral-500">{t.role}</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
                    {t.metric}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
