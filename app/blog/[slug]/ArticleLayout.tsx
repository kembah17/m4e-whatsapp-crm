import { MDXRemote } from 'next-mdx-remote/rsc'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import ShareButtons from './ShareButtons'
import type { BlogPost } from '../lib'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

interface TocItem {
  id: string
  text: string
  level: number
}

function extractToc(content: string): TocItem[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm
  const items: TocItem[] = []
  let match
  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].replace(/[*_`\[\]]/g, '').trim()
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
    items.push({ id, text, level })
  }
  return items
}

function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null
  return (
    <nav className="hidden xl:block sticky top-28 w-64 shrink-0">
      <p className="text-xs uppercase tracking-[3px] text-accent-500 font-semibold mb-4">
        On This Page
      </p>
      <ul className="space-y-2 border-l border-primary-800/50">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`block text-sm transition-colors hover:text-accent-400 ${
                item.level === 3 ? 'pl-6 text-neutral-500' : 'pl-4 text-neutral-400'
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function RelatedPostCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.frontmatter.slug}`} className="group block">
      <article className="rounded-xl border border-primary-800/50 bg-primary-900/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/30">
        <span className="inline-block px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent-400 bg-accent-500/10 rounded-full mb-2">
          {post.frontmatter.category}
        </span>
        <h4 className="font-heading text-lg font-bold text-white group-hover:text-accent-400 transition-colors">
          {post.frontmatter.title}
        </h4>
        <p className="mt-1 text-sm text-neutral-500 line-clamp-2">
          {post.frontmatter.description}
        </p>
        <p className="mt-2 text-xs text-neutral-600">{post.readingTime}</p>
      </article>
    </Link>
  )
}

const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mt-10 mb-4" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mt-10 mb-4 scroll-mt-24" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="font-heading text-xl md:text-2xl font-semibold text-white mt-8 mb-3 scroll-mt-24" {...props} />
  ),
  h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 className="font-heading text-lg font-semibold text-white mt-6 mb-2" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-neutral-300 leading-relaxed mb-5" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-accent-400 underline underline-offset-2 hover:text-accent-300 transition-colors" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc list-outside ml-6 mb-5 space-y-2 text-neutral-300" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-outside ml-6 mb-5 space-y-2 text-neutral-300" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-accent-500/50 pl-4 my-6 italic text-neutral-400" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="bg-primary-800/60 text-accent-300 px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="bg-primary-950 border border-primary-800/50 rounded-xl p-4 mb-5 overflow-x-auto text-sm" {...props} />
  ),
  hr: () => <hr className="border-primary-800/50 my-8" />,
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-white" {...props} />
  ),
  em: (props: React.HTMLAttributes<HTMLElement>) => (
    <em className="text-neutral-200" {...props} />
  ),
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto mb-5">
      <table className="w-full text-sm text-neutral-300 border-collapse" {...props} />
    </div>
  ),
  th: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th className="border border-primary-800/50 bg-primary-900/60 px-4 py-2 text-left font-semibold text-white" {...props} />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td className="border border-primary-800/50 px-4 py-2" {...props} />
  ),
}

export default function ArticleLayout({
  post,
  relatedPosts,
}: {
  post: BlogPost
  relatedPosts: BlogPost[]
}) {
  const { frontmatter: fm } = post
  const toc = extractToc(post.content)
  const articleUrl = `https://marketing4effect.com/blog/${fm.slug}`

  return (
    <div className="section-dark min-h-screen">
      {/* Article Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/40 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 md:px-6 lg:px-8 pt-28 pb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-accent-400 transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full">
              {fm.category}
            </span>
          </div>

          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {fm.title}
          </h1>

          <p className="mt-4 text-lg text-neutral-400">{fm.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
            <span>By {fm.author}</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDate(fm.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readingTime}
            </span>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      {fm.image && (
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 mb-10">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-primary-800/30 border border-primary-800/50">
            <Image
              src={fm.image}
              alt={fm.imageAlt || fm.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              priority
            />
          </div>
        </div>
      )}

      {/* Content + ToC */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-16">
        <div className="flex gap-12 justify-center">
          {/* Main Content */}
          <article className="max-w-3xl w-full min-w-0">
            <div className="mdx-content">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      rehypeSlug,
                      [rehypeAutolinkHeadings, { behavior: 'wrap' }],
                    ],
                  },
                }}
              />
            </div>

            {/* Share Buttons */}
            <div className="mt-10 pt-8 border-t border-primary-800/50">
              <ShareButtons url={articleUrl} title={fm.title} />
            </div>

            {/* Author Bio */}
            <div className="mt-10 p-6 rounded-2xl border border-primary-800/50 bg-primary-900/40">
              <p className="text-xs uppercase tracking-[3px] text-accent-500 font-semibold mb-2">
                About the Author
              </p>
              <h3 className="font-heading text-xl font-bold text-white">
                {fm.author}
              </h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                {fm.author === 'Kem Iheanacho'
                  ? 'Founder of Marketing4Effect. Helping established Nigerian businesses use WhatsApp intelligence, AI, and smart automation to find and keep more customers.'
                  : `Contributing writer at Marketing4Effect, covering ${fm.category.toLowerCase()} and business growth strategies for Nigerian businesses.`}
              </p>
            </div>
          </article>

          {/* Table of Contents Sidebar */}
          <TableOfContents items={toc} />
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-primary-800/50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
            <h2 className="font-heading text-2xl font-bold text-white mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rp) => (
                <RelatedPostCard key={rp.frontmatter.slug} post={rp} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="border-t border-primary-800/50">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white">
            Ready to Stop Losing Customers{' '}
            <span className="gradient-text-light">Through WhatsApp?</span>
          </h2>
          <p className="mt-4 text-neutral-400 max-w-xl mx-auto">
            Get a free, no-obligation review of your business technology. We\u2019ll show you exactly where you\u2019re losing customers and revenue — and how to fix it.
          </p>
          <Link href="/book" className="btn-gold mt-8 inline-flex">
            Get Your Free Business Technology Review
          </Link>
        </div>
      </section>
    </div>
  )
}
