'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { content } from '@/app/content'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-nav shadow-lg py-2'
            : 'glass-nav py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 overflow-hidden transition-all duration-300">
              <Image
                src="/images/logo-m4e.jpg"
                alt={content.nav.logoAlt}
                fill
                className="object-cover"
                sizes="40px"
                priority
              />
            </div>
            <div className="relative leading-none">
              <span className="block text-sm font-heading font-bold text-white tracking-wide">
                {content.nav.logoLine1}
              </span>
              <span className="block text-sm font-heading font-bold text-white tracking-wide">
                {content.nav.logoLine2}
              </span>
              <span className="absolute -left-1 top-1/2 -translate-y-1/2 text-2xl font-heading font-black text-accent-500/20 pointer-events-none">
                {content.nav.logoNumber}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {content.nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href
                    ? 'text-accent-500'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/audit"
              className="px-6 py-2.5 bg-accent-500 text-white rounded-full text-sm font-semibold text-center hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/25 transition-all duration-300"
            >
              {content.nav.cta}
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center z-[60]"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Panel — OUTSIDE header to escape its stacking context */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-[9999]"
          aria-modal="true"
          role="dialog"
        >
          {/* Backdrop overlay */}
          <div
            className="absolute inset-0 bg-[#0B0E1F]/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Slide-in panel */}
          <div className="absolute right-0 top-0 h-full w-72 bg-[#1B1F3B] border-l border-accent-500/30 shadow-[0_0_60px_rgba(0,0,0,0.8)] animate-slide-in-right">
            {/* Close button at top of panel */}
            <div className="flex justify-end pt-5 pr-5">
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="pt-4 px-6 flex flex-col gap-2">
              {content.nav.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-3 px-4 rounded-xl text-base font-medium transition-colors ${
                    pathname === link.href
                      ? 'text-accent-500 bg-accent-500/10'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-white/10">
                <Link
                  href="/audit"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center px-6 py-3 bg-accent-500 text-white rounded-full text-sm font-semibold hover:shadow-lg transition-all duration-300"
                >
                  {content.nav.cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
