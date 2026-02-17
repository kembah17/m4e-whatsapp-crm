import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Studies | Real Results for Nigerian Businesses',
  description: 'See how our AI-powered marketing system delivers qualified leads and revenue growth for Nigerian businesses.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-[#F8FAFC] to-white">
        <div className="container mx-auto px-6 text-center">
          <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">Case Studies</span>
          <h1 className="text-4xl md:text-6xl font-bold text-[#0F172A] mt-3 mb-6" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Results Speak Louder
          </h1>
          <p className="text-xl text-[#64748B] max-w-2xl mx-auto">
            We are building our first case studies right now. Be one of our founding clients and get featured here.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-[#F8FAFC] rounded-2xl p-12 border border-[#E2E8F0]">
              <span className="text-6xl block mb-6">🚀</span>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-4">Be Our First Success Story</h2>
              <p className="text-[#64748B] mb-8 text-lg">
                We are transparent: we are new. But our system is proven. Our founding clients get premium service
                at introductory rates, and their results become the proof that grows our business.
              </p>
              <div className="bg-white rounded-xl p-6 border border-[#E2E8F0] text-left mb-8">
                <h3 className="font-semibold text-[#0F172A] mb-3">Founding Client Benefits</h3>
                <ul className="space-y-2 text-sm text-[#64748B]">
                  <li>✓ Priority attention and direct access to leadership</li>
                  <li>✓ Introductory pricing locked for 12 months</li>
                  <li>✓ Featured case study with your approval</li>
                  <li>✓ Input on system improvements</li>
                </ul>
              </div>
              <Link href="/contact" className="inline-block px-8 py-4 rounded-lg text-lg font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#D97706] transition-colors shadow-lg shadow-[#F59E0B]/25">
                Become a Founding Client
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
