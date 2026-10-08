"use client"

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, Clock, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react'
import type { BlogPost } from './lib'

const POSTS_PER_PAGE = 6

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full">
      {category}
    </span>
  )
}

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/blog/${post.frontmatter.slug}`} className="group block h-full">
        <article className="h-full rounded-2xl border border-primary-800/50 bg-gradient-to-br from-primary-900/60 to-primary-950/80 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-accent-500/30 hover:shadow-lg hover:shadow-primary-500/10">
          {post.frontmatter.image && (
            <div className="relative mb-4 aspect-video overflow-hidden rounded-xl bg-primary-800/30">
              <Image
                src={post.frontmatter.image}
                alt={post.frontmatter.imageAlt || post.frontmatter.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          )}
          <CategoryBadge category={post.frontmatter.category} />
          <h3 className="mt-3 font-heading text-xl font-bold text-white transition-colors group-hover:text-accent-400">
            {post.frontmatter.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-400 line-clamp-3">
            {post.frontmatter.description}
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs text-neutral-500">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.frontmatter.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime}
            </span>
          </div>
          <p className="mt-3 text-xs text-neutral-500">
            By {post.frontmatter.author}
          </p>
        </article>
      </Link>
    </motion.div>
  )
}

function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/blog/${post.frontmatter.slug}`} className="group block">
        <article className="overflow-hidden rounded-2xl border border-primary-800/50 bg-gradient-to-br from-primary-900/60 to-primary-950/80 transition-all duration-500 hover:-translate-y-2 hover:border-accent-500/30 hover:shadow-xl hover:shadow-primary-500/10 md:grid md:grid-cols-2 md:gap-0">
          {post.frontmatter.image && (
            <div className="relative aspect-video md:aspect-auto md:min-h-[320px] overflow-hidden bg-primary-800/30">
              <Image
                src={post.frontmatter.image}
                alt={post.frontmatter.imageAlt || post.frontmatter.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          )}
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <CategoryBadge category={post.frontmatter.category} />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-400">Featured</span>
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white transition-colors group-hover:text-accent-400">
              {post.frontmatter.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-400">
              {post.frontmatter.description}
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm text-neutral-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formatDate(post.frontmatter.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readingTime}
              </span>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              By {post.frontmatter.author}
            </p>
          </div>
        </article>
      </Link>
    </motion.div>
  )
}

function EmptyState() {
  return (
    <div className="text-center py-20">
      <BookOpen className="mx-auto h-16 w-16 text-primary-700" />
      <h3 className="mt-6 font-heading text-2xl font-bold text-white">
        Articles Coming Soon
      </h3>
      <p className="mt-3 text-neutral-400 max-w-md mx-auto">
        We’re preparing in-depth guides on WhatsApp business strategy, customer reactivation, and growth for Nigerian businesses. Check back soon.
      </p>
      <Link
        href="/subscribe"
        className="btn-gold mt-8 inline-flex"
      >
        Get Notified When We Publish
      </Link>
    </div>
  )
}

export default function BlogPageClient({
  posts,
  categories,
  featuredPosts,
}: {
  posts: BlogPost[]
  categories: string[]
  featuredPosts: BlogPost[]
}) {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredPosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((p) => p.frontmatter.category === activeCategory)

  const featured = featuredPosts[0] || null
  const nonFeaturedPosts = featured
    ? filteredPosts.filter((p) => p.frontmatter.slug !== featured.frontmatter.slug)
    : filteredPosts

  const totalPages = Math.max(1, Math.ceil(nonFeaturedPosts.length / POSTS_PER_PAGE))
  const paginatedPosts = nonFeaturedPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  )

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat)
    setCurrentPage(1)
  }

  return (
    <div className="section-dark min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/40 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-32 pb-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[4px] text-accent-500 font-semibold mb-4"
          >
            M4E Blog
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Insights for Nigerian{' '}
            <span className="gradient-text-light">Business Growth</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-neutral-400 max-w-2xl mx-auto"
          >
            Practical strategies for WhatsApp automation, customer reactivation, CRM, and AI-powered growth — written for established Nigerian businesses.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-24">
        {posts.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-12 justify-center">
              {['All', ...categories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/25'
                      : 'bg-primary-800/50 text-neutral-400 hover:bg-primary-800 hover:text-white border border-primary-700/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Featured Post */}
            {featured && activeCategory === 'All' && (
              <div className="mb-12">
                <FeaturedCard post={featured} />
              </div>
            )}

            {/* Post Grid */}
            {paginatedPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedPosts.map((post, i) => (
                  <PostCard key={post.frontmatter.slug} post={post} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-neutral-500">No articles in this category yet.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-4">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-neutral-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`h-10 w-10 rounded-lg text-sm font-medium transition-all duration-200 ${
                        currentPage === page
                          ? 'bg-accent-500 text-white'
                          : 'text-neutral-400 hover:bg-primary-800 hover:text-white'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-neutral-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
