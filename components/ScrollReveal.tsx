"use client"
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'fade'
}

export default function ScrollReveal({ children, className = '', delay = 0, direction = 'up' }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    // Mark as mounted so we can start hiding elements for animation
    setIsMounted(true)

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setHasAnimated(true), delay)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.05, rootMargin: '50px 0px -20px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  const transforms: Record<string, string> = {
    up: 'translateY(30px)',
    left: 'translateX(-30px)',
    right: 'translateX(30px)',
    fade: 'none',
  }

  // Before JS mounts: fully visible (SSR/no-JS friendly)
  // After mount but before intersection: hidden with transform
  // After intersection: animate in
  const shouldHide = isMounted && !hasAnimated

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shouldHide ? 0 : 1,
        transform: shouldHide ? transforms[direction] : 'none',
        transition: isMounted ? 'opacity 0.6s ease-out, transform 0.6s ease-out' : 'none',
      }}
    >
      {children}
    </div>
  )
}
