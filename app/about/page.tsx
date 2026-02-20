import ScrollReveal from '@/components/ScrollReveal';
import Link from 'next/link';

const values = [
  {
    icon: (
      <svg className="w-7 h-7 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Plain English Only',
    desc: 'We banned jargon from our office. If we cannot explain it simply, we do not say it. Every report, every email, every conversation is in language you actually understand.',
  },
  {
    icon: (
      <svg className="w-7 h-7 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: 'Numbers, Not Promises',
    desc: 'We do not promise you the moon. We show you the numbers. How many people visited your site, how many called you, how much each new customer cost. Real data, real results.',
  },
  {
    icon: (
      <svg className="w-7 h-7 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: 'Your Business First',
    desc: 'We do not sell you things you do not need. If something will not help your business grow, we will tell you. Even if it means we earn less. Your trust matters more than any invoice.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[128px]" />
        </div>
        <div className="container-premium relative z-10">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4">
            About Us
          </span>
          <h1 className="font-heading font-bold text-white text-5xl md:text-6xl tracking-tighter leading-[1.05] mb-6 max-w-3xl">
            Marketing That{' '}
            <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
              Makes Sense
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-neutral-300 leading-relaxed max-w-2xl">
            We started Marketing4Effect because we were tired of seeing good businesses waste money on marketing they did not understand.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container-premium">
          <ScrollReveal>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="section-label">Our Story</span>
                <h2 className="section-title">We Built This for Business Owners Like You</h2>
                <div className="space-y-5 text-neutral-600 leading-relaxed text-lg">
                  <p>
                    Every week, we met business owners who were spending thousands on marketing but could not tell you if it was working. They had agencies sending them reports full of numbers that meant nothing. Impressions, reach, engagement rates. But no answer to the only question that matters: how many new customers did I get?
                  </p>
                  <p>
                    So we built Marketing4Effect around one simple idea: every naira you spend on marketing should bring you a customer. If it does not, we change the plan until it does.
                  </p>
                  <p>
                    We work with Nigerian businesses doing between two and twenty million dollars in revenue. Companies that are past the startup phase but have not yet cracked the code on getting a steady flow of new customers from the internet.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-10 lg:p-12">
                  <div className="space-y-8">
                    <div>
                      <div className="text-4xl font-heading font-bold text-primary-500 mb-1">60+</div>
                      <div className="text-neutral-600">Businesses transformed</div>
                    </div>
                    <div className="border-t border-neutral-200/60" />
                    <div>
                      <div className="text-4xl font-heading font-bold text-primary-500 mb-1">3</div>
                      <div className="text-neutral-600">Cities across Nigeria</div>
                    </div>
                    <div className="border-t border-neutral-200/60" />
                    <div>
                      <div className="text-4xl font-heading font-bold text-primary-500 mb-1">94%</div>
                      <div className="text-neutral-600">Client retention rate</div>
                    </div>
                    <div className="border-t border-neutral-200/60" />
                    <div>
                      <div className="text-4xl font-heading font-bold text-accent-500 mb-1">60 days</div>
                      <div className="text-neutral-600">Average time to first new customer</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <div className="container-premium">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="section-label">Our Values</span>
              <h2 className="section-title">What We Stand For</h2>
              <p className="section-subtitle mx-auto">
                Three principles that guide every decision we make and every campaign we run.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v) => (
              <ScrollReveal key={v.title}>
                <div className="card-premium p-8 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-accent-50 flex items-center justify-center mb-6">
                    {v.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-3">{v.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Nigeria */}
      <section className="py-24 lg:py-32 bg-primary-950">
        <div className="container-premium">
          <ScrollReveal>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4 block">
                  Why Nigeria
                </span>
                <h2 className="font-heading font-bold text-white text-4xl lg:text-5xl tracking-tight mb-6">
                  Built for Nigerian Businesses
                </h2>
                <div className="space-y-5 text-neutral-300 leading-relaxed text-lg">
                  <p>
                    Nigeria has the largest economy in Africa and one of the fastest-growing internet populations in the world. But most marketing agencies here are either copying what works in America or selling services that do not fit the Nigerian market.
                  </p>
                  <p>
                    We understand how Nigerian businesses work. We know that your customers might search on Google but close the deal on WhatsApp. We know that trust matters more here than anywhere else. And we know that you need to see results before you believe in the process.
                  </p>
                  <p>
                    That is why we built our entire system around measurable results. Not vanity metrics. Not pretty reports. Actual new customers walking through your door.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { city: 'Lagos', desc: 'Our headquarters and the commercial heart of Nigeria' },
                  { city: 'Abuja', desc: 'Serving businesses in the capital and surrounding regions' },
                  { city: 'Port Harcourt', desc: 'Supporting the oil and gas capital and the South-South' },
                  { city: 'Nationwide', desc: 'Digital marketing works everywhere. So do we.' },
                ].map((loc) => (
                  <div key={loc.city} className="bg-primary-900/50 border border-neutral-700/30 rounded-2xl p-6">
                    <h4 className="font-heading font-bold text-white text-lg mb-2">{loc.city}</h4>
                    <p className="text-neutral-400 text-sm leading-relaxed">{loc.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Founder */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container-premium">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <span className="section-label">Leadership</span>
              <h2 className="section-title">The Team Behind M4E</h2>
              <div className="mt-10">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 mx-auto mb-6 flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-3xl">M4E</span>
                </div>
                <h3 className="font-heading font-bold text-neutral-900 text-2xl mb-2">Marketing4Effect Team</h3>
                <p className="text-accent-500 font-medium mb-6">Lagos, Nigeria</p>
                <p className="text-neutral-600 leading-relaxed text-lg max-w-2xl mx-auto">
                  Our team combines deep marketing expertise with genuine understanding of the Nigerian business landscape. We have worked with businesses across manufacturing, professional services, real estate, logistics, and technology. Every team member shares one obsession: getting you more customers.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[128px]" />
        <div className="container-premium relative z-10 text-center">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4 block">
              Let Us Talk
            </span>
            <h2 className="font-heading font-bold text-white text-4xl lg:text-5xl tracking-tight mb-6 max-w-2xl mx-auto">
              Ready to See What We Can Do for Your Business?
            </h2>
            <p className="text-lg text-neutral-300 leading-relaxed max-w-xl mx-auto mb-10">
              Book a free 30-minute call. No sales pitch. Just an honest conversation about your business and how we can help.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full font-semibold bg-accent-500 hover:bg-accent-600 text-primary-950 px-8 py-4 text-base transition-all duration-200 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30"
            >
              Book Your Free Call
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
