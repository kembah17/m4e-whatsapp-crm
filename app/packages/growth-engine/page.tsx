import { Metadata } from 'next'
import { content } from '@/app/content'
import PackagePage from '../PackagePage'

const data = content.packagePages['growth-engine']

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'M4E Growth Funnel Engine',
  provider: {
    '@type': 'ProfessionalService',
    name: 'Marketing4Effect',
  },
  description:
    'A 5-stage automated marketing system that attracts, captures, nurtures, closes, and expands your customer base through WhatsApp CRM automation, customer lookalike targeting, and AI-powered engagement.',
  areaServed: {
    '@type': 'Country',
    name: 'Nigeria',
  },
  serviceType: 'Automated Marketing System',
  offers: {
    '@type': 'Offer',
    price: '5000000',
    priceCurrency: 'NGN',
    description: 'Complete 5-stage revenue system with 12-week setup',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Industry Setups',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Restaurant Setup' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Retail & E-commerce Setup' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Real Estate Setup' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Professional Services Setup' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Healthcare Setup' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Industry Setup' } },
    ],
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: data.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

const relatedArticles = [
  {
    slug: 'whatsapp-intelligence-nigerian-real-estate',
    title: 'WhatsApp Intelligence for Nigerian Real Estate: From Leads to Closings',
    description: 'How Nigerian real estate companies can transform WhatsApp from a chaotic messaging tool into an intelligent sales pipeline that tracks every lead.',
  },
  {
    slug: 'whatsapp-crm-nigeria-complete-guide',
    title: 'WhatsApp CRM Nigeria: The Complete Guide for Nigerian Businesses',
    description: 'Everything Nigerian business owners need to know about WhatsApp CRM — what it is, why you need one, features to look for, and how to choose the right platform.',
  },
]

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, faqSchema]) }}
      />
      <PackagePage data={data} relatedArticles={relatedArticles} />
    </>
  )
}
