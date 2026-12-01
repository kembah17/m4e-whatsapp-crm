import { MetadataRoute } from 'next'
import { getAllPosts } from './blog/lib'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://marketing4effect.com'
  const lastModified = new Date()

  // Core pages - highest priority
  const corePages = [
    { url: `${baseUrl}`, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/pricing`, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/how-we-work`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/growth-methodology`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/industries`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/services`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/faq`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/ai-visibility`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/getting-started`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/audit`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/calculator`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/subscribe`, changeFrequency: 'monthly' as const, priority: 0.9 },
  ]

  // Package pages
  const packagePages = [
    { url: `${baseUrl}/packages`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/packages/customer-reactivation`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/packages/growth-engine`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/packages/online-presence`, changeFrequency: 'monthly' as const, priority: 0.8 },
  ]

  // Platform pages
  const platformPages = [
    { url: `${baseUrl}/platform`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/platform/getting-started`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/whatsapp-inbox`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/ai-chatbot`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/analytics`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/campaign-templates`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/contact-import`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/financial-tools`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/growth-tools`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/intelligence-suite`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/platform/features/ban-protection`, changeFrequency: 'monthly' as const, priority: 0.7 },
  ]

  // Blog pages
  const blogIndex = [
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly' as const, priority: 0.8 },
  ]

  const blogPosts = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.frontmatter.slug}`,
    lastModified: new Date(post.frontmatter.date),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  // Combine all pages and add lastModified to each
  const staticPages = [...corePages, ...packagePages, ...platformPages, ...blogIndex]
  return [
    ...staticPages.map((page) => ({ ...page, lastModified })),
    ...blogPosts,
  ]
}
