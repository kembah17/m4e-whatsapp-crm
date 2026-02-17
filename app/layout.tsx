import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: {
    default: 'Agency | AI-Powered Marketing for Nigerian Businesses',
    template: '%s | Agency',
  },
  description:
    'We make the people who need you, know you. AI-powered marketing systems that deliver qualified leads in 60 days. No lock-in contracts.',
  keywords: [
    'digital marketing agency Nigeria',
    'AI marketing Lagos',
    'lead generation Nigeria',
    'marketing agency Lagos',
    'SEO Nigeria',
    'Nigerian business marketing',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'Agency',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased text-[#1E293B] bg-white">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
