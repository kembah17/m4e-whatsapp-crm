'use client';

import ScrollReveal from './ScrollReveal';

const features = [
  {
    icon: '01',
    title: 'Strategic Positioning',
    description: 'We decode your market, define your ideal customer, and craft messaging that makes competitors irrelevant.',
  },
  {
    icon: '02',
    title: 'Authority Assets',
    description: 'Stunning websites, conversion-optimized copy, and brand systems that command premium pricing.',
  },
  {
    icon: '03',
    title: 'Pipeline Activation',
    description: 'Targeted campaigns across the channels where your buyers actually spend their time and attention.',
  },
  {
    icon: '04',
    title: 'Growth Engine',
    description: 'Monthly optimization cycles that compound results. Every month better than the last, guaranteed.',
  },
];

export default function Features() {
  return (
    <section className="section-padding bg-dark-900 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="section-label">
              <span className="w-2 h-2 rounded-full bg-electric" />
              Our Process
            </span>
            <h2 className="section-title mt-6">
              Four Phases to{' '}
              <span className="gradient-text">Predictable Revenue</span>
            </h2>
            <p className="section-subtitle mx-auto mt-6">
              Each phase delivers standalone value. No phase requires commitment to the next.
              Results at every step.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="group glass-card-hover p-8 h-full">
                {/* Number */}
                <div className="text-5xl font-display font-bold text-accent/20 group-hover:text-accent/40 transition-colors duration-500">
                  {feature.icon}
                </div>

                {/* Accent line */}
                <div className="mt-6 w-12 h-0.5 bg-accent-gradient rounded-full group-hover:w-20 transition-all duration-500" />

                <h3 className="mt-6 text-xl font-semibold text-white group-hover:text-accent transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="mt-4 text-dark-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
