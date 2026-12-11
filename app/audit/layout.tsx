import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'WhatsApp Leakage Audit — How Much Revenue Is Leaking Through Your WhatsApp?',
  description:
    'Free diagnostic tool: Discover the 7 ways Nigerian businesses lose revenue through unmanaged WhatsApp operations. Get your personalized leakage report in 3 minutes.',
  openGraph: {
    title: 'WhatsApp Leakage Audit — Marketing4Effect',
    description:
      'How much revenue is leaking through your WhatsApp? This 3-minute audit reveals exactly where your revenue is leaking and how much.',
  },
}

export default function AuditLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
