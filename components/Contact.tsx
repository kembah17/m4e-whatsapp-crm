"use client"
import { useState } from 'react'
import ScrollReveal from './ScrollReveal'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="py-24" id="contact">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <ScrollReveal>
            <div>
              <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">
                Let&apos;s Talk
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 mb-6">
                Book a <span className="text-primary-400">strategy call</span>
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                30 minutes. No pitch, no pressure. We review your situation
                and tell you honestly if we can help.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">30 Minutes</h3>
                    <p className="text-neutral-400 text-sm">Quick, focused conversation about your business</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Honest Assessment</h3>
                    <p className="text-neutral-400 text-sm">We will tell you if we are the right fit — or not</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Clear Next Steps</h3>
                    <p className="text-neutral-400 text-sm">You will know exactly what to do, whether you work with us or not</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right - Form */}
          <ScrollReveal delay={0.2}>
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-2">Thank you!</h3>
                  <p className="text-neutral-400">We will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Your Name *</label>
                    <input type="text" required className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white placeholder-neutral-500 focus:border-primary focus:outline-none" placeholder="Your name" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Company Name *</label>
                    <input type="text" required className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white placeholder-neutral-500 focus:border-primary focus:outline-none" placeholder="Your company" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Email *</label>
                    <input type="email" required className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white placeholder-neutral-500 focus:border-primary focus:outline-none" placeholder="you@company.com" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Phone / WhatsApp</label>
                    <input type="tel" className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white placeholder-neutral-500 focus:border-primary focus:outline-none" placeholder="+234..." />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Annual Revenue Range *</label>
                    <select required className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white focus:border-primary focus:outline-none">
                      <option value="">Select range</option>
                      <option>Under $2M</option>
                      <option>$2M - $5M</option>
                      <option>$5M - $10M</option>
                      <option>$10M - $20M</option>
                      <option>$20M+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Biggest Marketing Challenge *</label>
                    <select required className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white focus:border-primary focus:outline-none">
                      <option value="">Select challenge</option>
                      <option>Not getting enough customers</option>
                      <option>No website or poor website</option>
                      <option>Competitors show up online, we do not</option>
                      <option>Spending on marketing with no results</option>
                      <option>Too dependent on referrals</option>
                      <option>Something else</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Anything else we should know?</label>
                    <textarea rows={3} className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-xl text-white placeholder-neutral-500 focus:border-primary focus:outline-none resize-none" placeholder="Tell us about your business and what you are looking for..."></textarea>
                  </div>

                  <button type="submit" className="btn-primary w-full !py-4 text-lg">
                    Book a Strategy Call
                  </button>

                  <p className="text-neutral-500 text-xs text-center">
                    We respond within 24 hours. No spam, no mailing lists.
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
