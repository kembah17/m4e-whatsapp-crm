"use client";

import React from "react";

/**
 * SectionDivider — Decorative divider between page sections.
 *
 * @example
 * <SectionDivider variant="gradient" />
 *
 * @example Glow divider with custom color
 * <SectionDivider variant="glow" color="rgba(212, 175, 55, 0.5)" />
 */

export interface SectionDividerProps {
  /** Divider visual style */
  variant?: "gradient" | "glow" | "fade" | "dots";
  /** Custom color (CSS color value) */
  color?: string;
  /** Additional CSS classes */
  className?: string;
}

export function SectionDivider({
  variant = "gradient",
  color,
  className = "",
}: SectionDividerProps) {
  if (variant === "gradient") {
    return (
      <div className={`w-full py-px ${className}`}>
        <div
          className="h-px w-full max-w-4xl mx-auto"
          style={{
            background: color
              ? `linear-gradient(90deg, transparent, ${color}, transparent)`
              : "linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.5), transparent)",
          }}
        />
      </div>
    );
  }

  if (variant === "glow") {
    const glowColor = color || "rgba(99, 102, 241, 0.4)";
    return (
      <div className={`w-full py-4 ${className}`}>
        <div
          className="h-px w-full max-w-2xl mx-auto"
          style={{
            background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
            boxShadow: `0 0 20px 2px ${glowColor}`,
          }}
        />
      </div>
    );
  }

  if (variant === "fade") {
    return (
      <div className={`w-full py-px ${className}`}>
        <div
          className="h-px w-full"
          style={{
            background: color
              ? `linear-gradient(90deg, transparent 5%, ${color} 50%, transparent 95%)`
              : "linear-gradient(90deg, transparent 5%, rgba(255,255,255,0.08) 50%, transparent 95%)",
          }}
        />
      </div>
    );
  }

  if (variant === "dots") {
    return (
      <div className={`w-full py-4 flex justify-center gap-1.5 ${className}`}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1 h-1 rounded-full"
            style={{
              backgroundColor: color || "rgba(255, 255, 255, 0.2)",
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}

export default SectionDivider;
