"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, Sparkles } from 'lucide-react'
import { content } from '@/app/content'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  const navLinks = content.nav.links
  const ctaText = content.nav.cta

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-nav shadow-lg shadow-black/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full ring-2 ring-[#D4940A]/40 shadow-lg shadow-[#D4940A]/20 transition-shadow duration-300 group-hover:shadow-[#D4940A]/40">
              <Image
                src="/images/logo-m4e.jpg"
                alt={content.nav.logoAlt}
                width={48}
                height={48}
                className="object-cover"
              />
            </div>
            <div className="relative flex items-center">
              {/* Large golden 4 - positioned absolutely behind the text */}
              <span
                className="absolute left-1/2 top-1/2 z-0 font-heading text-4xl font-bold text-[#D4940A] opacity-60 select-none pointer-events-none"
                style={{
                  transform: 'translate(-50%, -50%)',
                  lineHeight: 1,
                  top: '50%',
                  marginTop: '0px',
                }}
              >
                {content.nav.logoNumber}
              </span>
              {/* Text lines stacked on top of the 4 */}
              <div className="relative z-10 flex flex-col leading-tight">
                <span className="font-heading text-xs font-medium text-white tracking-wide">
                  {content.nav.logoLine1}
                </span>
                <span className="font-heading text-xs font-medium text-white tracking-wide">
                  {content.nav.logoLine2}
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.filter((link) => link.href !== '/scorecard').map((link) => {
              const isActive = pathname === link.href || (link.href.startsWith('/pricing') && pathname === '/pricing')
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                    isActive
                      ? 'text-[#D4940A]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full bg-gradient-to-r from-[#D4940A] to-[#E8B931]" />
                  )}
                </Link>
              )
            })}
            {/* Highlighted Scorecard Link */}
            <Link
              href="/scorecard"
              className={`relative ml-1 flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                pathname === '/scorecard'
                  ? 'border-[#D4940A] bg-[#D4940A]/20 text-[#D4940A]'
                  : 'border-[#D4940A]/40 bg-[#D4940A]/10 text-[#D4940A] hover:bg-[#D4940A]/20 hover:border-[#D4940A]/60'
              }`}
            >
              <Sparkles size={14} />
              {navLinks.find((l) => l.href === '/scorecard')?.label ?? 'Free Scorecard'}
            </Link>
            <Link
              href="/contact"
              className="ml-4 btn-gold text-sm !px-6 !py-2.5"
            >
              {ctaText}
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative z-50 p-2 text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <div
          className={`md:hidden fixed inset-0 bg-[#0F0F1A]/98 backdrop-blur-xl transition-all duration-500 ${
            isOpen
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none'
          }`}
          style={{ top: 0 }}
        >
          <div className="flex flex-col items-center justify-center h-full gap-6">
            {navLinks.filter((link) => link.href !== '/scorecard').map((link, i) => {
              const isActive = pathname === link.href || (link.href.startsWith('/pricing') && pathname === '/pricing')
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-2xl font-heading font-semibold transition-all duration-300 ${
                    isActive ? 'text-[#D4940A]' : 'text-white/80 hover:text-white'
                  }`}
                  style={{
                    transitionDelay: isOpen ? `${i * 75}ms` : '0ms',
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                  }}
                >
                  {link.label}
                </Link>
              )
            })}
            {/* Highlighted Scorecard Link - Mobile */}
            <Link
              href="/scorecard"
              className="flex items-center gap-2 rounded-full border border-[#D4940A]/40 bg-[#D4940A]/10 px-6 py-3 text-xl font-heading font-semibold text-[#D4940A] transition-all duration-300"
              style={{
                transitionDelay: isOpen ? '375ms' : '0ms',
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              <Sparkles size={18} />
              {navLinks.find((l) => l.href === '/scorecard')?.label ?? 'Free Scorecard'}
            </Link>
            <Link
              href="/contact"
              className="btn-gold mt-4 text-lg"
              style={{
                transitionDelay: isOpen ? '450ms' : '0ms',
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              {ctaText}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
