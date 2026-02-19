import Link from 'next/link'

const footerLinks = {
  services: [
    { href: '/services', label: 'Know Your Market' },
    { href: '/services', label: 'Build Your Presence' },
    { href: '/services', label: 'Get Customers' },
    { href: '/services', label: 'Grow Every Month' },
  ],
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/contact', label: 'Contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300">
      {/* Gold accent line at top */}
      <div className="h-1 bg-gradient-to-r from-accent-700 via-accent-500 to-accent-700" />
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="font-heading text-xl font-bold text-white">
              Marketing<span className="text-accent-400">4</span>Effect
            </Link>
            <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
              We make businesses that need you, know you. Simple, effective, measurable online marketing that scales.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-accent-400 uppercase tracking-wider mb-4">Our Process</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-accent-400 uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-accent-400 uppercase tracking-wider mb-4">Get In Touch</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>Lagos, Nigeria</li>
              <li>
                <a href="mailto:hello@marketing4effect.com" className="hover:text-accent-400 transition-colors duration-200">
                  hello@marketing4effect.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-neutral-800 text-center text-sm text-neutral-500">
          &copy; {new Date().getFullYear()} Marketing4Effect. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
