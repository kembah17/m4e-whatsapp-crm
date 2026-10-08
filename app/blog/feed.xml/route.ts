import { getAllPosts } from '../../blog/lib'

export async function GET() {
  const posts = getAllPosts()
  const siteUrl = 'https://marketing4effect.com'

  const rssItems = posts
    .map((post) => {
      const { frontmatter: fm } = post
      const pubDate = new Date(fm.date).toUTCString()
      return `    <item>
      <title><![CDATA[${fm.title}]]></title>
      <description><![CDATA[${fm.description}]]></description>
      <link>${siteUrl}/blog/${fm.slug}</link>
      <guid isPermaLink="true">${siteUrl}/blog/${fm.slug}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>${fm.author}</author>
      <category>${fm.category}</category>
    </item>`
    })
    .join('\n')

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Marketing4Effect Blog</title>
    <description>Practical strategies for Nigerian businesses: WhatsApp automation, customer reactivation, CRM, and AI-powered growth.</description>
    <link>${siteUrl}/blog</link>
    <atom:link href="${siteUrl}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <language>en-ng</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
