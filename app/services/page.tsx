import ScrollReveal from '@/components/ScrollReveal';
import Link from 'next/link';

const services = [
  {
    phase: 'Phase 1',
    id: 'know-your-market',
    title: 'Know Your Market',
    desc: 'Before we spend a single naira on marketing, we need to understand your business inside and out. Who are your best customers? What do they search for online? What are your competitors doing? We find the answers.',
    items: [
      'Deep dive into your business, your customers, and your goals',
      'Full competitor analysis showing what they do well and where they fall short',
      'Keyword research to find exactly what your customers search for',
      'Market opportunity report showing where the biggest wins are',
      'Clear strategy document you can actually understand',
    ],
  },
  {
    phase: 'Phase 2',
    id: 'build-your-presence',
    title: 'Build Your Presence',
    desc: 'Your website is your best salesperson. It works 24 hours a day, never takes a break, and talks to every potential customer who finds you online. We make sure it does its job properly.',
    items: [
      'Professional website that turns visitors into enquiries',
      'Google Business Profile setup and optimisation',
      'Social media profiles that look professional and consistent',
      'Content that speaks your customers language, not marketing jargon',
      'Mobile-friendly design that works on every device',
    ],
  },
  {
    phase: 'Phase 3',
    id: 'get-customers',
    title: 'Get Customers',
    desc: 'This is where it gets exciting. We put your business in front of people who are actively looking for what you sell. Every click, every call, every new customer is tracked so you know exactly what your money is doing.',
    items: [
      'Google Ads campaigns targeting people ready to buy',
      'Social media advertising to reach your ideal customers',
      'Search engine optimisation for long-term free traffic',
      'Email marketing to turn enquiries into paying customers',
      'Monthly reporting showing exactly how many customers you got',
    ],
  },
  {
    phase: 'Phase 4',
    id: 'grow-every-month',
    title: 'Grow Every Month',
    desc: 'Marketing is not a one-time thing. Every month we look at the numbers, find what works best, and do more of it. Your marketing gets smarter and more effective over time.',
    items: [
      'Monthly performance review with clear, jargon-free reports',
      'Continuous testing to improve results',
      'Budget optimisation to get more customers for less money',
      'New campaign ideas based on what the data tells us',
      'Quarterly strategy sessions to plan ahead',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary-500/10 rounded-full blur-[128px]" />
        </div>
        <div className="container-premium relative z-10">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4">
            Our Services
          </span>
          <h1 className="font-heading font-bold text-white text-5xl md:text-6xl tracking-tighter leading-[1.05] mb-6 max-w-3xl">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
              Grow Online
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-neutral-300 leading-relaxed max-w-2xl">
            Four clear phases. No mystery. No jargon. Just a proven system that takes your business from invisible online to fully booked.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container-premium">
          <div className="space-y-16">
            {services.map((s, i) => (
              <ScrollReveal key={s.id}>
                <div id={s.id} className="scroll-mt-24">
                  <div className="card-premium p-8 lg:p-12">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                      {/* Phase Badge */}
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/20">
                          <span className="text-white font-heading font-bold text-2xl">{i + 1}</span>
                        </div>
                        <span className="block text-xs uppercase tracking-[0.15em] text-accent-500 font-semibold mt-3 text-center">
                          {s.phase}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h2 className="font-heading font-bold text-neutral-900 text-3xl lg:text-4xl tracking-tight mb-4">
                          {s.title}
                        </h2>
                        <p className="text-lg text-neutral-600 leading-relaxed mb-8 max-w-2xl">
                          {s.desc}
                        </p>
                        <div className="bg-neutral-50 rounded-xl p-6">
                          <h4 className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4">
                            What You Get
                          </h4>
                          <ul className="space-y-3">
                            {s.items.map((item) => (
                              <li key={item} className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-neutral-700">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom CTA */}
          <ScrollReveal>
            <div className="mt-20 text-center">
              <h2 className="font-heading font-bold text-neutral-900 text-3xl lg:text-4xl tracking-tight mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed max-w-xl mx-auto mb-8">
                Book a free 30-minute call and we will show you exactly how we would grow your business online.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full font-semibold bg-accent-500 hover:bg-accent-600 text-primary-950 px-8 py-4 text-base transition-all duration-200 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30"
              >
                Book Your Free Call
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
