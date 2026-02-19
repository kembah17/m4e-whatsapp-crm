export interface PageSEO {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
}

export const seoConfig: Record<string, PageSEO> = {
  home: {
    title: 'Marketing4Effect | Online Marketing for Nigerian Businesses',
    description: 'We make businesses that need you, know you. Simple, effective, measurable online marketing that scales. From strategy to your first customers in 60 days.',
    keywords: ['digital marketing agency Nigeria', 'marketing agency Lagos', 'AI marketing', 'online marketing Nigeria'],
  },
  services: {
    title: 'Our Services | Marketing4Effect',
    description: 'Our 4-phase system builds your complete online marketing. From strategy to your first customers in 60 days. Start with Phase 1 for $1,700.',
    keywords: ['marketing services Lagos', 'digital marketing services Nigeria', 'B2B marketing agency'],
  },
  pricing: {
    title: 'Pricing | Marketing4Effect',
    description: 'Transparent pricing starting at $1,700. Each phase gives you something valuable on its own. No lock-in contracts.',
    keywords: ['marketing agency pricing Nigeria', 'digital marketing cost Lagos'],
  },
  about: {
    title: 'About Us | Marketing4Effect',
    description: 'We make businesses that need you, know you. An online marketing agency built for Nigerian businesses. Built for this market, not imported from abroad.',
    keywords: ['about marketing4effect', 'marketing agency Nigeria'],
  },
  contact: {
    title: 'Contact Us | Marketing4Effect',
    description: 'Book a 30-minute strategy call. We review your situation and tell you honestly if we can help. No pitch, no pressure.',
    keywords: ['contact marketing agency Lagos', 'marketing strategy call Nigeria'],
  },
  caseStudies: {
    title: 'Our Process | Marketing4Effect',
    description: 'See how our 4-phase system works. We are building our own case study in real time. Real process, nothing hidden.',
    keywords: ['marketing process Nigeria', 'marketing results Lagos'],
  },
}
