"use client"

import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

export default function FAQAccordion({ items, isDark = true }: { items: readonly FAQItem[]; isDark?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div
            key={i}
            className={`rounded-2xl overflow-hidden transition-all duration-300 ${
              isDark
                ? 'bg-white/5 border border-white/10 hover:border-white/20'
                : 'bg-white border border-neutral-200/60 shadow-sm hover:shadow-md'
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                isDark ? 'text-white' : 'text-neutral-900'
              }`}
            >
              <span className="text-base md:text-lg font-semibold pr-4">{item.question}</span>
              <svg
                className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                } ${isDark ? 'text-accent-500' : 'text-primary-500'}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className={`px-6 pb-6 ${
                isDark ? 'text-neutral-400' : 'text-neutral-600'
              }`}>
                <p className="text-base leading-relaxed">{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
