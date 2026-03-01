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
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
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
      </div>
    </footer>
  )
}
