import Link from 'next/link'

const features = [
  {
    icon: '01',
    title: 'We Learn Your Business',
    description: 'Before we touch a single ad or webpage, we study your market, your competitors, and the people most likely to buy from you.',
  },
  {
    icon: '02',
    title: 'We Build What Works',
    description: 'A website that turns visitors into enquiries. Messaging that speaks your customers language. Everything designed to bring you business.',
  },
  {
    icon: '03',
    title: 'We Bring You Customers',
    description: 'Targeted campaigns that put your business in front of the right people at the right time. You see exactly where every naira goes.',
  },
]

const phases = [
  {
    number: '01',
    name: 'Know Your Market',
    description: 'We research your industry, study your competitors, and identify exactly who your best customers are and where to find them.',
    deliverables: ['Market research report', 'Customer profile', 'Competitor analysis', 'Brand identity'],
  },
  {
    number: '02',
    name: 'Build Your Presence',
    description: 'We create your website, write your messaging, and set up everything needed to make a strong first impression online.',
    deliverables: ['Professional website', 'Clear messaging', 'Contact forms', 'Analytics setup'],
  },
  {
    number: '03',
    name: 'Get Customers',
    description: 'We launch targeted campaigns on the channels where your customers spend time. You start getting enquiries within weeks.',
    deliverables: ['Ad campaigns', 'Search visibility', 'Lead tracking', 'Weekly reports'],
  },
  {
    number: '04',
    name: 'Grow Every Month',
    description: 'We review what is working, cut what is not, and continuously improve your results. Your marketing gets better every month.',
    deliverables: ['Monthly reviews', 'Performance reports', 'Ongoing improvements', 'Growth strategy'],
  },
]

const testimonials = [
  {
    quote: 'Before Marketing4Effect, we were invisible online. Within 60 days, we had a professional website and enquiries coming in from Google. The difference is night and day.',
    name: 'Adebayo O.',
    role: 'CEO, Manufacturing Company',
    location: 'Lagos',
  },
  {
    quote: 'What I love is the simplicity. No confusing jargon, no vanity metrics. They showed me exactly how many customers came from their work and what it cost per customer.',
    name: 'Chioma N.',
    role: 'Managing Director, Healthcare Services',
    location: 'Abuja',
  },
  {
    quote: 'We tried two agencies before. Both gave us reports full of numbers that meant nothing. Marketing4Effect gave us customers. That is the only number that matters.',
    name: 'Emeka A.',
    role: 'Founder, Professional Services',
    location: 'Port Harcourt',
  },
]

export default function Home() {
  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative bg-primary-950 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-secondary-900 opacity-90" />
        <div className="relative container py-24 md:py-36">
          <p className="text-sm font-body font-semibold uppercase tracking-widest text-primary-300 mb-4">
            Online Marketing Agency
          </p>
          <h1 className="text-white max-w-3xl">
            We Make Businesses That Need You, Know You
          </h1>
          <p className="mt-6 text-lg md:text-xl text-neutral-300 max-w-2xl leading-relaxed">
            Simple, effective, measurable online marketing that scales.
            From your first strategy session to your first customers in 60 days.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary bg-primary-500 hover:bg-primary-400 text-base px-10 py-4">
              Book a Strategy Call
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center px-10 py-4 border-2 border-white/30 text-white font-body font-semibold rounded-lg hover:bg-white/10 transition-all duration-200 text-base">
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Marketing That Gets You Customers</h2>
            <p className="section-subtitle mx-auto">
              We do not do marketing for the sake of it. Everything we do is designed to bring real customers to your business.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-50 text-primary font-heading text-xl font-bold mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-heading font-bold text-neutral-900 mb-3">{feature.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS (4 Phases) ===== */}
      <section className="section bg-neutral-50">
        <div className="container">
          <div className="text-center mb-16">
            <p className="section-label">How It Works</p>
            <h2 className="section-title">Four Steps to More Customers</h2>
            <p className="section-subtitle mx-auto">
              A clear, proven process. No mystery, no guesswork. You will know exactly what we are doing and why at every step.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {phases.map((phase) => (
              <div key={phase.number} className="bg-white rounded-xl p-8 border border-neutral-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-white font-heading text-lg font-bold">
                    {phase.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-neutral-900 mb-2">{phase.name}</h3>
                    <p className="text-neutral-600 leading-relaxed mb-4">{phase.description}</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {phase.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-neutral-500">
                          <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <p className="section-label">What Our Clients Say</p>
            <h2 className="section-title">Results That Speak for Themselves</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-neutral-50 rounded-xl p-8 border border-neutral-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-neutral-700 leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-body font-semibold text-neutral-900">{t.name}</p>
                  <p className="text-sm text-neutral-500">{t.role}</p>
                  <p className="text-sm text-neutral-400">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="section bg-primary-950">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Ready to Get More Customers?
              </h2>
              <p className="text-lg text-neutral-300 leading-relaxed mb-6">
                Tell us about your business and goals. We will create a free strategy outline showing exactly how we would get you more customers.
              </p>
              <ul className="space-y-3">
                {['Free 30-minute strategy call', 'No obligation, no pressure', 'Custom plan for your business'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-neutral-200">
                    <svg className="w-5 h-5 text-accent flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-8">
              <h3 className="text-xl font-heading font-bold text-neutral-900 mb-6">Let Us Talk</h3>
              <form className="space-y-4">
                <div>
                  <input type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                </div>
                <div>
                  <input type="email" placeholder="Your email" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                </div>
                <div>
                  <input type="tel" placeholder="Phone number" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                </div>
                <div>
                  <textarea rows={4} placeholder="Tell us about your business and what you need help with" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none" />
                </div>
                <button type="submit" className="w-full btn-primary py-4">
                  Book My Free Strategy Call
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
