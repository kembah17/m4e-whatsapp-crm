import type { Metadata } from 'next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Contact from '../../components/Contact'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Contact Us | Marketing4Effect',
  description: 'Book a 30-minute strategy call with Marketing4Effect. We review your situation and tell you honestly if we can help. No pitch, no pressure.',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 bg-gradient-to-b from-neutral-950 to-neutral-900">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-2xl">
                <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Get In Touch</span>
                <h1 className="font-heading text-5xl md:text-6xl font-bold mt-3 mb-6">
                  Book a <span className="text-primary-400">strategy call</span>
                </h1>
                <p className="text-xl text-neutral-300 leading-relaxed">
                  30 minutes. No pitch, no pressure. We review your situation
                  and tell you honestly if we can help.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Contact Form */}
        <Contact />

        {/* Info */}
        <section className="py-16 bg-neutral-900/50">
          <div className="container">
            <ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-white mb-1">Email</h3>
                  <p className="text-neutral-400 text-sm">hello@marketing4effect.com</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-white mb-1">Location</h3>
                  <p className="text-neutral-400 text-sm">Lagos, Nigeria</p>
                  <p className="text-neutral-500 text-xs">Serving Lagos, Abuja & Port Harcourt</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-white mb-1">Response Time</h3>
                  <p className="text-neutral-400 text-sm">Within 24 hours</p>
                  <p className="text-neutral-500 text-xs">Usually much faster</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
