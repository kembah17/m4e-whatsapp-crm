'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-xl bg-white/80 border-b border-neutral-200/60 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container-premium">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-heading font-bold text-lg">M</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-heading font-bold text-lg leading-tight tracking-tight transition-colors ${
                scrolled ? 'text-primary-950' : 'text-white'
              }`}>
                Marketing4Effect
              </span>
              <span className={`text-[10px] uppercase tracking-[0.15em] font-medium transition-colors ${
                scrolled ? 'text-accent-500' : 'text-accent-400'
              }`}>
                M4E
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  scrolled
                    ? 'text-neutral-600 hover:text-primary-950 hover:bg-neutral-100'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full font-medium bg-accent-500 hover:bg-accent-600 text-primary-950 transition-all duration-200 text-sm px-6 py-2.5 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  mobileOpen
                    ? `rotate-45 translate-y-2 ${scrolled ? 'bg-primary-950' : 'bg-white'}`
                    : scrolled ? 'bg-primary-950' : 'bg-white'
                }`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  mobileOpen ? 'opacity-0' : scrolled ? 'bg-primary-950' : 'bg-white'
                }`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  mobileOpen
                    ? `-rotate-45 -translate-y-2 ${scrolled ? 'bg-primary-950' : 'bg-white'}`
                    : scrolled ? 'bg-primary-950' : 'bg-white'
                }`}
              />
            </div>
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="backdrop-blur-xl bg-white/95 border-t border-neutral-200/60 px-6 py-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-neutral-700 hover:text-primary-950 hover:bg-neutral-50 font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block text-center rounded-full font-medium bg-accent-500 hover:bg-accent-600 text-primary-950 transition-all duration-200 px-6 py-3"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
