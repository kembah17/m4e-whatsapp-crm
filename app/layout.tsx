import type { Metadata } from 'next'
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Marketing4Effect | Online Marketing for Nigerian Businesses',
  description: 'We make businesses that need you, know you. Simple, effective, measurable online marketing that scales. From strategy to your first customers in 60 days.',
  keywords: ['online marketing Nigeria', 'marketing agency Lagos', 'Marketing4Effect', 'Nigerian business marketing'],
  openGraph: {
    title: 'Marketing4Effect | Online Marketing for Nigerian Businesses',
    description: 'We make businesses that need you, know you. Simple, effective, measurable online marketing that scales.',
    type: 'website',
    locale: 'en_NG',
    siteName: 'Marketing4Effect',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marketing4Effect | Online Marketing That Works',
    description: 'We make businesses that need you, know you.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Marketing4Effect',
              description: 'Online marketing agency that builds customer-getting systems for Nigerian businesses',
              url: 'https://marketing4effect.com',
              address: { '@type': 'PostalAddress', addressCountry: 'NG', addressLocality: 'Lagos' },
              contactPoint: { '@type': 'ContactPoint', email: 'hello@marketing4effect.com' },
            }),
          }}
        />
      </head>
      <body className="font-body bg-neutral-950 text-neutral-100 antialiased">
        {children}
      </body>
    </html>
  )
}
