import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact — Get in Touch',
  description:
    'Contact Marketing4Effect for AI-powered customer growth systems. Based in Abuja, Nigeria. Reach us via WhatsApp, email, or book a growth assessment.',
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
