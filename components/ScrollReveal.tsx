'use client';
import { useEffect, useRef, ReactNode } from 'react';

export default function ScrollReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Ensure content is always visible first
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    // Set initial state for animation (content still visible at 0.3 opacity)
    el.style.opacity = '0.3';
    el.style.transform = 'translateY(20px)';
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={{ opacity: 1, transform: 'translateY(0)' }}>
      {children}
    </div>
  );
}
