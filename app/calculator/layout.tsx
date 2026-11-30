import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'WhatsApp Leakage Audit — Marketing4Effect',
  description: 'This page has moved. Redirecting to our WhatsApp Leakage Audit tool.',
}

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
