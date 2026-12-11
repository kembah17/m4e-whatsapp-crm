import { Metadata } from 'next'
import { getAllPosts, getCategories, getFeaturedPosts } from './lib'
import BlogPageClient from './BlogPageClient'

export const metadata: Metadata = {
  title: 'Blog — Insights for Nigerian Business Growth',
  description:
    'Practical strategies for Nigerian businesses: WhatsApp automation, customer reactivation, CRM, and AI-powered growth. Expert insights from Marketing4Effect.',
  openGraph: {
    title: 'Blog — Insights for Nigerian Business Growth',
    description:
      'Practical strategies for Nigerian businesses: WhatsApp automation, customer reactivation, CRM, and AI-powered growth.',
    type: 'website',
  },
}

export default function BlogPage() {
  const posts = getAllPosts()
  const categories = getCategories()
  const featured = getFeaturedPosts()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Marketing4Effect Blog',
    description:
      'Practical strategies for Nigerian businesses: WhatsApp automation, customer reactivation, CRM, and AI-powered growth.',
    url: 'https://marketing4effect.com/blog',
    publisher: {
      '@type': 'Organization',
      name: 'Marketing4Effect',
      url: 'https://marketing4effect.com',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPageClient
        posts={posts}
        categories={categories}
        featuredPosts={featured}
      />
    </>
  )
}
