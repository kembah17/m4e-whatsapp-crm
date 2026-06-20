"use client"

import { useEffect } from 'react'
import Link from 'next/link'
import { content } from '@/app/content'
import ScrollReveal from '@/components/ScrollReveal'

const c = content.book

export default function BookPage() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <>
      {/* ================================================================ */}
      {/* HERO — Dark                                                      */}
      {/* ================================================================ */}
      <section className="section-dark pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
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
      {/* CALENDLY EMBED — Light                                           */}
      {/* ================================================================ */}
      <section className="section-light py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-neutral-200/60 shadow-premium overflow-hidden">
              <div
                className="calendly-inline-widget"
                data-url={c.calendlyUrl}
                style={{ minWidth: '320px', height: '700px' }}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FALLBACK LINK                                                    */}
      {/* ================================================================ */}
      <section className="section-light pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-neutral-500 text-base">
              {c.fallback.text}{' '}
              <Link
                href={c.fallback.linkHref}
                className="text-primary-500 hover:text-primary-600 font-medium underline underline-offset-4 transition-colors"
              >
                {c.fallback.linkText}
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
