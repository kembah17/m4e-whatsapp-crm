import type { Metadata } from 'next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Contact from '../../components/Contact'
import ScrollReveal from '../../components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Book your free 30-minute marketing audit. We will review your online presence and show you exactly where the opportunities are.',
}

export default function ContactPage() {
  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-10 bg-gradient-to-br from-neutral-50 via-primary-50/20 to-accent-50/10">
        <div className="container">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Contact Us</span>
              <h1 className="mt-4 text-neutral-950">
                Let&apos;s build your{' '}
                <span className="gradient-text">revenue system</span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Book a free 30-minute marketing audit. We will review your online presence,
                analyze your competitors, and show you exactly where the opportunities are.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Contact />

      {/* Additional Contact Info */}
      <section className="section bg-neutral-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <ScrollReveal delay={0}>
              <div className="card text-center">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">Email</h3>
                <p className="text-neutral-600">hello@marketing4effect.com</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="card text-center">
                <div className="w-12 h-12 rounded-xl bg-accent-100 flex items-center justify-center text-accent mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">WhatsApp</h3>
                <p className="text-neutral-600">Chat with us directly</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="card text-center">
                <div className="w-12 h-12 rounded-xl bg-secondary-100 flex items-center justify-center text-secondary mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-bold text-neutral-900 mb-2">Response Time</h3>
                <p className="text-neutral-600">Within 24 hours</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
