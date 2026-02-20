import ScrollReveal from '@/components/ScrollReveal';

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: 'Email',
    value: 'hello@marketing4effect.com',
    desc: 'We reply within 24 hours',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    label: 'Phone',
    value: '+234 (0) 800 M4E GROW',
    desc: 'Monday to Friday, 9am to 6pm WAT',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: 'Locations',
    value: 'Lagos \u2022 Abuja \u2022 Port Harcourt',
    desc: 'Serving businesses across Nigeria',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Business Hours',
    value: 'Mon \u2013 Fri: 9:00 AM \u2013 6:00 PM',
    desc: 'West Africa Time (WAT)',
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[128px]" />
        </div>
        <div className="container-premium relative z-10">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-4">
            Contact Us
          </span>
          <h1 className="font-heading font-bold text-white text-5xl md:text-6xl tracking-tighter leading-[1.05] mb-6 max-w-3xl">
            Let&apos;s Talk About{' '}
            <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
              Growing Your Business
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-neutral-300 leading-relaxed max-w-2xl">
            Book a free 30-minute call. No sales pitch, no pressure. Just an honest conversation about where your business is and where it could be.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container-premium">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Left: Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <span className="section-label">Get In Touch</span>
                <h2 className="section-title">We Would Love to Hear From You</h2>
                <p className="text-neutral-600 leading-relaxed mb-10">
                  Whether you have a question about our services, pricing, or just want to chat about your business goals, we are here to help.
                </p>

                <div className="space-y-8">
                  {contactInfo.map((info) => (
                    <div key={info.label} className="flex gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent-50 flex items-center justify-center flex-shrink-0 text-accent-500">
                        {info.icon}
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-[0.15em] text-accent-500 font-semibold mb-1">
                          {info.label}
                        </h4>
                        <p className="text-neutral-900 font-medium">{info.value}</p>
                        <p className="text-neutral-500 text-sm">{info.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <div className="card-premium p-8 lg:p-10">
                  <h3 className="font-heading font-bold text-neutral-900 text-2xl mb-2">
                    Book Your Free Strategy Call
                  </h3>
                  <p className="text-neutral-500 mb-8">
                    Fill in your details below and we will get back to you within 24 hours to schedule your call.
                  </p>

                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1.5">First Name</label>
                        <input
                          type="text"
                          placeholder="Your first name"
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 placeholder:text-neutral-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1.5">Last Name</label>
                        <input
                          type="text"
                          placeholder="Your last name"
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 placeholder:text-neutral-400"
                        />
                      </div>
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
                      <label className="block text-sm font-medium text-neutral-700 mb-1.5">Company Name</label>
                      <input
                        type="text"
                        placeholder="Your company name"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 placeholder:text-neutral-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1.5">What Are You Looking For?</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 bg-white">
                        <option value="">Select an option</option>
                        <option value="phase1">Market Research (Phase 1)</option>
                        <option value="phase2">Build My Online Presence (Phase 2)</option>
                        <option value="phase3">Get More Customers (Phase 3)</option>
                        <option value="full">Full Programme (All Phases)</option>
                        <option value="unicorn">Unicorn Programme</option>
                        <option value="other">Something Else</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1.5">Tell Us About Your Business</label>
                      <textarea
                        rows={4}
                        placeholder="What does your business do? What challenges are you facing? What would success look like for you?"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 placeholder:text-neutral-400 resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1.5">Approximate Annual Revenue</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all text-neutral-900 bg-white">
                        <option value="">Select a range</option>
                        <option value="under2m">Under $2 million</option>
                        <option value="2to5m">$2 million \u2013 $5 million</option>
                        <option value="5to10m">$5 million \u2013 $10 million</option>
                        <option value="10to20m">$10 million \u2013 $20 million</option>
                        <option value="over20m">Over $20 million</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full font-semibold bg-accent-500 hover:bg-accent-600 text-primary-950 px-8 py-4 text-base transition-all duration-200 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30"
                    >
                      Book My Free Strategy Call
                    </button>

                    <p className="text-center text-neutral-400 text-sm">
                      No spam. No obligation. Just a conversation about your business.
                    </p>
                  </form>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
