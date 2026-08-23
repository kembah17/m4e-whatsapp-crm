import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact — Get in Touch',
  description:
    'Contact Marketing4Effect — AI-powered business growth partner for established Nigerian businesses. Based in Abuja, Nigeria. Reach us via WhatsApp, email, or book a free business technology review.',
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
