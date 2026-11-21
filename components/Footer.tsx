import Link from 'next/link'
import { content } from '@/app/content'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-neutral-900 text-neutral-400 relative overflow-hidden">
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-16 pb-8">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-heading text-xl font-bold text-white mb-3">
              {content.footer.brandName}
            </h3>
            <p className="text-sm leading-relaxed max-w-xs">
              {content.footer.tagline}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-5">
              {content.footer.servicesHeading}
            </h4>
            <ul className="space-y-3">
              {content.footer.serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-5">
              {content.footer.companyHeading}
            </h4>
            <ul className="space-y-3">
              {content.footer.companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-5">
              {content.footer.contactHeading}
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={content.footer.email.href}
                  className="text-sm hover:text-white transition-colors duration-200"
                >
                  {content.footer.email.value}
                </a>
              </li>
              <li>
                <a
                  href={content.footer.phone.href}
                  className="text-sm hover:text-white transition-colors duration-200"
                >
                  {content.footer.phone.value}
                </a>
              </li>
              <li>
                <span className="text-sm">{content.footer.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-neutral-500">
              &copy; {currentYear} {content.footer.copyright}
            </p>
            <div className="flex items-center gap-6">
              {content.footer.legalLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          {/* NDPR Compliance Statement */}
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[11px] text-neutral-600 leading-relaxed max-w-2xl">
              Your data is protected under the Nigeria Data Protection Regulation (NDPR) and the Nigeria Data Protection Act 2023. We collect only what we need, store it securely, and never sell your information.{' '}
              <Link href="/privacy" className="text-neutral-500 hover:text-neutral-300 underline underline-offset-2 transition-colors">
                Read our full Privacy Policy
              </Link>
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              <svg className="w-3.5 h-3.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
              </svg>
              <span className="text-[11px] text-neutral-500">NDPR Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
