import type { Metadata } from 'next'
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import VoiceWidget from '@/components/VoiceWidget'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'Marketing4Effect — We Help Nigerian Businesses Find and Keep More Customers',
    template: '%s | Marketing4Effect',
  },
  description:
    'Marketing4Effect builds AI-powered customer growth systems for Nigerian businesses. We bring back your old customers, build your online presence, and set up systems that keep your business growing bigger every month.',
  keywords: [
    'online marketing',
    'digital marketing Nigeria',
    'business growth',
    'marketing agency',
    'Marketing4Effect',
  ],
  openGraph: {
    title: 'Marketing4Effect — We Help Nigerian Businesses Find and Keep More Customers',
    description:
      'We bring back your old customers, build your online presence, and set up systems that keep your business growing bigger every month.',
    type: 'website',
    locale: 'en_NG',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <VoiceWidget />
      </body>
    </html>
  )
}
