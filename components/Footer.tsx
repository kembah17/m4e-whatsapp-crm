import Link from "next/link";

const footerLinks = {
  services: [
    { href: "/services#phase-1", label: "Positioning Strategy" },
    { href: "/services#phase-2", label: "Conversion Assets" },
    { href: "/services#phase-3", label: "Pipeline Activation" },
    { href: "/services#phase-4", label: "Optimize & Scale" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/pricing", label: "Pricing" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/contact", label: "Contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-[#94A3B8] py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#F59E0B] flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Agency</span>
            </div>
            <p className="text-[#64748B] max-w-sm mb-6">
              AI-powered marketing systems for ambitious Nigerian businesses.
              We make the people who need you, know you.
            </p>
            <Link href="/contact" className="inline-block px-6 py-3 rounded-lg text-sm font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#D97706] transition-colors">
              Start Your Growth
            </Link>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors text-sm">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors text-sm">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1E293B] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Agency. All rights reserved.
          </p>
          <p className="text-sm">
            Powered by AI. Driven by results.
          </p>
        </div>
      </div>
    </footer>
  );
}
