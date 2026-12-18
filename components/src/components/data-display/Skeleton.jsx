import React from "react";

/**
 * Skeleton — shimmering placeholder for loading content.
 * `variant`: "text" | "rect" | "circle". Compose several for a card skeleton.
 */
export function Skeleton({ variant = "text", width, height, radius, className = "", style = {} }) {
  const base = {
    text: { width: width || "100%", height: height || "0.75rem", borderRadius: "var(--ax-radius-xs)" },
    rect: { width: width || "100%", height: height || "5rem", borderRadius: radius || "var(--ax-radius-md)" },
    circle: { width: width || "2.5rem", height: height || width || "2.5rem", borderRadius: "50%" },
  }[variant];
  return (
    <span className={`ax-skeleton ${className}`} aria-hidden="true" style={{
      display: "block",
      background: "linear-gradient(90deg, var(--ax-gray-100) 25%, var(--ax-gray-200) 37%, var(--ax-gray-100) 63%)",
      backgroundSize: "400% 100%",
      animation: "ax-shimmer 1.4s ease infinite",
      ...base, ...style,
    }}>
      <style>{`@keyframes ax-shimmer{0%{background-position:100% 0}100%{background-position:0 0}}`}</style>
    </span>
  );
}
