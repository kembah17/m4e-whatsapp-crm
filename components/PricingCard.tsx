"use client"

import { useState } from 'react'
import Link from 'next/link'

interface PricingCardProps {
  tier: {
    phase: string
    title: string
    price: string
    description: string
    features: readonly string[]
    expandedFeatures?: readonly string[]
    popular: boolean
    popularLabel?: string
    cta: string
  }
}

export default function PricingCard({ tier }: PricingCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className={`relative rounded-2xl p-8 h-full flex flex-col transition-all duration-500 ${
        tier.popular
          ? 'bg-white border-2 border-primary-500 shadow-xl shadow-primary-500/10 md:-translate-y-4'
          : 'bg-white border border-neutral-200/60 shadow-premium hover:-translate-y-1 hover:shadow-xl hover:border-primary-200'
      }`}
    >
      {/* Popular badge */}
      {tier.popular && tier.popularLabel && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500 text-white text-xs font-semibold uppercase tracking-wider">
            {tier.popularLabel}
          </span>
        </div>
      )}

      {/* Phase label */}
      <span className="text-xs uppercase tracking-[3px] font-medium text-accent-700 mb-2 block">
        {tier.phase}
      </span>

      {/* Title */}
      <h3 className="text-xl md:text-2xl font-semibold font-heading mb-4">
        {tier.title}
      </h3>

      {/* Price */}
      <div className="mb-4">
        <span className="text-3xl md:text-4xl font-bold font-heading text-neutral-900">
          {tier.price}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-neutral-600 mb-8">
        {tier.description}
      </p>

      {/* Features */}
      <ul className="space-y-3 mb-4 flex-1">
        {tier.features.map((feature, j) => (
          <li key={j} className="flex items-start gap-3">
            <svg className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <span className="text-sm text-neutral-600">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Expanded deliverables */}
      {tier.expandedFeatures && tier.expandedFeatures.length > 0 && (
        <>
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              expanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="border-t border-neutral-100 pt-4 mb-4">
              <ul className="space-y-3">
                {tier.expandedFeatures.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className="text-sm text-neutral-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs font-medium text-accent-700 hover:text-accent-600 transition-colors duration-200 mb-6 cursor-pointer"
          >
            {expanded ? 'Hide deliverables ▲' : 'See full deliverables ▼'}
          </button>
        </>
      )}

      {/* CTA */}
      <Link
        href="/book"
        className={`block w-full text-center rounded-full py-3.5 font-semibold text-sm transition-all duration-300 mt-auto ${
          tier.popular
            ? 'btn-gold'
            : 'border border-neutral-300 text-neutral-700 hover:bg-neutral-100 hover:-translate-y-0.5'
        }`}
      >
        {tier.cta}
      </Link>
    </div>
  )
}
