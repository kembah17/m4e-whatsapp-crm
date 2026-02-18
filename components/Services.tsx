'use client';

import ScrollReveal from './ScrollReveal';
import Link from 'next/link';

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Brand Strategy & Positioning',
    description: 'Market research, ICP definition, competitive analysis, and messaging frameworks that differentiate you from every competitor.',
    features: ['Market Research', 'ICP Profiling', 'Competitive Analysis', 'Messaging Framework'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Website Design & Development',
    description: 'Stunning, conversion-optimized websites built with modern technology. Fast, responsive, and designed to turn visitors into leads.',
    features: ['Custom Design', 'Mobile-First', 'SEO Optimized', 'Lead Capture'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: 'Performance Marketing',
    description: 'Data-driven campaigns across Google, LinkedIn, and Meta. Every naira tracked, every campaign optimized for maximum ROI.',
    features: ['Google Ads', 'Social Ads', 'Retargeting', 'Analytics'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: 'SEO & Content Strategy',
    description: 'Dominate search results with technical SEO, strategic content, and authority-building that compounds over time.',
    features: ['Technical SEO', 'Content Strategy', 'Link Building', 'Local SEO'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Email & Automation',
    description: 'Nurture sequences, drip campaigns, and marketing automation that convert leads while you sleep.',
    features: ['Email Sequences', 'Lead Nurturing', 'Automation', 'A/B Testing'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: 'AI Integration',
    description: 'Leverage cutting-edge AI tools for content creation, customer insights, chatbots, and marketing automation at scale.',
    features: ['AI Content', 'Chatbots', 'Predictive Analytics', 'Personalization'],
  },
];

export default function Services() {
  return (
    <section className="section-padding bg-dark-800/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-transparent to-dark-900" />

      <div className="container relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mb-20">
            <span className="section-label">
              <span className="w-2 h-2 rounded-full bg-accent" />
              What We Do
            </span>
            <h2 className="section-title mt-6">
              Everything You Need to{' '}
              <span className="gradient-text">Dominate</span> Your Market
            </h2>
            <p className="section-subtitle mt-6">
              Full-stack marketing powered by AI. From strategy to execution,
              we handle it all so you can focus on running your business.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="group glass-card-hover p-8 h-full flex flex-col">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent
                               group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-500">
                  {service.icon}
                </div>

                <h3 className="mt-6 text-xl font-semibold text-white group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="mt-3 text-dark-300 leading-relaxed flex-grow">
                  {service.description}
                </p>

                {/* Feature tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.features.map((f, j) => (
                    <span key={j} className="text-xs px-3 py-1 rounded-full bg-dark-700/50 text-dark-300 border border-dark-600/30">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-16 text-center">
            <Link href="/services" className="btn-outline">
              Explore All Services
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
