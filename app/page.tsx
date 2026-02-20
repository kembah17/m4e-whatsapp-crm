import ScrollReveal from '@/components/ScrollReveal';
import Link from 'next/link';

/* ───────────────────────── HERO ───────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-primary-950 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/5 rounded-full blur-[96px]" />
      </div>

      <div className="container-premium relative z-10 py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-6">
              Online Marketing Agency
            </span>
            <h1 className="font-heading font-bold text-white text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1.05] mb-6">
              We Make Businesses That Need You,{' '}
              <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
                Know You
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-neutral-300 leading-relaxed max-w-xl mb-10">
              Simple, effective, measurable online marketing that scales.
              From your first strategy session to your first new customers
              in 60 days.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full font-semibold bg-accent-500 hover:bg-accent-600 text-primary-950 px-8 py-4 text-base transition-all duration-200 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30"
              >
                Start Growing Today
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full font-semibold border-2 border-white/20 hover:bg-white/10 text-white px-8 py-4 text-base transition-all duration-200"
              >
                See How It Works
              </Link>
            </div>
          </div>

          {/* Right: Geometric SVG */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-[480px] h-[480px]">
              {/* Glow */}
              <div className="absolute inset-0 bg-accent-500/10 rounded-full blur-[64px]" />
              <svg viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
                {/* Outer ring */}
                <circle cx="240" cy="240" r="200" stroke="url(#grad1)" strokeWidth="1" opacity="0.3" />
                <circle cx="240" cy="240" r="160" stroke="url(#grad1)" strokeWidth="1" opacity="0.2" />
                {/* Geometric shapes */}
                <polygon points="240,80 380,320 100,320" stroke="url(#grad2)" strokeWidth="1.5" fill="none" opacity="0.4" />
                <polygon points="240,400 100,160 380,160" stroke="url(#grad3)" strokeWidth="1.5" fill="none" opacity="0.3" />
                {/* Center diamond */}
                <polygon points="240,140 340,240 240,340 140,240" stroke="url(#grad2)" strokeWidth="2" fill="url(#grad4)" opacity="0.6" />
                {/* Accent dots */}
                <circle cx="240" cy="80" r="4" fill="#D4940A" opacity="0.8" />
                <circle cx="380" cy="320" r="4" fill="#D4940A" opacity="0.6" />
                <circle cx="100" cy="320" r="4" fill="#D4940A" opacity="0.6" />
                <circle cx="240" cy="140" r="3" fill="#D4940A" />
                <circle cx="340" cy="240" r="3" fill="#D4940A" />
                <circle cx="240" cy="340" r="3" fill="#D4940A" />
                <circle cx="140" cy="240" r="3" fill="#D4940A" />
                {/* Connecting lines */}
                <line x1="240" y1="80" x2="240" y2="140" stroke="#D4940A" strokeWidth="0.5" opacity="0.4" />
                <line x1="380" y1="320" x2="340" y2="240" stroke="#D4940A" strokeWidth="0.5" opacity="0.4" />
                <line x1="100" y1="320" x2="140" y2="240" stroke="#D4940A" strokeWidth="0.5" opacity="0.4" />
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="480" y2="480">
                    <stop offset="0%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#9E46E5" />
                  </linearGradient>
                  <linearGradient id="grad2" x1="100" y1="80" x2="380" y2="400">
                    <stop offset="0%" stopColor="#D4940A" />
                    <stop offset="100%" stopColor="#4F46E5" />
                  </linearGradient>
                  <linearGradient id="grad3" x1="100" y1="400" x2="380" y2="80">
                    <stop offset="0%" stopColor="#9E46E5" />
                    <stop offset="100%" stopColor="#D4940A" />
                  </linearGradient>
                  <linearGradient id="grad4" x1="140" y1="140" x2="340" y2="340">
                    <stop offset="0%" stopColor="#D4940A" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FEATURES ───────────────────────── */
const features = [
  {
    num: '01',
    title: 'We Learn Your Business',
    desc: 'Before we touch a single ad or write a single word, we sit down and understand what makes your business tick. Your customers, your competitors, your strengths.',
  },
  {
    num: '02',
    title: 'We Build What Works',
    desc: 'No fancy websites that look pretty but do nothing. We build pages that turn visitors into customers, with clear messages and easy next steps.',
  },
  {
    num: '03',
    title: 'We Bring You Customers',
    desc: 'We put your business in front of the right people at the right time. Then we track every click, every call, every new customer so you know exactly what you are getting.',
  },
];

