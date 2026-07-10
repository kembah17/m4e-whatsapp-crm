import Link from 'next/link'
import { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: '14 Ready-Made Campaign Templates | Customer Reactivation Manager | Marketing4Effect',
  description: '14 pre-built WhatsApp campaign templates for Nigerian businesses. Win-back, birthday, abandoned cart, seasonal promotions, and more — just customise and launch.',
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
                <span className="gradient-text-light">14 Ready-Made Campaign Templates</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-300 max-w-2xl mb-10">
                Stop starting from scratch. Choose from 14 proven campaign templates — each pre-built with messaging that works for Nigerian customers. Customise the details, set your audience, and launch in minutes.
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

      {/* Template Categories */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                Template Categories
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Campaigns for 
                <span className="gradient-text">Every Situation</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-600">
                Each template comes with pre-written messages, timing sequences, and audience targeting — all tested and optimised for Nigerian market conditions.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ScrollReveal key={'0'} delay={0}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Win-Back Campaigns
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Re-engage customers who have not bought from you in 30, 60, or 90 days. Personalised messages that remind them why they chose you in the first place — with an incentive to come back.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'1'} delay={80}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Birthday & Anniversary
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Automatically send personalised birthday wishes with a special offer. Customers feel valued, and you get a reason to re-engage without being pushy.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'2'} delay={160}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Abandoned Cart Recovery
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    When a customer shows interest but does not complete a purchase, this template sends a gentle reminder. Recover revenue that would otherwise be lost.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'3'} delay={240}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    New Product Announcements
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Launch new products or services to your existing customer base first. They already trust you — give them first access and watch the orders come in.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'4'} delay={320}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Seasonal Promotions
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Ready-made templates for Sallah, Christmas, Easter, Valentine's Day, Black Friday, and other Nigerian calendar events. Timely offers that feel natural, not forced.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'5'} delay={400}>
                <div className="card-premium bg-white h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 ">
                    Referral Requests
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    Ask your happiest customers to refer friends and family. The template includes satisfaction screening — only genuinely happy customers receive the referral request.
                  </p>
                </div>
              </ScrollReveal>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-dark py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
                How It Works
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
                Launch a Campaign 
                <span className="gradient-text-light">In Three Steps</span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-neutral-300">
                No marketing degree required. If you can send a WhatsApp message, you can run a professional campaign.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ScrollReveal key={'0'} delay={0}>
                <div className="card-dark h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 text-white">
                    Step 1: Choose Your Template
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    Browse the template library and select the campaign type that matches your goal. Each template shows you exactly what messages will be sent and when.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'1'} delay={80}>
                <div className="card-dark h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 text-white">
                    Step 2: Customise the Details
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    Replace the placeholder text with your business name, offer details, and personal touches. The template structure stays — you just make it yours.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal key={'2'} delay={160}>
                <div className="card-dark h-full">
                  <h3 className="text-lg font-semibold font-heading mb-3 text-white">
                    Step 3: Select Your Audience and Launch
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    Choose which customer segment receives the campaign. The platform handles scheduling, sending, and tracking. You just watch the results come in.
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
                    <span className="text-base font-semibold text-white pr-4">Can I edit the templates or do I have to use them as-is?</span>
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    Every template is fully customisable. The pre-written messages are starting points — you can change the wording, timing, offers, and audience targeting to match your business perfectly.
                  </p>
                </details>
              </ScrollReveal>
              <ScrollReveal key={'1'} delay={60}>
                <details className="group card-dark">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="text-base font-semibold text-white pr-4">Are the templates designed for Nigerian customers?</span>
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    Yes. Every template was written with Nigerian communication styles in mind. The tone is warm, respectful, and direct — the way Nigerian businesses actually talk to their customers.
                  </p>
                </details>
              </ScrollReveal>
              <ScrollReveal key={'2'} delay={120}>
                <details className="group card-dark">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="text-base font-semibold text-white pr-4">How do I know which template to use?</span>
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    Each template includes a description of when to use it and what results to expect. If you are unsure, start with the Win-Back campaign — it targets customers who already know you, so the response rate is typically the highest.
                  </p>
                </details>
              </ScrollReveal>
              <ScrollReveal key={'3'} delay={180}>
                <details className="group card-dark">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="text-base font-semibold text-white pr-4">Can I create my own templates from scratch?</span>
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    Yes. The 14 templates are starting points. You can create unlimited custom campaigns with your own messaging, timing, and targeting rules.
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
              <Link href="/platform/features/whatsapp-inbox" className="block h-full">
                <div className="card-premium bg-white h-full group">
                  <h3 className="text-lg font-semibold font-heading mb-2">WhatsApp Inbox</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-3">Manage all replies from your campaigns in one unified inbox.</p>
                  <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">
                    Learn more &rarr;
                  </span>
                </div>
              </Link>
              <Link href="/platform/features/analytics" className="block h-full">
                <div className="card-premium bg-white h-full group">
                  <h3 className="text-lg font-semibold font-heading mb-2">Analytics Dashboard</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-3">Track campaign performance with real-time metrics.</p>
                  <span className="text-xs font-medium text-accent-500 group-hover:text-accent-600 transition-colors">
                    Learn more &rarr;
                  </span>
                </div>
              </Link>
              <Link href="/platform/features/contact-import" className="block h-full">
                <div className="card-premium bg-white h-full group">
                  <h3 className="text-lg font-semibold font-heading mb-2">Smart Contact Import</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-3">Build your audience with easy contact import tools.</p>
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
