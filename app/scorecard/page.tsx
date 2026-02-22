"use client"

import { useState, useCallback, useMemo } from 'react'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { content } from '@/app/content'
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Share2, Clock, Sparkles } from 'lucide-react'

type Screen = 'hero' | 'questions' | 'leadCapture' | 'results'

interface LeadData {
  businessName: string
  yourName: string
  email: string
  phone: string
  industry: string
  city: string
}

export default function ScorecardPage() {
  const c = content.scorecard

  const [screen, setScreen] = useState<Screen>('hero')
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(Array(c.questions.length).fill(null))
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [transitioning, setTransitioning] = useState(false)
  const [leadData, setLeadData] = useState<LeadData>({
    businessName: '',
    yourName: '',
    email: '',
    phone: '',
    industry: '',
    city: '',
  })
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof LeadData, boolean>>>({})

  /* ── Computed values ── */
  const totalScore = useMemo(() => answers.reduce<number>((sum, a) => sum + (a ?? 0), 0), [answers])

  const categoryScores = useMemo(() => {
    const scores = [0, 0, 0, 0]
    c.questions.forEach((q, i) => {
      scores[q.category] += answers[i] ?? 0
    })
    return scores
  }, [answers, c.questions])

  const scoreRange = useMemo(
    () => c.results.ranges.find((r) => totalScore >= r.min && totalScore <= r.max) ?? c.results.ranges[3],
    [totalScore, c.results.ranges],
  )

  /* ── Handlers ── */
  const startQuiz = useCallback(() => {
    setScreen('questions')
    setCurrentQ(0)
  }, [])

  const selectOption = useCallback(
    (points: number, optIdx: number) => {
      if (transitioning) return
      setSelectedOption(optIdx)
      const next = [...answers]
      next[currentQ] = points
      setAnswers(next)

      setTransitioning(true)
      setTimeout(() => {
        if (currentQ < c.questions.length - 1) {
          setCurrentQ((p) => p + 1)
        } else {
          setScreen('leadCapture')
        }
        setSelectedOption(null)
        setTransitioning(false)
      }, 400)
    },
    [answers, currentQ, c.questions.length, transitioning],
  )

  const goBack = useCallback(() => {
    if (currentQ > 0) {
      setCurrentQ((p) => p - 1)
      setSelectedOption(null)
    } else {
      setScreen('hero')
    }
  }, [currentQ])

  const handleLeadChange = useCallback((field: keyof LeadData, value: string) => {
    setLeadData((prev) => ({ ...prev, [field]: value }))
    setFormErrors((prev) => ({ ...prev, [field]: false }))
  }, [])

  const submitLead = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const errors: Partial<Record<keyof LeadData, boolean>> = {}
      if (!leadData.businessName.trim()) errors.businessName = true
      if (!leadData.yourName.trim()) errors.yourName = true
      if (!leadData.email.trim() || !leadData.email.includes('@')) errors.email = true
      if (Object.keys(errors).length) {
        setFormErrors(errors)
        return
      }
      setScreen('results')
    },
    [leadData],
  )

  const retake = useCallback(() => {
    setAnswers(Array(c.questions.length).fill(null))
    setCurrentQ(0)
    setSelectedOption(null)
    setLeadData({ businessName: '', yourName: '', email: '', phone: '', industry: '', city: '' })
    setFormErrors({})
    setScreen('hero')
  }, [c.questions.length])

  /* ── Helpers ── */
  const colorMap: Record<string, string> = {
    green: '#22c55e',
    amber: '#f59e0b',
    orange: '#f97316',
    red: '#ef4444',
  }

  const getCategoryColor = (score: number) => {
    if (score >= 7) return colorMap.green
    if (score >= 5) return colorMap.amber
    if (score >= 3) return colorMap.orange
    return colorMap.red
  }

  const getCategoryLabel = (score: number) => {
    if (score >= 7) return c.results.categoryLabels.strong
    if (score >= 5) return c.results.categoryLabels.needsWork
    if (score >= 3) return c.results.categoryLabels.weak
    return c.results.categoryLabels.critical
  }

  const progressPct = ((currentQ + 1) / c.questions.length) * 100

  /* ── SVG circular progress ── */
  const CircularScore = ({ score, max, color }: { score: number; max: number; color: string }) => {
    const radius = 80
    const circumference = 2 * Math.PI * radius
    const pct = score / max
    const offset = circumference * (1 - pct)
    return (
      <div className="relative inline-flex items-center justify-center">
        <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90">
          <circle cx="100" cy="100" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-heading text-5xl font-bold text-white">{score}</span>
          <span className="text-sm text-white/60">out of {max}</span>
        </div>
      </div>
    )
  }

  /* ════════════════════════════════════════════════════════════════════════ */
  /*  SCREEN: HERO                                                          */
  /* ════════════════════════════════════════════════════════════════════════ */
  if (screen === 'hero') {
    return (
      <main className="min-h-screen">
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />
          {/* Decorative orbs */}
          <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-[#4F46E5]/20 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-[#9E46E5]/20 blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <ScrollReveal>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4940A]/30 bg-[#D4940A]/10 px-5 py-2 text-sm font-medium text-[#D4940A]">
                <Sparkles size={16} />
                {c.hero.badge}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="mt-6 font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                <span className="gradient-text">{c.hero.headline}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="mx-auto mt-6 max-w-xl text-lg text-white/70 sm:text-xl">
                {c.hero.subtitle}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <button
                onClick={startQuiz}
                className="btn-gold mt-10 text-lg !px-10 !py-4"
              >
                {c.hero.cta}
              </button>
              <p className="mt-4 flex items-center justify-center gap-2 text-sm text-white/50">
                <Clock size={14} />
                {c.hero.time}
              </p>
            </ScrollReveal>
          </div>
        </section>
      </main>
    )
  }

  /* ════════════════════════════════════════════════════════════════════════ */
  /*  SCREEN: QUESTIONS                                                     */
  /* ════════════════════════════════════════════════════════════════════════ */
  if (screen === 'questions') {
    const q = c.questions[currentQ]
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#faf9f6] to-white">
        {/* Progress bar */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
          <div className="mx-auto max-w-3xl px-6 py-4">
            <div className="flex items-center justify-between text-sm text-gray-500">
              <button
                onClick={goBack}
                className="flex items-center gap-1 text-gray-600 hover:text-[#4F46E5] transition-colors"
              >
                <ArrowLeft size={16} />
                Back
              </button>
              <span className="font-medium">
                {currentQ + 1} of {c.questions.length}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9E46E5] transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question content */}
        <div className="mx-auto max-w-3xl px-6 pt-28 pb-16">
          <div
            key={currentQ}
            className="animate-fadeIn"
          >
            <span className="mb-3 inline-block rounded-full bg-[#4F46E5]/10 px-4 py-1.5 text-sm font-medium text-[#4F46E5]">
              {c.categories[q.category]}
            </span>

            <h2 className="mt-4 font-heading text-2xl font-bold text-gray-900 sm:text-3xl">
              {q.question}
            </h2>

            <div className="mt-8 space-y-3">
              {q.options.map((opt, idx) => {
                const isSelected = selectedOption === idx
                const wasPreviouslySelected = answers[currentQ] === opt.points && selectedOption === null
                return (
                  <button
                    key={idx}
                    onClick={() => selectOption(opt.points, idx)}
                    disabled={transitioning}
                    className={`group w-full rounded-2xl border-2 p-5 text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-[#4F46E5] bg-[#4F46E5]/5 shadow-lg shadow-[#4F46E5]/10'
                        : wasPreviouslySelected
                        ? 'border-[#4F46E5]/30 bg-[#4F46E5]/5'
                        : 'border-gray-200 bg-white hover:border-[#4F46E5]/40 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                          isSelected
                            ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                            : wasPreviouslySelected
                            ? 'border-[#4F46E5] bg-[#4F46E5]/20 text-[#4F46E5]'
                            : 'border-gray-300 text-gray-400 group-hover:border-[#4F46E5]/40'
                        }`}
                      >
                        {isSelected || wasPreviouslySelected ? (
                          <CheckCircle2 size={18} />
                        ) : (
                          <span className="text-sm font-medium">{String.fromCharCode(65 + idx)}</span>
                        )}
                      </div>
                      <span
                        className={`text-base font-medium transition-colors ${
                          isSelected || wasPreviouslySelected ? 'text-[#4F46E5]' : 'text-gray-700'
                        }`}
                      >
                        {opt.text}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateX(20px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 0.4s ease-out;
          }
        `}</style>
      </main>
    )
  }

  /* ════════════════════════════════════════════════════════════════════════ */
  /*  SCREEN: LEAD CAPTURE                                                  */
  /* ════════════════════════════════════════════════════════════════════════ */
  if (screen === 'leadCapture') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#faf9f6] to-white">
        <div className="mx-auto max-w-xl px-6 pt-32 pb-16">
          <ScrollReveal>
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#4F46E5] to-[#9E46E5]">
                <CheckCircle2 size={32} className="text-white" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
                {c.leadCapture.headline}
              </h2>
              <p className="mt-3 text-lg text-gray-600">
                {c.leadCapture.subtitle}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <form onSubmit={submitLead} className="mt-10 space-y-5">
              {/* Business Name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {c.leadCapture.fields.businessName}
                </label>
                <input
                  type="text"
                  value={leadData.businessName}
                  onChange={(e) => handleLeadChange('businessName', e.target.value)}
                  className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-gray-900 outline-none transition-all focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 ${
                    formErrors.businessName ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
              </div>

              {/* Your Name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {c.leadCapture.fields.yourName}
                </label>
                <input
                  type="text"
                  value={leadData.yourName}
                  onChange={(e) => handleLeadChange('yourName', e.target.value)}
                  className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-gray-900 outline-none transition-all focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 ${
                    formErrors.yourName ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {c.leadCapture.fields.email}
                </label>
                <input
                  type="email"
                  value={leadData.email}
                  onChange={(e) => handleLeadChange('email', e.target.value)}
                  className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-gray-900 outline-none transition-all focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 ${
                    formErrors.email ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {c.leadCapture.fields.phone}
                </label>
                <input
                  type="tel"
                  value={leadData.phone}
                  onChange={(e) => handleLeadChange('phone', e.target.value)}
                  className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition-all focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20"
                />
              </div>

              {/* Industry & City row */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    {c.leadCapture.fields.industry}
                  </label>
                  <select
                    value={leadData.industry}
                    onChange={(e) => handleLeadChange('industry', e.target.value)}
                    className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition-all focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20"
                  >
                    <option value="">Select...</option>
                    {c.leadCapture.industryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    {c.leadCapture.fields.city}
                  </label>
                  <select
                    value={leadData.city}
                    onChange={(e) => handleLeadChange('city', e.target.value)}
                    className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition-all focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20"
                  >
                    <option value="">Select...</option>
                    {c.leadCapture.cityOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-gold w-full !py-4 text-lg">
                {c.leadCapture.cta}
              </button>

              <p className="text-center text-sm text-gray-500">
                {c.leadCapture.privacy}
              </p>
            </form>
          </ScrollReveal>
        </div>
      </main>
    )
  }

  /* ════════════════════════════════════════════════════════════════════════ */
  /*  SCREEN: RESULTS                                                       */
  /* ════════════════════════════════════════════════════════════════════════ */
  const rangeColor = colorMap[scoreRange.color] ?? colorMap.amber

  return (
    <main className="min-h-screen">
      {/* ── Score Header ── */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal>
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-white/50">
              {leadData.businessName}
            </p>
            <CircularScore score={totalScore} max={36} color={rangeColor} />
            <div className="mt-6">
              <span
                className="inline-block rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wider"
                style={{ backgroundColor: `${rangeColor}20`, color: rangeColor }}
              >
                {scoreRange.label}
              </span>
            </div>
            <h1 className="mt-6 font-heading text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              {scoreRange.headline}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
              {scoreRange.message}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Category Breakdown ── */}
      <section className="bg-gradient-to-b from-[#faf9f6] to-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <h2 className="mb-10 text-center font-heading text-2xl font-bold text-gray-900">
              Your Score Breakdown
            </h2>
          </ScrollReveal>

          <div className="space-y-6">
            {c.categories.map((cat, i) => {
              const score = categoryScores[i]
              const barColor = getCategoryColor(score)
              const label = getCategoryLabel(score)
              const pct = (score / 9) * 100
              return (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-heading text-base font-semibold text-gray-900">{cat}</h3>
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded-full px-3 py-0.5 text-xs font-bold uppercase"
                          style={{ backgroundColor: `${barColor}20`, color: barColor }}
                        >
                          {label}
                        </span>
                        <span className="text-sm font-bold text-gray-700">{score}/9</span>
                      </div>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${pct}%`, backgroundColor: barColor }}
                      />
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Recommendations ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <h2 className="mb-10 text-center font-heading text-2xl font-bold text-gray-900">
              What to Focus on First
            </h2>
          </ScrollReveal>

          <div className="space-y-4">
            {scoreRange.recommendations.map((rec, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="flex gap-4 rounded-2xl border border-gray-100 bg-gradient-to-r from-[#4F46E5]/5 to-transparent p-5 shadow-sm">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-sm font-bold text-white">
                    {i + 1}
                  </div>
                  <p className="text-base font-medium text-gray-800">{rec}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="relative overflow-hidden py-16 lg:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F1A] via-[#1a1a2e] to-[#0F0F1A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/10 via-transparent to-[#9E46E5]/10" />

        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
          <ScrollReveal>
            <p className="mb-6 text-lg text-white/80">{scoreRange.cta}</p>
            <Link href={c.results.ctaLink} className="btn-gold text-lg !px-10 !py-4">
              {c.results.ctaButton}
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <button
                onClick={retake}
                className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
              >
                <RotateCcw size={16} />
                {c.results.retake}
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
