import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'AI-Powered Chatbot | Customer Reactivation Manager | Marketing4Effect',
  description:
    'An intelligent WhatsApp chatbot that understands Nigerian Pidgin English. Handles customer enquiries 24/7 and escalates to humans when needed.',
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
                <span className="gradient-text-light">AI-Powered Chatbot</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                An intelligent chatbot that understands Nigerian Pidgin English, handles customer enquiries around the clock, and knows when to escalate to your team. Your customers get instant responses — even at 2 AM.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/book" className="btn-gold">Start Free Trial</Link>
                <Link href="/platform#crm-pricing" className="btn-outline">See Pricing</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">What It Does</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Your Always-On{' '}<span className="gradient-text">Customer Assistant</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">The chatbot handles routine enquiries instantly, freeing your team to focus on conversations that need a human touch.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Understands Nigerian Pidgin</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Your customers do not all speak formal English — and they should not have to. Our Artificial Intelligence (AI) chatbot understands Nigerian Pidgin, slang, and informal expressions naturally.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">24/7 Availability</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Customers message at all hours. The chatbot responds instantly whether it is 9 AM on Monday or 3 AM on Saturday. No waiting, no missed enquiries, no lost sales.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Smart Escalation</h3>
                <p className="text-sm leading-relaxed text-neutral-600">The chatbot knows its limits. When a conversation needs a human — a complaint, a complex order, a sensitive issue — it hands over seamlessly to your team with full context.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Knowledge Base Integration</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Train the chatbot with your business information — products, prices, policies, FAQs (Frequently Asked Questions). It answers accurately because it knows your business.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Sentiment Analysis</h3>
                <p className="text-sm leading-relaxed text-neutral-600">The chatbot detects customer mood. If someone is frustrated or upset, it adjusts its tone and can escalate to a human agent before the situation worsens.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="card-premium bg-white h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 ">Continuous Learning</h3>
                <p className="text-sm leading-relaxed text-neutral-600">Every conversation makes the chatbot smarter. It learns which responses work best, which questions come up most, and how to handle new situations over time.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">Nigerian Market Advantage</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Built for How{' '}<span className="gradient-text-light">Nigerians Actually Chat</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-400">Global chatbots fail in Nigeria because they do not understand the way Nigerians communicate. Ours was built here, for here.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Pidgin English Support</h3>
                <p className="text-sm leading-relaxed text-neutral-400">"Abeg, how much be this thing?" — your chatbot understands this perfectly. It responds naturally in the same tone your customer uses, building trust and rapport.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Code-Switching Awareness</h3>
                <p className="text-sm leading-relaxed text-neutral-400">Nigerian customers switch between English, Pidgin, and local expressions mid-conversation. The chatbot follows along without confusion or awkward responses.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="card-dark h-full">
                <h3 className="text-lg font-semibold font-heading mb-3 text-white ">Local Context Understanding</h3>
                <p className="text-sm leading-relaxed text-neutral-400">The chatbot understands Nigerian business context — payment references, delivery expectations, negotiation patterns, and the way customers express interest or hesitation.</p>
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
                Frequently Asked{' '}
                <span className="gradient-text-light">Questions</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            <ScrollReveal delay={0}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Will the chatbot replace my customer service team?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">No. The chatbot handles routine, repetitive enquiries — pricing questions, business hours, product availability, order status. This frees your team to focus on complex conversations that genuinely need a human touch. Think of it as your first line of response, not a replacement.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={60}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">How do I train it with my business information?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">You provide your business details — products, prices, policies, frequently asked questions — through a simple setup process. The chatbot uses this information to answer accurately. You can update the knowledge base at any time as your business changes.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">What if the chatbot gives a wrong answer?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">The chatbot is designed to say "I am not sure" rather than guess. When it encounters a question outside its knowledge base, it escalates to your team. You can also review conversation logs and correct any responses to improve accuracy over time.</p>
              </details>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <details className="group card-dark">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-white pr-4">Does it really understand Pidgin English?</span>
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">Yes. The AI model was specifically trained on Nigerian communication patterns including Pidgin English, code-switching, and local expressions. It was built with Nigerian language patterns from the start.</p>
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
                Explore More{' '}<span className="gradient-text">Features</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/platform/features/whatsapp-inbox" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">WhatsApp Inbox</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">When the chatbot escalates, your team picks up in the unified inbox.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/campaign-templates" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Campaign Templates</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Combine chatbot engagement with targeted campaign outreach.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
              </div>
            </Link>
            <Link href="/platform/features/analytics" className="block h-full">
              <div className="card-premium bg-white h-full group">
                <h3 className="text-lg font-semibold font-heading mb-2">Analytics Dashboard</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">Track chatbot performance, resolution rates, and customer satisfaction.</p>
                <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">Learn more &rarr;</span>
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
              Ready to Try the{' '}
              <span className="gradient-text-light">Customer Reactivation Manager?</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto mb-10">
              Start your free trial today or book a call to see how it works for your business.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/book" className="btn-gold">Start Free Trial</Link>
              <Link href="/platform" className="btn-outline">Explore All Features</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
