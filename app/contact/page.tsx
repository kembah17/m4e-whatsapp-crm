import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export default function Contact() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary-950">
        <div className="container py-20 md:py-28">
          <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent-400 mb-4">
            Contact Us
          </p>
          <h1 className="text-white max-w-3xl">
            Let Us Talk About Your Business
          </h1>
          <p className="mt-6 text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Book a free 30-minute strategy call. No sales pitch, no pressure. Just an honest conversation about your business and how we can help.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <ScrollReveal>
              <div>
                <h2 className="text-2xl font-heading font-bold text-neutral-900 mb-2">Send Us a Message</h2>
                <div className="w-16 h-1 bg-accent-500 rounded-full mb-6" />
                <form className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-body font-semibold text-neutral-700 mb-2">First Name</label>
                      <input type="text" placeholder="Your first name" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200" />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-semibold text-neutral-700 mb-2">Last Name</label>
                      <input type="text" placeholder="Your last name" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-neutral-700 mb-2">Email Address</label>
                    <input type="email" placeholder="you@company.com" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200" />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-neutral-700 mb-2">Phone Number</label>
                    <input type="tel" placeholder="+234 xxx xxx xxxx" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200" />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-neutral-700 mb-2">Company Name</label>
                    <input type="text" placeholder="Your company" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200" />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-neutral-700 mb-2">How Can We Help?</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200">
                      <option value="">Select an option</option>
                      <option value="phase1">I need help understanding my market</option>
                      <option value="phase2">I need a website that brings in business</option>
                      <option value="phase3">I need more customers from online marketing</option>
                      <option value="full">I want the full package</option>
                      <option value="unicorn">Tell me about the Unicorn Programme</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-neutral-700 mb-2">Tell Us More</label>
                    <textarea rows={5} placeholder="What does your business do? What are you struggling with? What would success look like for you?" className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent resize-none transition-all duration-200" />
                  </div>
                  <button type="submit" className="w-full btn-primary py-4 text-base">
                    Book My Free Strategy Call
                  </button>
                  <p className="text-sm text-neutral-500 text-center">
                    We respond within 24 hours. No spam, no sales pressure.
                  </p>
                </form>
              </div>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.15}>
              <div>
                <h2 className="text-2xl font-heading font-bold text-neutral-900 mb-2">Get In Touch</h2>
                <div className="w-16 h-1 bg-accent-500 rounded-full mb-6" />
                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">Email</h3>
                    <a href="mailto:hello@marketing4effect.com" className="text-primary hover:text-accent-600 transition-colors duration-200">
                      hello@marketing4effect.com
                    </a>
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">Location</h3>
                    <p className="text-neutral-600">Lagos, Nigeria</p>
                    <p className="text-neutral-500 text-sm mt-1">Serving businesses across Nigeria</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">Working Hours</h3>
                    <p className="text-neutral-600">Monday - Friday: 9am - 6pm WAT</p>
                    <p className="text-neutral-500 text-sm mt-1">We respond to messages within 24 hours</p>
                  </div>

                  {/* What to Expect */}
                  <div className="bg-primary-50 rounded-xl p-6 mt-8 border border-primary-100">
                    <h3 className="text-lg font-heading font-bold text-neutral-900 mb-4">What Happens Next?</h3>
                    <ol className="space-y-3">
                      {[
                        'We review your message and research your business',
                        'We schedule a free 30-minute strategy call',
                        'On the call, we discuss your goals and challenges',
                        'We tell you honestly if and how we can help',
                      ].map((step, i) => (
                        <li key={step} className="flex items-start gap-3">
                          <span className="flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-accent-500 text-white text-xs font-bold">
                            {i + 1}
                          </span>
                          <span className="text-neutral-700">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
