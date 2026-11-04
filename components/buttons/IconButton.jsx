import React from "react";

// Icon-only Buttons/Button (Icon only=True): sm 8 / md 10 / lg 12 padding, 1.25rem icon, radius 6.
const SH = "inset 0px 0px 0px 1px rgba(10,13,18,0.18), inset 0px -2px 0px 0px rgba(10,13,18,0.05), 0px 1px 2px 0px rgba(10,13,18,0.05)";
const RING = "0px 0px 0px 2px rgb(255,255,255), 0px 0px 0px 4px rgb(8,121,144)";
const LOOK = {
  primary: { d: ["rgb(6,75,80)", SH, "rgb(248,249,250)"], h: ["rgb(8,61,65)", SH, "rgb(248,249,250)"], x: ["rgb(248,249,250)", "inset 0 0 0 1px rgb(233,234,235)", "rgb(173,181,189)"] },
  secondary: { d: ["rgb(255,255,255)", "inset 0 0 0 1px rgb(206,212,218), " + SH, "rgb(73,80,87)"], h: ["rgb(242,242,242)", "inset 0 0 0 1px rgb(206,212,218), 0px 2px 4px 0px rgba(0,0,0,0.075)", "rgb(52,58,64)"], x: ["rgb(248,249,250)", "inset 0 0 0 1px rgb(206,212,218), 0px 1px 2px 0px rgba(10,13,18,0.05)", "rgb(164,167,174)"] },
  tertiary: { d: ["transparent", null, "rgb(73,80,87)"], h: ["rgb(242,242,242)", null, "rgb(52,58,64)"], x: ["transparent", null, "rgb(164,167,174)"] },
};

/** IconButton — square icon-only button (Buttons.fig "Buttons/Button", Icon only=True). */
export function IconButton({ icon, label, variant = "tertiary", size = "md", disabled = false, style = {}, className = "", ...props }) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const L = LOOK[variant] || LOOK.tertiary;
  const [bg, sh, c] = disabled ? L.x : hover ? L.h : L.d;
  const shadow = [sh, focus && !disabled ? RING : null].filter(Boolean).join(", ") || "none";
  return (
    <button aria-label={label} title={label} disabled={disabled}
      className={`ax-btn ax-btn--${variant} ${className}`}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={(e) => { let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setFocus(v); }}
      onBlur={() => setFocus(false)}
      {...props}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
        padding: size === "sm" ? "var(--ax-space-2)" : size === "lg" ? "var(--ax-space-3)" : "0.625rem", borderRadius: "var(--ax-radius-sm)", border: "none", appearance: "none", outline: "none",
        background: bg, color: c, boxShadow: shadow,
        cursor: disabled ? "not-allowed" : "pointer", transition: "background .15s ease, box-shadow .15s ease, color .15s ease",
        ...style,
      }}>
      <span aria-hidden="true" style={{ width: "1.25rem", height: "1.25rem", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-text-lg)", lineHeight: 1 }}>{icon}</span>
    </button>
  );
}
