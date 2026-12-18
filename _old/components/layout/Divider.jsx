import React from "react";
const rem = (n) => `${n / 16}rem`;

/**
 * Divider — horizontal or vertical rule, optionally with centered label text.
 */
export function Divider({ orientation = "horizontal", label, spacing = 16, className = "", style = {} }) {
  if (orientation === "vertical") {
    return <span className={`ax-divider ${className}`} aria-hidden="true" style={{ display: "inline-block", width: 1, alignSelf: "stretch", background: "var(--ax-border-subtle)", margin: `0 ${rem(spacing)}`, ...style }} />;
  }
  if (label) {
    return (
      <div className={`ax-divider ${className}`} role="separator" style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-3)", margin: `${rem(spacing)} 0`, ...style }}>
        <span style={{ flex: 1, height: 1, background: "var(--ax-border-subtle)" }} />
        <span style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-xs)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "var(--ax-tracking-wide)", color: "var(--ax-text-tertiary)" }}>{label}</span>
        <span style={{ flex: 1, height: 1, background: "var(--ax-border-subtle)" }} />
      </div>
    );
  }
  return <hr className={`ax-divider ${className}`} style={{ border: "none", height: 1, background: "var(--ax-border-subtle)", margin: `${rem(spacing)} 0`, ...style }} />;
}
