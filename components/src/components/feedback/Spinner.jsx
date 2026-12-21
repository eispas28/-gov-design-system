import React from "react";
const rem = (n) => `${n / 16}rem`;

/**
 * Spinner — indeterminate loading indicator in brand teal.
 */
export function Spinner({ size = 24, thickness = 3, color = "var(--ax-sea-depths)", label, className = "", style = {} }) {
  return (
    <span className={`ax-spinner ${className}`} role="status" aria-label={label || "Loading"} style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-2)", ...style }}>
      <span style={{
        width: rem(size), height: rem(size), borderRadius: "50%",
        border: `${thickness}px solid var(--ax-gray-200)`,
        borderTopColor: color, display: "inline-block",
        animation: "ax-spin 0.7s linear infinite",
      }} />
      {label ? <span style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-secondary)" }}>{label}</span> : null}
      <style>{`@keyframes ax-spin{to{transform:rotate(360deg)}}`}</style>
    </span>
  );
}

/**
 * ProgressBar — determinate horizontal progress (0–100).
 */
export function ProgressBar({ value = 0, height = 8, color = "var(--ax-sea-depths)", showLabel = false, label = "Progress", className = "", style = {} }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={`ax-progress ${className}`} role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} style={{ display: "flex", alignItems: "center", gap: "0.625rem", ...style }}>
      <div style={{ flex: 1, height, background: "var(--ax-gray-200)", borderRadius: "var(--ax-radius-full)", overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: "var(--ax-radius-full)", transition: "width .3s ease" }} />
      </div>
      {showLabel ? <span style={{ fontFamily: "var(--ax-font-base)", fontSize: "0.8125rem", color: "var(--ax-text-secondary)", minWidth: "2.125rem", textAlign: "right" }}>{pct}%</span> : null}
    </div>
  );
}
