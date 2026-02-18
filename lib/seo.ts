export interface PageSEO {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
}

export const seoConfig: Record<string, PageSEO> = {
  home: {
    title: 'Marketing4Effect | AI-Powered Marketing Systems for Nigerian Businesses',
    description: 'We make the people who need you, know you. AI-powered marketing systems that deliver pipeline results in 60 days for established Nigerian businesses.',
    keywords: ['digital marketing agency Nigeria', 'marketing agency Lagos', 'AI marketing', 'lead generation Nigeria'],
  },
  services: {
    title: 'Our Services',
    description: 'Our 4-Phase Revenue System builds complete marketing infrastructure for Nigerian businesses. From strategy to pipeline in 60 days.',
    keywords: ['marketing services Lagos', 'digital marketing services Nigeria', 'B2B marketing agency'],
  },
  pricing: {
    title: 'Pricing',
    description: 'Transparent, phased pricing starting at N1.1M. Each phase delivers standalone value. No lock-in contracts.',
    keywords: ['marketing agency pricing Nigeria', 'digital marketing cost Lagos'],
  },
  about: {
    title: 'About Us',
    description: 'We are an AI-powered digital marketing agency building revenue systems for Nigerian businesses. Built for this market, not imported from abroad.',
    keywords: ['about marketing4effect', 'AI marketing agency Nigeria'],
  },
  contact: {
    title: 'Contact Us',
    description: 'Book your free 30-minute marketing audit. We will review your online presence and show you exactly where the opportunities are.',
    keywords: ['contact marketing agency Lagos', 'free marketing audit Nigeria'],
  },
  caseStudies: {
    title: 'Our Process',
    description: 'See how our 4-Phase Revenue System transforms businesses from invisible to generating consistent qualified leads.',
    keywords: ['marketing case studies Nigeria', 'marketing results Lagos'],
  },
}
