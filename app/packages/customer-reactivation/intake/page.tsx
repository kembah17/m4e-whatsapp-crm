"use client"

import { useState, FormEvent } from 'react'
import Link from 'next/link'

const INDUSTRIES = [
  'Retail',
  'Beauty & Wellness',
  'Restaurant/Food',
  'Healthcare',
  'Professional Services',
  'Real Estate',
  'Education',
  'Other',
] as const

const DISCOVERY_CHANNELS = [
  'Word of mouth',
  'Social media',
  'Walk-in',
  'Google search',
  'Referral',
  'Other',
] as const

const CUSTOMER_COUNTS = [
  'Under 100',
  '100-500',
  '500-1,000',
  '1,000-5,000',
  '5,000+',
] as const

const TONES = [
  { value: 'formal', label: 'Formal & Professional' },
  { value: 'friendly', label: 'Friendly & Warm' },
  { value: 'casual', label: 'Casual & Fun' },
] as const

const STEPS = [
  'Business Basics',
  'Products & Services',
  'Customer Profile',
  'Communication',
]

interface ProductService {
  name: string
  priceRange: string
}

interface FormData {
  // Step 1
  businessName: string
  industry: string
  businessDescription: string
  yearsInOperation: string
  locations: string
  websiteUrl: string
  // Step 2
  productsServices: ProductService[]
  bestSelling: string
  avgTransactionValue: string
  differentiator: string
  // Step 3
  typicalCustomer: string
  discoveryChannels: string[]
  commonQuestions: string
  commonComplaints: string
  estimatedPastCustomers: string
  // Step 4
  communicationTone: string
  usesWhatsApp: string
  hasWhatsAppBusiness: string
  currentEmailTool: string
  contactName: string
  contactEmail: string
  contactPhone: string
}

const initialFormData: FormData = {
  businessName: '',
  industry: '',
  businessDescription: '',
  yearsInOperation: '',
  locations: '',
  websiteUrl: '',
  productsServices: [{ name: '', priceRange: '' }],
  bestSelling: '',
  avgTransactionValue: '',
  differentiator: '',
  typicalCustomer: '',
  discoveryChannels: [],
  commonQuestions: '',
  commonComplaints: '',
  estimatedPastCustomers: '',
  communicationTone: '',
  usesWhatsApp: '',
  hasWhatsAppBusiness: '',
  currentEmailTool: '',
  contactName: '',
  contactEmail: '',
  contactPhone: '',
}

