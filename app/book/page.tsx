"use client"

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const c = content.book

export default function BookPage() {
  const calInitialized = useRef(false)

  useEffect(() => {
    if (calInitialized.current) return
    calInitialized.current = true

    // Load Cal.com embed script
    const script = document.createElement('script')
    script.src = 'https://app.cal.com/embed/embed.js'
    script.async = true
    script.onload = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const CalGlobal = (window as any).Cal
      if (typeof CalGlobal !== 'undefined') {
        CalGlobal('init', { origin: 'https://cal.com' })
        CalGlobal('inline', {
          elementOrSelector: '#cal-booking-embed',
          calLink: c.calcomUsername,
          layout: 'month_view',
          config: {
            theme: 'light',
          },
        })
        CalGlobal('ui', {
          theme: 'light',
          styles: {
            branding: { brandColor: '#1e1b4b' },
          },
          hideEventTypeDetails: false,
          layout: 'month_view',
        })
      }
    }
    document.head.appendChild(script)

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])

  return (
    <>
      {/* ================================================================ */}
      {/* 1. HERO — Dark                                                   */}
      {/* ================================================================ */}
      <section className="section-dark pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-xs uppercase tracking-[3px] font-medium mb-6">
              {c.hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none font-heading text-white mb-6">
              {c.hero.headline}{' '}
              <span className="gradient-text-light">{c.hero.headlineHighlight}</span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-8">
              {c.hero.description}
            </p>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              {c.hero.trustBadges.map((badge, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 text-sm text-accent-400 font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. WHAT TO EXPECT — Light                                        */}
      {/* ================================================================ */}
      <section className="section-light py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-600 text-xs uppercase tracking-[3px] font-medium mb-4">
                {c.whatToExpect.sectionLabel}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-heading text-neutral-900">
                {c.whatToExpect.headline}{' '}
                <span className="text-primary-600">{c.whatToExpect.headlineHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {c.whatToExpect.cards.map((card, i) => (
              <ScrollReveal key={i}>
                <div className="group relative bg-white rounded-2xl border border-neutral-200/60 p-8 text-center transition-all duration-300 hover:shadow-premium hover:border-primary-200/60 hover:-translate-y-1">
                  <div className="text-4xl mb-5">{card.icon}</div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-3 font-heading">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    {card.description}
                  </p>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-300 group-hover:w-1/2 rounded-full" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. CAL.COM BOOKING EMBED — Light (continued)                     */}
      {/* ================================================================ */}
      <section className="section-light pb-16 md:pb-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-neutral-200/60 shadow-premium overflow-hidden">
              <div
                id="cal-booking-embed"
                style={{ width: '100%', minHeight: '700px', overflow: 'auto' }}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. CAN'T FIND A TIME? — Dark                                    */}
      {/* ================================================================ */}
      <section className="section-dark py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight font-heading text-white mb-10">
              {c.cantFindTime.headline}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
              {c.cantFindTime.options.map((option, i) => (
                <a
                  key={i}
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-neutral-700/50 bg-neutral-800/50 text-white transition-all duration-300 hover:border-accent-500/40 hover:bg-neutral-800 hover:shadow-lg hover:shadow-accent-500/5"
                >
                  {option.type === 'whatsapp' ? (
                    <svg className="w-5 h-5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-accent-400 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  )}
                  <span className="text-sm font-medium">{option.label}</span>
                </a>
              ))}
            </div>

            <p className="text-neutral-400 text-sm">
              {c.cantFindTime.contactFormText}{' '}
              <Link
                href={c.cantFindTime.contactFormHref}
                className="text-accent-400 hover:text-accent-300 font-medium underline underline-offset-4 transition-colors"
              >
                {c.cantFindTime.contactFormLink}
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. TRUST STRIP — Light                                           */}
      {/* ================================================================ */}
      <section className="section-light py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-neutral-600 text-sm uppercase tracking-[3px] font-medium mb-10">
              {c.trustStrip.headline}
            </p>
            <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
              {c.trustStrip.stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold font-heading text-primary-600 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-neutral-600 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