function Features() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container-premium">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">Marketing That Actually Makes Sense</h2>
            <p className="section-subtitle mx-auto">
              No jargon. No vanity metrics. Just a clear plan to get more customers through your door.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <ScrollReveal key={f.num}>
              <div className="card-premium p-8 h-full">
                <div className="w-12 h-12 rounded-2xl bg-accent-50 flex items-center justify-center mb-6">
                  <span className="text-accent-500 font-heading font-bold text-lg">{f.num}</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-neutral-900 mb-3">{f.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── HOW IT WORKS ───────────────────────── */
const steps = [
  {
    num: '1',
    title: 'Know Your Market',
    desc: 'We research your industry, study your competitors, and find out exactly where your customers are looking online.',
  },
  {
    num: '2',
    title: 'Build Your Presence',
    desc: 'We create a website and online profiles that make your business look as good as it actually is.',
  },
  {
    num: '3',
    title: 'Get Customers',
    desc: 'We run targeted campaigns that put your business in front of people who are actively looking for what you sell.',
  },
  {
    num: '4',
    title: 'Grow Every Month',
    desc: 'We track the numbers, find what works best, and do more of it. Your marketing gets better every single month.',
  },
];

function HowItWorks() {
  return (
    <section className="py-24 lg:py-32 bg-neutral-50">
      <div className="container-premium">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Our Process</span>
            <h2 className="section-title">Four Steps to More Customers</h2>
            <p className="section-subtitle mx-auto">
              A proven system that takes you from invisible online to fully booked. Step by step.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((s) => (
            <ScrollReveal key={s.num}>
              <div className="card-premium p-8 flex gap-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-accent-500/20">
                  <span className="text-white font-heading font-bold text-xl">{s.num}</span>
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-2">{s.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── TESTIMONIALS ───────────────────────── */
const testimonials = [
  {
    quote: 'Before M4E, we were spending money on ads with nothing to show for it. Within three months, we had a steady stream of new enquiries every week. Real people, ready to buy.',
    name: 'Adebayo Ogundimu',
    role: 'CEO, Ogundimu & Partners',
    city: 'Lagos',
  },
  {
    quote: 'They explained everything in plain English. No confusing reports, no tech jargon. Just clear numbers showing how many new customers we got and how much each one cost us.',
    name: 'Ngozi Eze',
    role: 'Managing Director, Eze Logistics',
    city: 'Port Harcourt',
  },
  {
    quote: 'We tried three agencies before M4E. The difference? They actually listened to what our business needed instead of selling us things we did not need.',
    name: 'Ibrahim Musa',
    role: 'Founder, Musa Properties',
    city: 'Abuja',
  },
];

function Stars() {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-primary-950">
      <div className="container-premium">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4 block">
              Client Stories
            </span>
            <h2 className="font-heading font-bold text-white text-4xl lg:text-5xl tracking-tight mb-4">
              Real Results for Real Businesses
            </h2>
            <p className="text-lg text-neutral-400 leading-relaxed">
              Do not take our word for it. Here is what our clients have to say.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <ScrollReveal key={t.name}>
              <div className="bg-primary-900/50 border border-neutral-700/30 rounded-2xl p-8 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <Stars />
                <div className="mb-6">
                  <span className="text-accent-500 text-4xl font-heading leading-none">&ldquo;</span>
                  <p className="text-neutral-300 leading-relaxed mt-2">{t.quote}</p>
                </div>
                <div className="border-t border-neutral-700/30 pt-4">
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-neutral-400 text-sm">{t.role}</p>
                  <p className="text-accent-500 text-sm">{t.city}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CTA ───────────────────────── */
function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[128px]" />

      <div className="container-premium relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4 block">
              Get Started
            </span>
            <h2 className="font-heading font-bold text-white text-4xl lg:text-5xl tracking-tight mb-6">
              Ready to Get More Customers?
            </h2>
            <p className="text-lg text-neutral-300 leading-relaxed mb-8">
              Book a free 30-minute call. We will look at your business, your market, and tell you exactly what we would do to bring you more customers.
            </p>
            <ul className="space-y-4">
              {[
                'Free market analysis of your industry',
                'Clear plan with real numbers',
                'No obligation, no pressure',
                'Results within 60 days or your money back',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-neutral-300">
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact Form Card */}
          <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-premium">
            <h3 className="font-heading font-bold text-neutral-900 text-2xl mb-2">Book Your Free Call</h3>
            <p className="text-neutral-500 mb-8">Fill in your details and we will be in touch within 24 hours.</p>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Full Name</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 placeholder:text-neutral-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 placeholder:text-neutral-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+234 ..."
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 placeholder:text-neutral-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Tell Us About Your Business</label>
                <textarea
                  rows={3}
                  placeholder="What does your business do? What are you looking for?"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 placeholder:text-neutral-400 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full font-semibold bg-accent-500 hover:bg-accent-600 text-primary-950 px-8 py-4 text-base transition-all duration-200 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30"
              >
                Book My Free Call
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </>
  );
}