export default function IntakePage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const set = (field: keyof FormData, value: string | string[] | ProductService[]) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
  }

  const toggleChannel = (ch: string) => {
    setForm(prev => ({
      ...prev,
      discoveryChannels: prev.discoveryChannels.includes(ch)
        ? prev.discoveryChannels.filter(c => c !== ch)
        : [...prev.discoveryChannels, ch],
    }))
  }

  const addProduct = () => {
    if (form.productsServices.length < 5) {
      set('productsServices', [...form.productsServices, { name: '', priceRange: '' }])
    }
  }

  const removeProduct = (i: number) => {
    if (form.productsServices.length > 1) {
      set('productsServices', form.productsServices.filter((_, idx) => idx !== i))
    }
  }

  const updateProduct = (i: number, field: keyof ProductService, value: string) => {
    const updated = [...form.productsServices]
    updated[i] = { ...updated[i], [field]: value }
    set('productsServices', updated)
  }

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (step === 0) {
      if (!form.businessName.trim()) e.businessName = 'Business name is required'
      if (!form.industry) e.industry = 'Please select an industry'
      if (!form.businessDescription.trim()) e.businessDescription = 'Please describe your business'
    } else if (step === 1) {
      if (!form.productsServices[0]?.name.trim()) e.productsServices = 'Add at least one product or service'
    } else if (step === 2) {
      if (!form.typicalCustomer.trim()) e.typicalCustomer = 'Please describe your typical customer'
    } else if (step === 3) {
      if (!form.contactName.trim()) e.contactName = 'Contact name is required'
      if (!form.contactEmail.trim()) e.contactEmail = 'Contact email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) e.contactEmail = 'Please enter a valid email'
      if (!form.contactPhone.trim()) e.contactPhone = 'Contact phone is required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validate()) setStep(s => Math.min(s + 1, 3)) }
  const prev = () => setStep(s => Math.max(s - 1, 0))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const res = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed')
      setSubmitted(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <main className="section-dark min-h-screen pt-40 pb-20 md:pt-32">
        <div className="max-w-2xl mx-auto px-4 md:px-6 text-center">
          <div className="bg-white/5 border border-white/10 backdrop-blur rounded-3xl p-8 md:p-12">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
              Submission Received!
            </h1>
            <p className="text-neutral-400 text-lg mb-8">
              Thank you for completing the intake form. Our team will review your information and begin customising your chatbot and campaign materials within 48 hours.
            </p>
            <p className="text-neutral-600 text-sm mb-8">
              A confirmation has been sent to <span className="text-white">{form.contactEmail}</span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/packages/customer-reactivation" className="btn-outline">
                Back to Package Details
              </Link>
              <Link href="/audit" className="btn-gold">
                Get Your Free Business Technology Review
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="section-dark min-h-screen pt-40 pb-20 md:pt-32">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-4">
            Customer Reactivation
          </span>
          <h1 className="text-3xl md:text-4xl font-bold font-heading text-white mb-3">
            Business <span className="gradient-text-light">Intake Form</span>
          </h1>
          <p className="text-neutral-400">
            Help us customise your chatbot, email sequences, and campaign messaging.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            {STEPS.map((label, i) => (
              <button
                key={label}
                onClick={() => { if (i < step) setStep(i) }}
                className={`text-xs font-medium transition-colors ${
                  i === step ? 'text-accent-500' : i < step ? 'text-white/70 cursor-pointer hover:text-white' : 'text-neutral-600'
                }`}
              >
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">Step {i + 1}</span>
              </button>
            ))}
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent-500 to-primary-500 rounded-full transition-all duration-500"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <form onSubmit={handleSubmit}>
          <div className="bg-white/5 border border-white/10 backdrop-blur rounded-3xl p-6 md:p-10">

            {/* Step 1: Business Basics */}
            {step === 0 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold font-heading text-white mb-2">Business Basics</h2>

                <Field label="Business Name" required error={errors.businessName}>
                  <input type="text" value={form.businessName} onChange={e => set('businessName', e.target.value)}
                    className="form-input" placeholder="e.g. Bella Beauty Lounge" />
                </Field>

                <Field label="Industry" required error={errors.industry}>
                  <select value={form.industry} onChange={e => set('industry', e.target.value)} className="form-input">
                    <option value="">Select your industry</option>
                    {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                  </select>
                </Field>

                <Field label="Business Description" required error={errors.businessDescription}>
                  <textarea value={form.businessDescription} onChange={e => set('businessDescription', e.target.value)}
                    className="form-input min-h-[100px]" placeholder="Describe what your business does in 2-3 sentences" />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field label="Years in Operation">
                    <input type="number" min="0" value={form.yearsInOperation} onChange={e => set('yearsInOperation', e.target.value)}
                      className="form-input" placeholder="e.g. 5" />
                  </Field>
                  <Field label="Location(s)">
                    <input type="text" value={form.locations} onChange={e => set('locations', e.target.value)}
                      className="form-input" placeholder="e.g. Lagos, Abuja" />
                  </Field>
                </div>

                <Field label="Website URL (optional)">
                  <input type="url" value={form.websiteUrl} onChange={e => set('websiteUrl', e.target.value)}
                    className="form-input" placeholder="https://" />
                </Field>
              </div>
            )}

            {/* Step 2: Products & Services */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold font-heading text-white mb-2">Products & Services</h2>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Top Products/Services (up to 5) {errors.productsServices && <span className="text-red-400 text-xs ml-2">{errors.productsServices}</span>}
                  </label>
                  <div className="space-y-3">
                    {form.productsServices.map((ps, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <input type="text" value={ps.name} onChange={e => updateProduct(i, 'name', e.target.value)}
                          className="form-input flex-1" placeholder="Product/Service name" />
                        <input type="text" value={ps.priceRange} onChange={e => updateProduct(i, 'priceRange', e.target.value)}
                          className="form-input w-36" placeholder="Price range" />
                        {form.productsServices.length > 1 && (
                          <button type="button" onClick={() => removeProduct(i)}
                            className="text-red-400 hover:text-red-300 p-1 flex-shrink-0">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {form.productsServices.length < 5 && (
                    <button type="button" onClick={addProduct}
                      className="mt-3 text-sm text-accent-500 hover:text-accent-400 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                      Add another
                    </button>
                  )}
                </div>

                <Field label="Best-Selling Product/Service">
                  <input type="text" value={form.bestSelling} onChange={e => set('bestSelling', e.target.value)}
                    className="form-input" placeholder="Your most popular offering" />
                </Field>

                <Field label="Average Transaction Value">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600 text-sm">{"₦"}</span>
                    <input type="text" value={form.avgTransactionValue} onChange={e => set('avgTransactionValue', e.target.value)}
                      className="form-input pl-8" placeholder="e.g. 15,000" />
                  </div>
                </Field>

                <Field label="What makes your business different from competitors?">
                  <textarea value={form.differentiator} onChange={e => set('differentiator', e.target.value)}
                    className="form-input min-h-[100px]" placeholder="Your unique selling points" />
                </Field>
              </div>
            )}

            {/* Step 3: Customer Profile */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold font-heading text-white mb-2">Customer Profile</h2>

                <Field label="Who is your typical customer?" required error={errors.typicalCustomer}>
                  <textarea value={form.typicalCustomer} onChange={e => set('typicalCustomer', e.target.value)}
                    className="form-input min-h-[100px]" placeholder="Describe your ideal customer — age, gender, income level, what they care about" />
                </Field>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-3">How do customers usually find you?</label>
                  <div className="flex flex-wrap gap-3">
                    {DISCOVERY_CHANNELS.map(ch => (
                      <button key={ch} type="button" onClick={() => toggleChannel(ch)}
                        className={`px-4 py-2 rounded-full text-sm border transition-all ${
                          form.discoveryChannels.includes(ch)
                            ? 'bg-accent-500/20 border-accent-500/40 text-accent-400'
                            : 'bg-white/5 border-white/10 text-neutral-400 hover:border-white/20'
                        }`}>
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>

                <Field label="What are the most common questions customers ask?">
                  <textarea value={form.commonQuestions} onChange={e => set('commonQuestions', e.target.value)}
                    className="form-input min-h-[80px]" placeholder="List the questions you hear most often" />
                </Field>

                <Field label="What complaints do you hear most often?">
                  <textarea value={form.commonComplaints} onChange={e => set('commonComplaints', e.target.value)}
                    className="form-input min-h-[80px]" placeholder="Common pain points or complaints" />
                </Field>

                <Field label="Estimated number of past customers">
                  <select value={form.estimatedPastCustomers} onChange={e => set('estimatedPastCustomers', e.target.value)} className="form-input">
                    <option value="">Select a range</option>
                    {CUSTOMER_COUNTS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
              </div>
            )}

            {/* Step 4: Communication Preferences */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold font-heading text-white mb-2">Communication Preferences</h2>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-3">Preferred communication tone</label>
                  <div className="space-y-2">
                    {TONES.map(t => (
                      <label key={t.value} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        form.communicationTone === t.value
                          ? 'bg-accent-500/10 border-accent-500/30'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}>
                        <input type="radio" name="tone" value={t.value} checked={form.communicationTone === t.value}
                          onChange={e => set('communicationTone', e.target.value)}
                          className="w-4 h-4 text-accent-500" />
                        <span className="text-neutral-300">{t.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field label="Do you currently use WhatsApp for business?">
                    <div className="flex gap-4">
                      {['Yes', 'No'].map(v => (
                        <label key={v} className={`flex-1 text-center py-2.5 rounded-xl border cursor-pointer transition-all ${
                          form.usesWhatsApp === v ? 'bg-accent-500/10 border-accent-500/30 text-accent-400' : 'bg-white/5 border-white/10 text-neutral-400 hover:border-white/20'
                        }`}>
                          <input type="radio" name="usesWhatsApp" value={v} checked={form.usesWhatsApp === v}
                            onChange={e => set('usesWhatsApp', e.target.value)} className="sr-only" />
                          {v}
                        </label>
                      ))}
                    </div>
                  </Field>
                  <Field label="Do you have a WhatsApp Business account?">
                    <div className="flex gap-4">
                      {['Yes', 'No'].map(v => (
                        <label key={v} className={`flex-1 text-center py-2.5 rounded-xl border cursor-pointer transition-all ${
                          form.hasWhatsAppBusiness === v ? 'bg-accent-500/10 border-accent-500/30 text-accent-400' : 'bg-white/5 border-white/10 text-neutral-400 hover:border-white/20'
                        }`}>
                          <input type="radio" name="hasWhatsAppBusiness" value={v} checked={form.hasWhatsAppBusiness === v}
                            onChange={e => set('hasWhatsAppBusiness', e.target.value)} className="sr-only" />
                          {v}
                        </label>
                      ))}
                    </div>
                  </Field>
                </div>

                <Field label="Current email marketing tool (if any)">
                  <input type="text" value={form.currentEmailTool} onChange={e => set('currentEmailTool', e.target.value)}
                    className="form-input" placeholder="e.g. Mailchimp, Brevo, none" />
                </Field>

                <div className="border-t border-white/10 pt-6 mt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <Field label="Contact Person Name" required error={errors.contactName}>
                      <input type="text" value={form.contactName} onChange={e => set('contactName', e.target.value)}
                        className="form-input" placeholder="Full name" />
                    </Field>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Contact Email" required error={errors.contactEmail}>
                        <input type="email" value={form.contactEmail} onChange={e => set('contactEmail', e.target.value)}
                          className="form-input" placeholder="email@example.com" />
                      </Field>
                      <Field label="Contact Phone/WhatsApp" required error={errors.contactPhone}>
                        <input type="tel" value={form.contactPhone} onChange={e => set('contactPhone', e.target.value)}
                          className="form-input" placeholder="+234 ..." />
                      </Field>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Error message */}
            {submitError && (
              <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {submitError}
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
              {step > 0 ? (
                <button type="button" onClick={prev}
                  className="btn-outline text-sm">
                  Back
                </button>
              ) : (
                <Link href="/packages/customer-reactivation" className="text-sm text-neutral-600 hover:text-neutral-300 transition-colors">
                  &larr; Back to Package
                </Link>
              )}

              {step < 3 ? (
                <button type="button" onClick={next} className="btn-gold text-sm">
                  Continue
                </button>
              ) : (
                <button type="submit" disabled={submitting} className="btn-gold text-sm disabled:opacity-50">
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </main>
  )
}

/* Reusable field wrapper */
function Field({ label, required, error, children }: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-300 mb-1.5">
        {label}{required && <span className="text-accent-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}
