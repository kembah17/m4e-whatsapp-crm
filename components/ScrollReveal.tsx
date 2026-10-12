"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * ScrollReveal — Intersection Observer-based entrance animation wrapper.
 *
 * Wraps children and triggers an entrance animation when the element
 * scrolls into view. Uses the Intersection Observer API for performance
 * (no scroll event listeners).
 *
 * Respects `prefers-reduced-motion` — animations are disabled automatically.
 *
 * @example
 * <ScrollReveal animation="fade-up" delay={200}>
 *   <FeatureCard ... />
 * </ScrollReveal>
 *
 * @example Staggered grid items
 * {items.map((item, i) => (
 *   <ScrollReveal key={i} animation="fade-up" delay={i * 100}>
 *     <Card {...item} />
 *   </ScrollReveal>
 * ))}
 */

export interface ScrollRevealProps {
  children: React.ReactNode;
  /** Animation type */
  animation?:
    | "fade-up"
    | "fade-down"
    | "fade-left"
    | "fade-right"
    | "scale"
    | "none";
  /** Delay before animation starts (ms) */
  delay?: number;
  /** Animation duration (ms) */
  duration?: number;
  /** Intersection observer threshold (0-1) */
  threshold?: number;
  /** Only animate once (don’t re-animate on scroll back) */
  once?: boolean;
  /** Additional CSS classes */
  className?: string;
}

const animationMap: Record<
  string,
  { initial: React.CSSProperties; animate: React.CSSProperties }
> = {
  "fade-up": {
    initial: { opacity: 0, transform: "translateY(20px)" },
    animate: { opacity: 1, transform: "translateY(0)" },
  },
  "fade-down": {
    initial: { opacity: 0, transform: "translateY(-20px)" },
    animate: { opacity: 1, transform: "translateY(0)" },
  },
  "fade-left": {
    initial: { opacity: 0, transform: "translateX(20px)" },
    animate: { opacity: 1, transform: "translateX(0)" },
  },
  "fade-right": {
    initial: { opacity: 0, transform: "translateX(-20px)" },
    animate: { opacity: 1, transform: "translateX(0)" },
  },
  scale: {
    initial: { opacity: 0, transform: "scale(0.95)" },
    animate: { opacity: 1, transform: "scale(1)" },
  },
  none: {
    initial: {},
    animate: {},
  },
};

export function ScrollReveal({
  children,
  animation = "fade-up",
  delay = 0,
  duration = 600,
  threshold = 0.1,
  once = true,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(el);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once, prefersReducedMotion]);

  const anim = animationMap[animation] || animationMap["fade-up"];

  const style: React.CSSProperties = prefersReducedMotion
    ? {}
    : {
        ...(isVisible ? anim.animate : anim.initial),
        transition: `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
        willChange: isVisible ? "auto" : "opacity, transform",
      };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

export default ScrollReveal;
