"use client"

import { useState, FormEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const c = content.contact

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const form = e.currentTarget
    const formData = new FormData(form)

    const payload = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      company: formData.get('company') as string,
      budget: formData.get('budget') as string,
      message: formData.get('message') as string,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* ================================================================ */}
      {/* HERO — Dark, compact                                             */}
      {/* ================================================================ */}
      <section className="section-dark pt-40 pb-20 md:pt-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/stock/contact-hero.jpg" alt="Professional customer service" fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121228]/80 via-[#121228]/60 to-[#121228]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121228]/90 via-transparent to-[#121228]/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              {c.hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              {c.hero.headline}{' '}
              <span className="gradient-text-light">{c.hero.headlineHighlight}</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto">
              {c.hero.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FORM + SIDEBAR — Light, 60/40 split                              */}
      {/* ================================================================ */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Form (60%) */}
            <ScrollReveal animation="fade-left" className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 md:p-10 border border-neutral-200/60 shadow-premium">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-accent-500/10 flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-accent-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold font-heading mb-3">
                      {c.form.successTitle}
                    </h3>
                    <p className="text-base text-neutral-600 leading-relaxed max-w-md mx-auto">
                      {c.form.successMessage}
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl md:text-3xl font-bold font-heading mb-2">
                      {c.form.heading}
                    </h2>
                    <p className="text-base text-neutral-600 mb-8">
                      {c.form.subheading}
                    </p>

                    {error && (
                      <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                        {error}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            {c.form.nameLabel}
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            placeholder={c.form.namePlaceholder}
                            className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                          />
                        </div>
                        {/* Email */}
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            {c.form.emailLabel}
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            placeholder={c.form.emailPlaceholder}
                            className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Phone */}
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            {c.form.phoneLabel}
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            placeholder={c.form.phonePlaceholder}
                            className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                          />
                        </div>
                        {/* Company */}
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            {c.form.companyLabel}
                          </label>
                          <input
                            type="text"
                            name="company"
                            placeholder={c.form.companyPlaceholder}
                            className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                          />
                        </div>
                      </div>

                      {/* Budget */}
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          {c.form.budgetLabel}
                        </label>
                        <select
                          name="budget"
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            {c.form.budgetDefault}
                          </option>
                          {c.form.budgetOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          {c.form.messageLabel}
                        </label>
                        <textarea
                          name="message"
                          required
                          rows={5}
                          placeholder={c.form.messagePlaceholder}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-gold w-full text-center disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Sending...
                          </span>
                        ) : (
                          c.form.submitButton
                        )}
                      </button>
                    
                      {/* NDPR Data Protection Notice */}
                      <p className="text-xs text-neutral-500 mt-4 leading-relaxed">
                        <svg className="inline-block w-3.5 h-3.5 text-green-600 mr-1 -mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                        </svg>
                        Your information is protected under the Nigeria Data Protection Regulation (NDPR). We use it only to respond to your enquiry and will never share it with third parties. See our{' '}
                        <a href="/privacy" className="text-accent-600 hover:text-accent-700 underline underline-offset-2">Privacy Policy</a>.
                      </p>
</form>
                  </>
                )}
              </div>
            </ScrollReveal>

            {/* Right: Sidebar (40%) */}
            <ScrollReveal animation="fade-right" delay={150} className="lg:col-span-2">
              <div className="space-y-8">
                {/* Contact Info */}
                <div className="bg-white rounded-2xl p-8 border border-neutral-200/60 shadow-premium">
                  <h3 className="text-lg font-semibold font-heading mb-6">
                    {c.sidebar.contactInfoHeading}
                  </h3>
                  <ul className="space-y-5">
                    {c.sidebar.contactItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                          {i === 0 && (
                            <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                            </svg>
                          )}
                          {i === 1 && (
                            <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                            </svg>
                          )}
                          {i === 2 && (
                            <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                          )}
                          {i === 3 && (
                            <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <span className="block text-xs uppercase tracking-wider text-neutral-400 mb-0.5">
                            {item.label}
                          </span>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-sm font-medium text-neutral-800 hover:text-primary-500 transition-colors"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <span className="text-sm font-medium text-neutral-800">
                              {item.value}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Why Reach Out */}
                <div className="bg-white rounded-2xl p-8 border border-neutral-200/60 shadow-premium">
                  <h3 className="text-lg font-semibold font-heading mb-6">
                    {c.sidebar.whyReachOutHeading}
                  </h3>
                  <ul className="space-y-4">
                    {c.sidebar.reasons.map((reason, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span className="text-sm text-neutral-600">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CTA — Dark                                                       */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#121228] via-primary-900 to-[#121228]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.15),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading text-white mb-6">
              {c.cta.headline}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              {c.cta.description}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href={c.cta.phoneHref} className="btn-gold">
                {c.cta.ctaPrimary}
              </a>
              <a href={c.cta.emailHref} className="btn-outline">
                {c.cta.ctaSecondary}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
