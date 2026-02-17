import Services from '@/components/Services';
import CTA from '@/components/CTA';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | AI-Powered Marketing for Nigerian Businesses',
  description: 'Four-phase marketing system that delivers qualified leads in 60 days. Strategy, website, campaigns, and optimization. Pay per phase, no lock-in.',
};

const faqs = [
  {
    q: 'Do I have to commit to all 4 phases?',
    a: 'No. Each phase is standalone. You can stop after any phase and keep all deliverables. Most clients continue because the results speak for themselves.',
  },
  {
    q: 'What is the Unicorn model?',
    a: 'Zero upfront cost. We build and run your marketing system, and take a percentage of the revenue we generate. We only win when you win. Available for qualifying businesses.',
  },
  {
    q: 'How quickly will I see results?',
    a: 'Phase 1 delivers your strategy in 5-7 days. Phase 2 gives you a live website in 2-3 weeks. Phase 3 starts generating leads within 4-6 weeks of campaign launch.',
  },
  {
    q: 'Do you work with businesses outside Nigeria?',
    a: 'Our system works globally, but our deep expertise is in the Nigerian market. If you sell to Nigerian businesses or consumers, we are your best option.',
  },
  {
    q: 'What makes you different from other agencies?',
    a: 'Three things: (1) AI-powered speed means we deliver in weeks, not months. (2) Phased pricing means zero risk. (3) Revenue-first metrics mean we track pipeline, not vanity numbers.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-[#F8FAFC] to-white">
        <div className="container mx-auto px-6 text-center">
          <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">
            How We Work
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-[#0F172A] mt-3 mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            A System, Not a Gamble
          </h1>
          <p className="text-xl text-[#64748B] max-w-2xl mx-auto">
            Most agencies sell you a retainer and hope something works.
            We built a 4-phase system where you see results before you commit further.
          </p>
        </div>
      </section>
      <Services />

      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2
              className="text-3xl font-bold text-[#0F172A] mb-8 text-center"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-[#E2E8F0]">
                  <h3 className="text-lg font-semibold text-[#0F172A] mb-2">{faq.q}</h3>
                  <p className="text-[#64748B]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
