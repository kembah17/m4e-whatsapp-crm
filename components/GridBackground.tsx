"use client";

import React from "react";

/**
 * GridBackground — Full-section background with subtle dot or grid patterns.
 *
 * Renders a pattern layer behind children with optional fade masks.
 * The pattern uses CSS background-image for zero-JS overhead.
 *
 * @example
 * <GridBackground variant="dots" fade="radial">
 *   <section className="section-premium-lg">
 *     <h2>Features</h2>
 *   </section>
 * </GridBackground>
 *
 * @example Grid with bottom fade
 * <GridBackground variant="grid" fade="bottom" opacity={0.1}>
 *   <div>Content here</div>
 * </GridBackground>
 */

export interface GridBackgroundProps {
  children: React.ReactNode;
  /** Pattern type */
  variant?: "dots" | "grid" | "none";
  /** Fade mask direction */
  fade?: "top" | "bottom" | "both" | "radial" | "none";
  /** Pattern opacity (0-1) */
  opacity?: number;
  /** Additional CSS classes */
  className?: string;
}

const patternStyles: Record<string, React.CSSProperties> = {
  dots: {
    backgroundImage:
      "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
    backgroundSize: "24px 24px",
  },
  grid: {
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
    backgroundSize: "40px 40px",
  },
  none: {},
};

const maskStyles: Record<string, string> = {
  top: "[mask-image:linear-gradient(to_bottom,transparent,black_30%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_30%)]",
  bottom:
    "[mask-image:linear-gradient(to_top,transparent,black_30%)] [-webkit-mask-image:linear-gradient(to_top,transparent,black_30%)]",
  both: "[mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]",
  radial:
    "[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]",
  none: "",
};

export function GridBackground({
  children,
  variant = "dots",
  fade = "radial",
  opacity = 0.15,
  className = "",
}: GridBackgroundProps) {
  const pattern = patternStyles[variant] || patternStyles.dots;
  const maskClass = maskStyles[fade] || "";

  return (
    <div className={`relative ${className}`}>
      {/* Pattern layer */}
      {variant !== "none" && (
        <div
          className={`absolute inset-0 pointer-events-none ${maskClass}`}
          style={{ ...pattern, opacity }}
          aria-hidden="true"
        />
      )}
      {/* Content layer */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default GridBackground;
