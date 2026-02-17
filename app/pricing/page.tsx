import Link from 'next/link';
import CTA from '@/components/CTA';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing | Transparent, Phased Marketing Investment',
  description: 'Start with N1.1M for a complete revenue strategy. Each phase delivers standalone value. No lock-in contracts.',
};

const tiers = [
  {
    name: "Phase 1", title: "Positioning & Strategy",
    price: "1.1M", duration: "5-7 days",
    desc: "Complete revenue strategy with ICP, competitive analysis, and channel recommendation.",
    features: ["Revenue Strategy Brief", "Ideal Customer Profile", "Competitive Analysis", "Channel Recommendation", "Client Progress Report"],
    highlight: false, color: "#3B82F6",
  },
  {
    name: "Phase 2", title: "Authority & Assets",
    price: "2.5M", duration: "2-3 weeks",
    desc: "Conversion-optimized website, messaging framework, and lead capture system.",
    features: ["Everything in Phase 1", "Messaging Framework", "Conversion Website", "Lead Capture System", "Analytics Setup", "Client Intake Form"],
    highlight: true, color: "#F59E0B",
  },
  {
    name: "Phase 3", title: "Pipeline Activation",
    price: "3.8M", duration: "4-6 weeks",
    desc: "Launch targeted campaigns and start filling your pipeline with qualified leads.",
    features: ["Everything in Phase 1-2", "Campaign Launch", "Content Calendar", "LinkedIn Outreach", "Lead Nurture Sequence", "Weekly Optimization"],
    highlight: false, color: "#10B981",
  },
];

const phase4Features = [
  "Monthly Performance Report", "A/B Testing & Optimization",
  "Pipeline Monitoring", "Revenue Attribution",
  "Content Refresh", "Competitive Monitoring",
  "Satisfaction Reviews", "Strategy Adjustments",
];

export default function PricingPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-[#F8FAFC] to-white">
        <div className="container mx-auto px-6 text-center">
          <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">Pricing</span>
          <h1 className="text-4xl md:text-6xl font-bold text-[#0F172A] mt-3 mb-6" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Invest in Results, Not Promises
          </h1>
          <p className="text-xl text-[#64748B] max-w-2xl mx-auto">
            Each phase delivers standalone value. Pay as you go. See results before you commit further.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map((tier, i) => (
              <div key={i} className={`rounded-2xl p-8 border-2 ${tier.highlight ? "border-[#F59E0B] shadow-xl shadow-[#F59E0B]/10 relative" : "border-[#E2E8F0]"}`}>
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-semibold text-[#0F172A] bg-[#F59E0B]">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: tier.color }}>{tier.name}</span>
                  <h3 className="text-xl font-bold text-[#0F172A] mt-1">{tier.title}</h3>
                </div>
                <div className="mb-6">
                  <span className="text-sm text-[#64748B]">₦</span>
                  <span className="text-4xl font-bold text-[#0F172A]" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{tier.price}</span>
                  <span className="text-[#64748B] ml-2">{tier.duration}</span>
                </div>
                <p className="text-[#64748B] mb-6">{tier.desc}</p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-[#1E293B]">
                      <span className="text-[#10B981] mt-0.5">✓</span>{f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={`block text-center px-6 py-3 rounded-lg font-semibold transition-colors ${tier.highlight ? "bg-[#F59E0B] text-[#0F172A] hover:bg-[#D97706]" : "bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]"}`}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-16 text-center">
            <div className="bg-gradient-to-r from-[#0F172A] to-[#1E40AF] rounded-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                The Unicorn Model
              </h3>
              <p className="text-[#CBD5E1] text-lg mb-6">
                Zero upfront cost. We build and run your entire marketing system.
                We take a percentage of the revenue we generate. We only win when you win.
              </p>
              <Link href="/contact" className="inline-block px-8 py-4 rounded-lg text-lg font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#D97706] transition-colors">
                Apply for Unicorn Model
              </Link>
              <p className="text-sm text-[#94A3B8] mt-3">Available for qualifying businesses with proven product-market fit</p>
            </div>
          </div>

          <div className="max-w-3xl mx-auto mt-16">
            <h3 className="text-2xl font-bold text-[#0F172A] text-center mb-8" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Ongoing: Phase 4 Retainer
            </h3>
            <div className="bg-white rounded-2xl p-8 border border-[#E2E8F0]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="text-xl font-bold text-[#0F172A]">Optimize & Scale</h4>
                  <p className="text-[#64748B]">Monthly optimization and growth</p>
                </div>
                <div className="text-right">
                  <span className="text-sm text-[#64748B]">₦</span>
                  <span className="text-3xl font-bold text-[#0F172A]" style={{ fontFamily: "Space Grotesk, sans-serif" }}>2.8M</span>
                  <span className="text-[#64748B]">/month</span>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {phase4Features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-[#1E293B]">
                    <span className="text-[#10B981]">✓</span>{f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
