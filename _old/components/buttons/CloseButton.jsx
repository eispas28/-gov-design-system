import React from "react";

// Buttons.fig "Buttons/Button close X" — Size sm 36 | md 40 | lg 44, padding 8, radius 8.
// Icon 20 (sm, md) / 24 (lg). Dark background variant for use on teal/midnight surfaces.
const RING = "0px 0px 0px 2px rgb(255,255,255), 0px 0px 0px 4px rgb(8,121,144)";
const DIM = { sm: [36, 20], md: [40, 20], lg: [44, 24] };

/** CloseButton — the "X" dismiss control for modals, drawers, toasts and banners. */
export function CloseButton({ size = "sm", darkBackground = false, state, label = "Close", className = "", style = {}, ...props }) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const st = state || (hover ? "hover" : focus ? "focused" : "default");
  const [box, ico] = DIM[size] || DIM.sm;
  const bg = st === "default" ? "transparent" : darkBackground ? "rgba(255,255,255,0.2)" : st === "hover" ? "rgb(250,250,250)" : "rgb(255,255,255)";
  const color = darkBackground ? "rgb(255,255,255)" : st === "default" ? "rgb(164,167,174)" : "rgb(113,118,128)";
  return (
    <button type="button" aria-label={label} title={label}
      className={`ax-close-btn ${className}`}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={(e) => { let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setFocus(v); }}
      onBlur={() => setFocus(false)}
      {...props}
      style={{
        width: box, height: box, padding: "var(--ax-space-2)", boxSizing: "border-box", borderRadius: "var(--ax-radius-md)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        border: "none", appearance: "none", outline: "none", cursor: "pointer",
        background: bg, color, boxShadow: st === "focused" ? RING : "none",
        transition: "background .12s ease, color .12s ease",
        ...style,
      }}>
      <svg width={ico} height={ico} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
    </button>
  );
}
