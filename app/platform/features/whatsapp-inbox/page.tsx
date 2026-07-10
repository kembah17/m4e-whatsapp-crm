import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'WhatsApp Inbox & Messaging | Customer Reactivation Manager | Marketing4Effect',
  description: 'A unified WhatsApp inbox for all your business conversations. Quick replies, message templates, media sharing, and team collaboration — built for Nigerian businesses.',
}

export default function FeaturePage() {
  return (
    <>
      {/* HERO */}
      <section className="section-dark pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl">
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 text-sm text-accent-500 hover:text-accent-400 transition-colors mb-8"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to Platform
              </Link>
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Platform Feature
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-heading mb-6">
                <span className="gradient-text-light">WhatsApp Inbox & Messaging</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                Manage every WhatsApp conversation from one powerful inbox. Quick replies, message templates, media sharing, and team collaboration — designed for how Nigerian businesses actually communicate with their customers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/book" className="btn-gold">
                  Start Free Trial
                </Link>
                <Link href="/platform#crm-pricing" className="btn-outline">
                  See Pricing
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Key Capabilities
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                One Inbox for 
                <span className="gradient-text">Every Conversation</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                Stop switching between phones and apps. Every customer message, every team reply, every media file — all in one place.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ScrollReveal key={'0'} delay={0}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Unified Message Stream
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Every WhatsApp conversation from your business number appears in one clean timeline. No more scrolling through your personal phone to find customer messages.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'1'} delay={80}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Quick Reply Templates
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Save your most common responses as templates. Answer frequently asked questions in one click — pricing enquiries, business hours, directions, and more.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'2'} delay={160}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Media Sharing
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Send and receive images, videos, documents, and voice notes directly from the inbox. Share product catalogues, receipts, and promotional materials without leaving the platform.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'3'} delay={240}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Team Collaboration
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Assign conversations to specific team members. Add internal notes that customers cannot see. Know exactly who is handling which customer at all times.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'4'} delay={320}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Real-Time Notifications
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Get instant alerts when customers message you. Never miss an enquiry again — even when you are away from your desk.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'5'} delay={400}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Conversation Labels & Filters
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Tag conversations by topic, urgency, or status. Filter your inbox to focus on what matters most — new leads, pending orders, or support requests.
                  </p>
                </div>
              </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Built for Nigerian Businesses */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Built for Nigerian Businesses
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Why This Matters 
                <span className="gradient-text-light">For Your Business</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-300">
                WhatsApp is how Nigeria does business. Our inbox is built around that reality.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ScrollReveal key={'0'} delay={0}>
                <div className="card-dark h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 text-white">
                    WhatsApp Is Your Storefront
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    In Nigeria, WhatsApp is not just a messaging app — it is where customers browse, enquire, negotiate, and buy. Our inbox treats it with the seriousness it deserves.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'1'} delay={80}>
                <div className="card-dark h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 text-white">
                    Multiple Staff, One Number
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    Your entire team can respond to customers from the same business number. No more passing phones around or missing messages when someone is on break.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'2'} delay={160}>
                <div className="card-dark h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 text-white">
                    Professional Customer Experience
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    Customers get fast, consistent responses regardless of which team member is available. Your business looks organised and responsive — because it is.
                  </p>
                </div>
              </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
                Frequently Asked 
                <span className="gradient-text-light">Questions</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
              <ScrollReveal key={'0'} delay={0}>
                <details className="group card-dark">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="text-base font-semibold text-white pr-4">Can multiple team members use the inbox at the same time?</span>
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    Yes. Your entire team can be logged in simultaneously. Each person sees all conversations, and you can assign specific conversations to specific team members to avoid duplicate responses.
                  </p>
                </details>
              </ScrollReveal>
              <ScrollReveal key={'1'} delay={60}>
                <details className="group card-dark">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="text-base font-semibold text-white pr-4">Does this replace WhatsApp on my phone?</span>
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    No. The inbox connects to your WhatsApp Business number through the official Meta Cloud API (Application Programming Interface). Your phone app continues to work normally. The inbox gives you a professional web-based interface for managing high volumes of messages.
                  </p>
                </details>
              </ScrollReveal>
              <ScrollReveal key={'2'} delay={120}>
                <details className="group card-dark">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="text-base font-semibold text-white pr-4">How many conversations can it handle?</span>
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    There is no limit on the number of conversations. Whether you have 50 or 50,000 customer chats, the inbox handles them all. Performance stays fast regardless of volume.
                  </p>
                </details>
              </ScrollReveal>
          </div>
        </div>
      </section>

      {/* RELATED FEATURES */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight font-heading mb-4">
                Explore More 
                <span className="gradient-text">Features</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/platform/features/campaign-templates" className="block h-full">
                <div className="card-premium bg-white h-full group">
                  <h3 className="text-lg font-semibold font-heading mb-2">Campaign Templates</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-3">14 ready-made templates for win-back, birthday, and more.</p>
                  <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">
                    Learn more &rarr;
                  </span>
                </div>
              </Link>
              <Link href="/platform/features/ai-chatbot" className="block h-full">
                <div className="card-premium bg-white h-full group">
                  <h3 className="text-lg font-semibold font-heading mb-2">AI-Powered Chatbot</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-3">Automate responses with a chatbot that understands Pidgin.</p>
                  <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">
                    Learn more &rarr;
                  </span>
                </div>
              </Link>
              <Link href="/platform/features/ban-protection" className="block h-full">
                <div className="card-premium bg-white h-full group">
                  <h3 className="text-lg font-semibold font-heading mb-2">Ban Protection</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-3">Keep your WhatsApp number safe with 7 built-in safety rules.</p>
                  <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">
                    Learn more &rarr;
                  </span>
                </div>
              </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight font-heading mb-6">
              Ready to Try the 
              <span className="gradient-text-light">Customer Reactivation Manager?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              Start your free trial today or book a call to see how it works for your business.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/book" className="btn-gold">
                Start Free Trial
              </Link>
              <Link href="/platform" className="btn-outline">
                Explore All Features
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
