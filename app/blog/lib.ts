import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

export interface BlogFrontmatter {
  title: string
  slug: string
  description: string
  date: string
  author: string
  category: string
  tags: string[]
  keywords: string[]
  image: string
  imageAlt: string
  featured: boolean
}

export interface BlogPost {
  frontmatter: BlogFrontmatter
  content: string
  readingTime: string
  readingTimeMinutes: number
}

function parseMdxFile(filename: string): BlogPost | null {
  try {
    const filePath = path.join(BLOG_DIR, filename)
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(fileContent)
    const stats = readingTime(content)

    return {
      frontmatter: {
        title: data.title || '',
        slug: data.slug || filename.replace(/\.mdx?$/, ''),
        description: data.description || '',
        date: data.date || '',
        author: data.author || 'Marketing4Effect',
        category: data.category || 'Uncategorized',
        tags: data.tags || [],
        keywords: data.keywords || [],
        image: data.image || '',
        imageAlt: data.imageAlt || '',
        featured: data.featured || false,
      },
      content,
      readingTime: stats.text,
      readingTimeMinutes: Math.ceil(stats.minutes),
    }
  } catch {
    return null
  }
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return []

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.mdx'))
  const posts = files
    .map((f) => parseMdxFile(f))
    .filter((p): p is BlogPost => p !== null)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    )

  return posts
}

export function getPostBySlug(slug: string): BlogPost | null {
  const posts = getAllPosts()
  return posts.find((p) => p.frontmatter.slug === slug) || null
}

export function getCategories(): string[] {
  const posts = getAllPosts()
  const categories = new Set(posts.map((p) => p.frontmatter.category))
  return Array.from(categories).sort()
}

export function getPostsByCategory(category: string): BlogPost[] {
  const posts = getAllPosts()
  return posts.filter((p) => p.frontmatter.category === category)
}

export function getFeaturedPosts(): BlogPost[] {
  const posts = getAllPosts()
  return posts.filter((p) => p.frontmatter.featured)
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.frontmatter.slug)
}
