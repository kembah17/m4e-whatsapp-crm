import { Metadata } from 'next'
import { content } from '@/app/content'
import PackagePage from '../PackagePage'

const data = content.packagePages['online-presence']

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'M4E Online Presence',
  provider: {
    '@type': 'ProfessionalService',
    name: 'Marketing4Effect',
  },
  description:
    'Complete digital presence infrastructure including market intelligence, brand identity, conversion-engineered website, lead capture systems, SEO configuration, and analytics tracking for Nigerian businesses.',
  areaServed: {
    '@type': 'Country',
    name: 'Nigeria',
  },
  serviceType: 'Digital Presence & Online Marketing',
  offers: {
    '@type': 'Offer',
    price: '3500000',
    priceCurrency: 'NGN',
    description: 'Complete digital infrastructure with brand identity, website, lead capture, and analytics',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Digital Presence Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Market Intelligence & Buyer Profiles' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Brand Identity & Architecture' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Conversion-Engineered Website' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Lead Capture & Nurture System' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO & Local Listing Configuration' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Analytics & Conversion Tracking' } },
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
    slug: 'business-technology-review-reveals',
    title: 'What a Business Technology Review Reveals (And Why Most Owners Are Surprised)',
    description: 'What happens during a Business Technology Review and why Nigerian business owners are consistently surprised by what it uncovers about their operations.',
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
