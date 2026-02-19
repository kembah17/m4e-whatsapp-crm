"use client"
import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  // SSR and pre-hydration: render children normally, fully visible
  if (!hasMounted) {
    return <div className={className}>{children}</div>
  }

  // Post-hydration: subtle slide-up animation, content ALWAYS visible
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 1, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 16 }}
        transition={{
          duration: 0.5,
          delay,
          ease: [0.21, 0.47, 0.32, 0.98],
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
