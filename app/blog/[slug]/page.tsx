import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllSlugs, getPostBySlug, getPostsByCategory } from '../lib'
import type { BlogPost } from '../lib'
import ArticleLayout from './ArticleLayout'
import { blogFAQs } from '@/content/blog/faq-data'

interface PageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return { title: 'Article Not Found' }

  const { frontmatter: fm } = post
  return {
    title: fm.title,
    description: fm.description,
    keywords: fm.keywords,
    authors: [{ name: fm.author }],
    openGraph: {
      title: fm.title,
      description: fm.description,
      type: 'article',
      publishedTime: fm.date,
      authors: [fm.author],
      images: fm.image
        ? [{ url: `https://marketing4effect.com${fm.image}`, alt: fm.imageAlt || fm.title }]
        : [],
    },
  }
}

export default function ArticlePage({ params }: PageProps) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  const related = getPostsByCategory(post.frontmatter.category)
    .filter((p) => p.frontmatter.slug !== post.frontmatter.slug)
    .slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    image: post.frontmatter.image
      ? `https://marketing4effect.com${post.frontmatter.image}`
      : undefined,
    datePublished: post.frontmatter.date,
    author: { '@type': 'Person', name: post.frontmatter.author },
    publisher: {
      '@type': 'Organization',
      name: 'Marketing4Effect',
      url: 'https://marketing4effect.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://marketing4effect.com/blog/${post.frontmatter.slug}`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleLayout post={post} relatedPosts={related} faqs={blogFAQs[params.slug] || []} />
    </>
  )
}
