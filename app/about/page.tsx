import CTA from '@/components/CTA';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | AI-Powered Marketing Agency',
  description: 'We built an AI-powered marketing system because Nigerian businesses deserve better than agencies that deliver impressions instead of revenue.',
};

const values = [
  {
    title: 'Results Over Reports',
    desc: 'We measure success by your pipeline, not our slide decks. If it does not generate revenue, we kill it.',
  },
  {
    title: 'Transparency Over Trust-Me',
    desc: 'You see every number, every decision, every result. We earn trust through delivery, not promises.',
  },
  {
    title: 'Speed Over Perfection',
    desc: 'AI lets us move fast. We launch, measure, and optimize rather than spending months planning the perfect campaign.',
  },
  {
    title: 'Nigerian Context Over Global Templates',
    desc: 'We build strategies for how Nigerian businesses actually buy, not how Silicon Valley thinks they should.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-[#F8FAFC] to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">
              Our Story
            </span>
            <h1
              className="text-4xl md:text-6xl font-bold text-[#0F172A] mt-3 mb-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              We Got Tired of Bad Marketing
            </h1>
            <p className="text-xl text-[#64748B]">So we built something better.</p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-xl text-[#1E293B] leading-relaxed">
              We watched Nigerian businesses pour money into agencies that delivered
              beautiful reports full of impressions, reach, and engagement rates.
              Numbers that looked great in presentations but never translated to revenue.
            </p>
            <p className="text-xl text-[#1E293B] leading-relaxed">
              Meanwhile, the phone was not ringing. The pipeline was empty. And the
              agency was asking for another 3-month commitment.
            </p>
            <p className="text-xl text-[#1E293B] leading-relaxed">
              We knew there had to be a better way. So we built one.
            </p>
            <p className="text-xl text-[#1E293B] leading-relaxed">
              Our system combines AI-powered research and content generation with
              human strategic oversight. We move at machine speed but think with
              human insight. And we structured our pricing so you never have to
              gamble on an agency again.
            </p>
            <p className="text-xl font-semibold text-[#0F172A] leading-relaxed">
              Start small. See results. Then decide. That is how trust should work.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6">
          <h2
            className="text-3xl md:text-4xl font-bold text-[#0F172A] text-center mb-12"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            What We Believe
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-[#E2E8F0]">
                <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center mb-4">
                  <span className="text-[#3B82F6] font-bold">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{v.title}</h3>
                <p className="text-[#64748B] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
