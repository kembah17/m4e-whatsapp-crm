import { Metadata } from 'next'
import { content } from '@/app/content'
import PackagePage from '../PackagePage'

const data = content.packagePages['growth-engine']

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
}

const growthEngineSchema = {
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

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(growthEngineSchema) }}
      />
      <PackagePage data={data} />
    </>
  )
}
