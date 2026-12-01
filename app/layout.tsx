import type { Metadata } from 'next'
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ChatWidget from '@/components/ChatWidget'
import GoogleAnalytics from '@/components/GoogleAnalytics'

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
    default: 'Marketing4Effect — AI-Powered Business Growth for Established Nigerian Businesses',
    template: '%s | Marketing4Effect',
  },
  description:
    'Marketing4Effect is a WhatsApp Customer Intelligence Platform for Nigerian businesses. Voice note transcription, Pidgin-aware sentiment analysis, customer trust scoring, debt tracking, invoicing, inventory, and loyalty — capabilities no other WhatsApp CRM offers. We assess your business, build the right systems, and run them for you.',
  keywords: [
    'online marketing',
    'digital marketing Nigeria',
    'business growth',
    'business growth systems',
    'Marketing4Effect',
  ],
  verification: {
    google: 'IEOrrCXlKT0sZ8R5aiZAoNISn0Arc302yoiUZPvHhsc',
  },
  openGraph: {
    title: 'Marketing4Effect — AI-Powered Business Growth for Established Nigerian Businesses',
    description:
      'We help established Nigerian businesses use AI, WhatsApp, and smart automation to find and keep more customers, run your business more smoothly, and grow revenue.',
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
        <GoogleAnalytics />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  )
}
