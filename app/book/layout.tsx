import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Get Your Free Business Technology Review',
  description:
    "Schedule a free business technology review with Marketing4Effect. We'll analyze your customer base and show you exactly how to generate more revenue from your existing relationships.",
}

export default function BookLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
