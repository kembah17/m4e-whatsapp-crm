import type { Metadata } from 'next'
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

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
  title: 'Marketing4Effect | We Make Businesses That Need You, Know You',
  description: 'Simple, effective, measurable online marketing that scales. From your first strategy session to your first customers in 60 days.',
  keywords: ['online marketing Nigeria', 'marketing agency Lagos', 'Marketing4Effect', 'Nigerian business marketing'],
  openGraph: {
    title: 'Marketing4Effect | Online Marketing for Nigerian Businesses',
    description: 'We make businesses that need you, know you. Simple, effective, measurable online marketing that scales.',
    type: 'website',
    locale: 'en_NG',
    siteName: 'Marketing4Effect',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="font-body text-neutral-800 bg-white antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
