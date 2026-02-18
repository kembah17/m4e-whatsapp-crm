import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Marketing4Effect | AI-Powered Marketing Systems for Nigerian Businesses',
    template: '%s | Marketing4Effect',
  },
  description: 'We make the people who need you, know you. AI-powered marketing systems that deliver pipeline results in 60 days for established Nigerian businesses.',
  keywords: ['digital marketing agency Nigeria', 'marketing agency Lagos', 'AI marketing Nigeria', 'lead generation Nigeria', 'B2B marketing Lagos'],
  authors: [{ name: 'Marketing4Effect' }],
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://marketing4effect.com',
    siteName: 'Marketing4Effect',
    title: 'Marketing4Effect | AI-Powered Marketing Systems for Nigerian Businesses',
    description: 'We make the people who need you, know you. AI-powered marketing systems that deliver pipeline results in 60 days.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marketing4Effect | AI-Powered Marketing Systems',
    description: 'We make the people who need you, know you.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Marketing4Effect",
              "url": "https://marketing4effect.com",
              "description": "AI-powered digital marketing agency building revenue systems for Nigerian businesses",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "NG",
                "addressLocality": "Lagos"
              },
              "sameAs": [],
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "sales",
                "availableLanguage": "English"
              }
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  )
}
