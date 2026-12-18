import React from "react";
const rem = (n) => `${n / 16}rem`;

const COLORS = {
  brand:   { fg: "var(--ax-sea-depths)",  soft: "var(--ax-teal-50)",    ring: "var(--ax-teal-100)" },
  gray:    { fg: "var(--ax-gray-600)",    soft: "var(--ax-gray-100)",   ring: "var(--ax-gray-200)" },
  success: { fg: "var(--ax-success-600)", soft: "var(--ax-success-50)", ring: "var(--ax-success-200)" },
  warning: { fg: "var(--ax-warning-700)", soft: "var(--ax-warning-50)", ring: "var(--ax-warning-200)" },
  danger:  { fg: "var(--ax-danger-600)",  soft: "var(--ax-danger-50)",  ring: "var(--ax-danger-200)" },
  info:    { fg: "var(--ax-info-600)",    soft: "var(--ax-info-50)",    ring: "var(--ax-info-200)" },
};
const SIZES = { sm: 32, md: 40, lg: 48, xl: 56 };

/**
 * FeaturedIcon — a colored icon container used in empty states, alerts,
 * stat tiles and onboarding. `style`: "light" (soft fill) | "outline" | "solid".
 */
export function FeaturedIcon({ icon, color = "brand", size = "md", styleVariant = "light", square = false, className = "", style = {} }) {
  const c = COLORS[color] || COLORS.brand;
  const px = SIZES[size] || 40;
  const look = styleVariant === "solid"
    ? { background: c.fg, color: "#fff", border: "1px solid transparent" }
    : styleVariant === "outline"
    ? { background: "transparent", color: c.fg, border: `1px solid ${c.ring}` }
    : { background: c.soft, color: c.fg, border: "1px solid transparent" };
  return (
    <span className={`ax-featured-icon ${className}`} style={{
      width: rem(px), height: rem(px), flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center",
      borderRadius: square ? "var(--ax-radius-lg)" : "50%", fontSize: rem(px * 0.45), ...look, ...style,
    }} aria-hidden="true">{icon}</span>
  );
}
