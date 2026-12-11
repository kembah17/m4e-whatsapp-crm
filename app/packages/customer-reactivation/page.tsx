import { Metadata } from 'next'
import { content } from '@/app/content'
import PackagePage from '../PackagePage'

const data = content.packagePages['customer-reactivation']

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'M4E Customer Reactivation',
  provider: {
    '@type': 'ProfessionalService',
    name: 'Marketing4Effect',
  },
  description:
    'Turn dormant customers into immediate revenue with database audit, intelligent segmentation, personalised WhatsApp and email outreach, satisfaction screening, and a gamified referral engine. Zero advertising spend required.',
  areaServed: {
    '@type': 'Country',
    name: 'Nigeria',
  },
  serviceType: 'Customer Reactivation & Database Marketing',
  offers: {
    '@type': 'Offer',
    price: '2000000',
    priceCurrency: 'NGN',
    description: 'Complete customer reactivation infrastructure with CRM setup, outreach sequences, and referral programme',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Reactivation Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Database Audit & Consolidation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'RFM Segmentation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Personalised WhatsApp & Email Outreach' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Satisfaction Screening System' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Review & Testimonial Collection' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gamified Referral Programme' } },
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
    slug: '90-day-customer-reactivation-playbook',
    title: 'The 90-Day Customer Reactivation Playbook for Nigerian Businesses',
    description: 'A step-by-step framework for reactivating dormant customers and recovering lost revenue using WhatsApp, email, and systematic outreach.',
  },
  {
    slug: '7-ways-whatsapp-losing-money',
    title: '7 Ways WhatsApp Is Losing Your Business Money',
    description: 'Nigerian businesses lose customers, revenue, and data through unmanaged WhatsApp every day. Here are the 7 types of WhatsApp leakage and how to stop them.',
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
