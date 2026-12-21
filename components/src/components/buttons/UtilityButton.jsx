import React from "react";
const rem = (n) => `${n / 16}rem`;

// Buttons.fig "Buttons/Button utility" — Size xs (1rem icon) | sm (1.25rem icon), Hierarchy secondary | tertiary,
// State default | hover | focused | disabled. Padding 6, radius 6.
const SH = "inset 0px 0px 0px 1px rgba(10,13,18,0.18), inset 0px -2px 0px 0px rgba(10,13,18,0.05), 0px 1px 2px 0px rgba(10,13,18,0.05)";
const RING = "0 0 0 2px #ffffff, 0 0 0 4px var(--ax-cyan-700)"; // same focus ring as Button (Buttons.fig)

function look(h, st) {
  if (h === "secondary") {
    if (st === "disabled") return { bg: "rgb(248,249,250)", sh: "inset 0 0 0 1px rgb(206,212,218), 0px 1px 2px 0px rgba(10,13,18,0.05)", c: "rgb(206,212,218)" };
    if (st === "hover") return { bg: "rgb(242,242,242)", sh: "inset 0 0 0 1px var(--ax-border-button), " + SH, c: "rgb(73,80,87)" };
    if (st === "focused") return { bg: "rgb(255,255,255)", sh: "inset 0 0 0 1px var(--ax-border-button), " + SH + ", " + RING, c: "rgb(113,118,128)" };
    return { bg: "rgb(255,255,255)", sh: "inset 0 0 0 1px var(--ax-border-button), " + SH, c: "rgb(113,118,128)" };
  }
  if (st === "disabled") return { bg: "transparent", sh: "none", c: "rgb(206,212,218)" };
  if (st === "hover") return { bg: "rgb(242,242,242)", sh: "none", c: "rgb(73,80,87)" };
  if (st === "focused") return { bg: "rgb(255,255,255)", sh: RING, c: "rgb(113,118,128)" };
  return { bg: "transparent", sh: "none", c: "rgb(113,118,128)" };
}

/** UtilityButton — compact icon-only utility control (copy, edit, more …). */
export function UtilityButton({ icon, label, size = "sm", hierarchy = "secondary", state, disabled = false, className = "", style = {}, ...props }) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const st = (focus && !disabled) ? "focused" : state || (disabled ? "disabled" : hover ? "hover" : "default");
  const L = look(hierarchy, st);
  const ico = size === "xs" ? 16 : 20;
  return (
    <button type="button" aria-label={label} title={label} disabled={disabled || st === "disabled"}
      className={`ax-utility-btn ${className}`}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={(e) => { let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setFocus(v); }}
      onBlur={() => setFocus(false)}
      {...props}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
        padding: "var(--ax-space-1-5)", borderRadius: "var(--ax-radius-sm)", border: "none", appearance: "none", outline: "none",
        background: L.bg, boxShadow: L.sh, color: L.c,
        cursor: st === "disabled" ? "not-allowed" : "pointer", transition: "background .12s ease, box-shadow .12s ease, color .12s ease",
        ...style,
      }}>
      <span aria-hidden="true" style={{ width: rem(ico), height: rem(ico), display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: rem(ico - 2), lineHeight: 1 }}>{icon}</span>
    </button>
  );
}
