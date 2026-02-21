import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { content } from '@/app/content'

export default function Footer() {
  const c = content.footer

  return (
    <footer className="relative bg-[#0F0F1A] text-white overflow-hidden">
      {/* Gradient accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#4F46E5] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#D4940A] to-[#E8B931]" />
              <span className="font-heading text-xl font-bold">
                Marketing<span className="text-[#D4940A]">4</span>Effect
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              {c.tagline}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#D4940A] mb-6">
              {c.servicesHeading}
            </h4>
            <ul className="space-y-3">
              {c.serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#D4940A] mb-6">
              {c.companyHeading}
            </h4>
            <ul className="space-y-3">
              {c.companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#D4940A] mb-6">
              {c.contactHeading}
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={c.email.href}
                  className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors duration-300"
                >
                  <Mail size={16} className="text-[#4F46E5] flex-shrink-0" />
                  {c.email.value}
                </a>
              </li>
              <li>
                <a
                  href={c.phone.href}
                  className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors duration-300"
                >
                  <Phone size={16} className="text-[#4F46E5] flex-shrink-0" />
                  {c.phone.value}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-white/50">
                  <MapPin size={16} className="text-[#4F46E5] flex-shrink-0 mt-0.5" />
                  {c.location}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} {c.copyright}
          </p>
          <div className="flex items-center gap-6">
            {c.legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-[#4F46E5]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
    </footer>
  )
}
