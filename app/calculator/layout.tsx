import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Reactivation Revenue Calculator — See Your Hidden Revenue',
  description:
    'Calculate how much revenue is sitting dormant in your existing customer database. Free tool from Marketing4Effect — AI-powered business growth partner for Nigerian businesses.',
  openGraph: {
    title: 'Reactivation Revenue Calculator — Marketing4Effect',
    description:
      'Discover the hidden revenue in your customer database. Calculate your reactivation potential in 60 seconds.',
  },
}

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
