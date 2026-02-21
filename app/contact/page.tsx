"use client"

import { useState } from 'react'
import ScrollReveal from '@/components/ScrollReveal'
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

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@marketing4effect.com',
    href: 'mailto:hello@marketing4effect.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+234 800 000 0000',
    href: 'tel:+2348000000000',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Abuja, Nigeria',
    href: null,
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
  },
]

const reasons = [
  'Free consultation — no obligation',
  'Clear plan tailored to your business',
  'Transparent pricing, no hidden fees',
  'Monthly reports you can understand',
]

export default function ContactPage() {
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
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4940A]/5 rounded-full blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-4 py-1.5 mb-8">
              <MessageCircle size={14} className="text-[#D4940A]" />
              <span className="text-sm font-medium text-[#D4940A]">
                Get in Touch
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Let’s talk about{' '}
              <span className="gradient-text-light">growing your business</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              Tell us about your business and what you’re looking to
              achieve. We’ll come back with a clear plan — no jargon,
              no pressure.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FORM + SIDEBAR ===== */}
      <section className="section-light relative py-24 lg:py-32">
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
                        Message Sent!
                      </h3>
                      <p className="text-neutral-600 max-w-md mx-auto">
                        Thank you for reaching out. We’ll review your
                        message and get back to you within 24 hours with a
                        clear next step.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="mb-8">
                        <h2 className="font-heading text-2xl font-bold text-neutral-900 mb-2">
                          Tell us about your business
                        </h2>
                        <p className="text-neutral-500">
                          Fill in the form below and we’ll get back to you
                          with a tailored plan.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label
                              htmlFor="name"
                              className="block text-sm font-medium text-neutral-700 mb-2"
                            >
                              Your Name *
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              required
                              value={formData.name}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                              placeholder="John Doe"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="email"
                              className="block text-sm font-medium text-neutral-700 mb-2"
                            >
                              Email Address *
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                              placeholder="john@company.com"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label
                              htmlFor="phone"
                              className="block text-sm font-medium text-neutral-700 mb-2"
                            >
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                              placeholder="+234 800 000 0000"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="company"
                              className="block text-sm font-medium text-neutral-700 mb-2"
                            >
                              Company Name
                            </label>
                            <input
                              type="text"
                              id="company"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                              placeholder="Your Company Ltd"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="budget"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            Monthly Marketing Budget
                          </label>
                          <select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300"
                          >
                            <option value="">Select a range</option>
                            <option value="under-500k">
                              Under ₦500,000
                            </option>
                            <option value="500k-1m">
                              ₦500,000 – ₦1,000,000
                            </option>
                            <option value="1m-3m">
                              ₦1,000,000 – ₦3,000,000
                            </option>
                            <option value="3m-5m">
                              ₦3,000,000 – ₦5,000,000
                            </option>
                            <option value="above-5m">
                              Above ₦5,000,000
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="message"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            Tell us about your business and goals *
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-neutral-200 bg-[#F8F7F4] px-4 py-3.5 text-neutral-900 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 focus:outline-none transition-all duration-300 resize-none"
                            placeholder="What does your business do? What are you hoping to achieve with marketing?"
                          />
                        </div>

                        <button
                          type="submit"
                          className="btn-gold w-full md:w-auto text-lg"
                        >
                          <Send size={18} className="mr-2" />
                          Send Message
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
                      Contact Information
                    </h3>
                    <ul className="space-y-5">
                      {contactInfo.map((item) => (
                        <li key={item.label}>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="flex items-start gap-4 group"
                            >
                              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:border-[#D4940A]/30">
                                <item.icon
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
                                <item.icon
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
                      ))}
                    </ul>
                  </div>

                  {/* Why Reach Out Card */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#4F46E5]/5 to-[#9E46E5]/5 border border-[#4F46E5]/10 p-8">
                    <h3 className="font-heading text-lg font-bold text-neutral-900 mb-4">
                      Why reach out?
                    </h3>
                    <ul className="space-y-3">
                      {reasons.map((reason) => (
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
              Prefer a quick call?
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              Sometimes it’s easier to just talk. Call us directly or send
              a WhatsApp message and we’ll respond within a few hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+2348000000000"
                className="btn-gold text-lg"
              >
                <Phone size={20} className="mr-2" />
                Call Us Now
              </a>
              <a
                href="mailto:hello@marketing4effect.com"
                className="btn-outline text-lg"
              >
                <Mail size={20} className="mr-2" />
                Send an Email
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
