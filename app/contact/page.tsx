"use client"

import { useState } from 'react'
import ScrollReveal from '@/components/ScrollReveal'
import { content } from '@/app/content'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Sparkles,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
} from 'lucide-react'

const contactIcons = [Mail, Phone, MapPin, Clock]

export default function ContactPage() {
  const c = content.contact

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative py-20 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4940A]/5 rounded-full blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-4 py-1.5 mb-8">
              <MessageCircle size={14} className="text-[#D4940A]" />
              <span className="text-sm font-medium text-[#D4940A]">
                {c.hero.badge}
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {c.hero.headline}{' '}
              <span className="gradient-text-light">{c.hero.headlineHighlight}</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              {c.hero.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FORM + SIDEBAR ===== */}
      <section className="section-light relative py-24 lg:py-32 pb-32 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <div className="card-premium bg-white p-8 md:p-10">
                  {submitted ? (
                    <div className="text-center py-16">
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#9E46E5] mb-6">
                        <CheckCircle2 size={36} className="text-white" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-neutral-900 mb-3">
                        {c.form.successTitle}
                      </h3>
                      <p className="text-neutral-600 max-w-md mx-auto">
                        {c.form.successMessage}
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="mb-8">
                        <h2 className="font-heading text-2xl font-bold text-neutral-900 mb-2">
                          {c.form.heading}
                        </h2>
                        <p className="text-neutral-500">
                          {c.form.subheading}
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label
                              htmlFor="name"
                              className="block text-sm font-medium text-neutral-700 mb-2"
                            >
                              {c.form.nameLabel}
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              required
                              value={formData.name}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                              placeholder={c.form.namePlaceholder}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="email"
                              className="block text-sm font-medium text-neutral-700 mb-2"
                            >
                              {c.form.emailLabel}
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                              placeholder={c.form.emailPlaceholder}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label
                              htmlFor="phone"
                              className="block text-sm font-medium text-neutral-700 mb-2"
                            >
                              {c.form.phoneLabel}
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                              placeholder={c.form.phonePlaceholder}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="company"
                              className="block text-sm font-medium text-neutral-700 mb-2"
                            >
                              {c.form.companyLabel}
                            </label>
                            <input
                              type="text"
                              id="company"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                              placeholder={c.form.companyPlaceholder}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="budget"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            {c.form.budgetLabel}
                          </label>
                          <select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                          >
                            <option value="">{c.form.budgetDefault}</option>
                            {c.form.budgetOptions.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="message"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            {c.form.messageLabel}
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300 resize-none"
                            placeholder={c.form.messagePlaceholder}
                          />
                        </div>

                        <button
                          type="submit"
                          className="btn-gold w-full md:w-auto text-lg"
                        >
                          <Send size={18} className="mr-2" />
                          {c.form.submitButton}
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <ScrollReveal delay={200}>
                <div className="space-y-8">
                  {/* Contact Info Card */}
                  <div className="rounded-2xl bg-[#0F0F1A] p-8">
                    <h3 className="font-heading text-lg font-bold text-white mb-6">
                      {c.sidebar.contactInfoHeading}
                    </h3>
                    <ul className="space-y-5">
                      {c.sidebar.contactItems.map((item, idx) => {
                        const Icon = contactIcons[idx]
                        return (
                          <li key={item.label}>
                            {item.href ? (
                              <a
                                href={item.href}
                                className="flex items-start gap-4 group"
                              >
                                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:border-[#D4940A]/30">
                                  <Icon
                                    size={18}
                                    className="text-[#4F46E5]"
                                  />
                                </div>
                                <div>
                                  <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
                                    {item.label}
                                  </p>
                                  <p className="text-white/80 text-sm group-hover:text-white transition-colors">
                                    {item.value}
                                  </p>
                                </div>
                              </a>
                            ) : (
                              <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                  <Icon
                                    size={18}
                                    className="text-[#4F46E5]"
                                  />
                                </div>
                                <div>
                                  <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
                                    {item.label}
                                  </p>
                                  <p className="text-white/80 text-sm">
                                    {item.value}
                                  </p>
                                </div>
                              </div>
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  {/* Why Reach Out Card */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#4F46E5]/5 to-[#9E46E5]/5 border border-[#4F46E5]/10 p-8">
                    <h3 className="font-heading text-lg font-bold text-neutral-900 mb-4">
                      {c.sidebar.whyReachOutHeading}
                    </h3>
                    <ul className="space-y-3">
                      {c.sidebar.reasons.map((reason) => (
                        <li
                          key={reason}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-[#D4940A] flex-shrink-0 mt-0.5"
                          />
                          <span className="text-sm text-neutral-600">
                            {reason}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP / CTA ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              {c.cta.headline}
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              {c.cta.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={c.cta.phoneHref}
                className="btn-gold text-lg"
              >
                <Phone size={20} className="mr-2" />
                {c.cta.ctaPrimary}
              </a>
              <a
                href={c.cta.emailHref}
                className="btn-outline text-lg"
              >
                <Mail size={20} className="mr-2" />
                {c.cta.ctaSecondary}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
