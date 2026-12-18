import React from "react";
const rem = (n) => `${n / 16}rem`;

// Design system.fig Badge — [bg, border, text, dot/icon, close-x]
const COLORS = {
  gray:     { bg: "#FAFAFA", bd: "#E9EAEB", fg: "#414651", dot: "#717680", x: "#A4A7AE" },
  brand:    { bg: "var(--ax-teal-50)", bd: "var(--ax-teal-100)", fg: "var(--ax-sea-depths)", dot: "var(--ax-aqua)", x: "var(--ax-teal-300)" },
  grayBlue: { bg: "#F8F9FC", bd: "#D5D9EB", fg: "#363F72", dot: "#4E5BA6", x: "#717BBC" },
  success:  { bg: "#ECFDF3", bd: "#ABEFC6", fg: "#067647", dot: "#17B26A", x: "#47CD89" },
  warning:  { bg: "#FFFAEB", bd: "#FEDF89", fg: "#B54708", dot: "#F79009", x: "#FDB022" },
  danger:   { bg: "#FEF3F2", bd: "#FECDCA", fg: "#B42318", dot: "#F04438", x: "#F97066" },
  info:     { bg: "#F0F9FF", bd: "#B9E6FE", fg: "#026AA2", dot: "#0BA5EC", x: "#36BFFA" },
  blue:     { bg: "#EFF8FF", bd: "#B2DDFF", fg: "#175CD3", dot: "#2E90FA", x: "#53B1FD" },
  indigo:   { bg: "#EEF4FF", bd: "#C7D7FE", fg: "#3538CD", dot: "#6172F3", x: "#8098F9" },
  purple:   { bg: "#F4F3FF", bd: "#D9D6FE", fg: "#5925DC", dot: "#7A5AF8", x: "#9B8AFB" },
  pink:     { bg: "#FDF2FA", bd: "#FCCEEE", fg: "#C11574", dot: "#EE46BC", x: "#F670C7" },
  orange:   { bg: "#FEF6EE", bd: "#F9DBAF", fg: "#B93815", dot: "#EF6820", x: "#F38744" },
};
const SOLID = {
  gray: "#717680", brand: "var(--ax-sea-depths)", grayBlue: "#4E5BA6", success: "#17B26A", warning: "#F79009", danger: "#F04438",
  info: "#0BA5EC", blue: "#2E90FA", indigo: "#6172F3", purple: "#7A5AF8", pink: "#EE46BC", orange: "#EF6820",
};
// h = horizontal padding for pill / badge shape
const SIZES = {
  sm: { v: 2, hp: 8, hb: 6, fontSize: "var(--ax-text-xs)", lh: "1.125rem", icon: 12 },
  md: { v: 2, hp: 10, hb: 8, fontSize: "var(--ax-text-sm)", lh: "1.25rem", icon: 12 },
  lg: { v: 4, hp: 12, hb: 10, fontSize: "var(--ax-text-sm)", lh: "1.25rem", icon: 14 },
};
const Arrow = ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.33 8h9.34M8 3.33 12.67 8 8 12.67" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Close = ({ s }) => <svg width={s} height={s} viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M9 3 3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const icoWrap = (s, color) => ({ display: "inline-flex", width: rem(s), height: rem(s), flexShrink: 0, color, alignItems: "center", justifyContent: "center" });

/**
 * Badge — status / count label (Design system.fig "Badge").
 * Shapes: pill (default) · badge (pill={false}, 0.375rem radius) · modern (white fill, #D5D7DA outline, shadow-xs).
 * Icons: dot · iconLeading · iconTrailing · onClose (x) · iconOnly. 12 colors, sm/md/lg.
 */
export function Badge({ children, color = "gray", size = "md", pill = true, dot = false, solid = false, modern = false, iconLeading, iconTrailing, iconOnly, onClose, className = "", style = {} }) {
  const c = COLORS[color] || COLORS.gray;
  const s = SIZES[size] || SIZES.md;
  const h = pill && !modern ? s.hp : s.hb;
  const showDot = dot;
  const lead = showDot || iconLeading;
  const fg = solid ? "#fff" : modern ? "#414651" : c.fg;
  const accent = solid ? "#fff" : c.dot;
  const padding = iconOnly ? "0.3125rem" : `${rem(s.v)} ${rem(onClose ? h - 5 : iconTrailing ? h - 2 : h)} ${rem(s.v)} ${rem(lead ? h - 2 : h)}`;
  return (
    <span className={`ax-badge ${className}`} style={{
      display: "inline-flex", alignItems: "center", gap: showDot ? "var(--ax-space-1)" : "var(--ax-space-0-5)", boxSizing: "border-box",
      padding, fontFamily: "var(--ax-font-base)", fontSize: s.fontSize,
      fontWeight: "var(--ax-fw-medium)", lineHeight: s.lh,
      color: fg, background: solid ? SOLID[color] : modern ? "#fff" : c.bg,
      boxShadow: solid ? "none" : modern ? "inset 0 0 0 1px #D5D7DA, 0px 1px 2px rgba(10,13,18,0.05)" : `inset 0 0 0 1px ${c.bd}`,
      borderRadius: pill && !modern ? "var(--ax-radius-full)" : "var(--ax-radius-sm)", whiteSpace: "nowrap", ...style,
    }}>
      {showDot ? <span style={{ width: "0.375rem", height: "0.375rem", margin: "0.0625rem", borderRadius: "50%", background: accent, flexShrink: 0 }} /> : null}
      {iconLeading ? <span style={icoWrap(s.icon, accent)}>{iconLeading}</span> : null}
      {iconOnly ? <span style={icoWrap(s.icon, accent)}>{iconOnly}</span> : children}
      {iconTrailing ? <span style={icoWrap(s.icon, accent)}>{iconTrailing}</span> : null}
      {onClose ? <button type="button" onClick={onClose} aria-label="Remove" style={{ display: "inline-flex", padding: "var(--ax-space-0-5)", border: "none", background: "transparent", cursor: "pointer", color: solid ? "#fff" : "var(--ax-icon-close)", borderRadius: pill && !modern ? "var(--ax-radius-full)" : "0.1875rem" }}><Close s={12} /></button> : null}
    </span>
  );
}

/**
 * BadgeGroup — badge + message in one pill (Design system.fig "Badge group").
 * position "leading": [badge] message →   "trailing": message → [badge]
 */
export function BadgeGroup({ badge, children, color = "brand", position = "leading", modern = false, arrow = true, size = "md", className = "", style = {} }) {
  const c = COLORS[color] || COLORS.gray;
  const sm = size === "sm";
  const lead = position !== "trailing";
  const inner = badge != null ? <Badge color={color} size="sm" style={{ background: "#fff", flexShrink: 0 }}>{badge}</Badge> : null;
  return (
    <span className={`ax-badge-group ${className}`} style={{
      display: "inline-flex", alignItems: "center", gap: "var(--ax-space-2)", boxSizing: "border-box",
      padding: lead ? (sm ? "0.125rem 0.5rem 0.125rem 0.125rem" : "0.25rem 0.5rem 0.25rem 0.25rem") : (sm ? "0.125rem 0.125rem 0.125rem 0.5rem" : "0.25rem 0.25rem 0.25rem 0.5rem"),
      borderRadius: "var(--ax-radius-full)", background: modern ? "#fff" : c.bg,
      boxShadow: `inset 0 0 0 1px ${modern ? "#D5D7DA" : c.bd}`, fontFamily: "var(--ax-font-base)",
    }}>
      {lead ? inner : null}
      <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-1)", fontWeight: 500, fontSize: "var(--ax-text-xs)", lineHeight: "1.125rem", color: modern ? "var(--ax-gray-700)" : c.fg }}>
        {children}{arrow ? <Arrow /> : null}
      </span>
      {lead ? null : inner}
    </span>
  );
}

/**
 * Tag — removable chip (e.g. selected filters).
 */
export function Tag({ children, onRemove, color = "gray", className = "", style = {} }) {
  const c = COLORS[color] || COLORS.gray;
  return (
    <span className={`ax-tag ${className}`} style={{
      display: "inline-flex", alignItems: "center", gap: "var(--ax-space-1-5)",
      padding: "var(--ax-space-1) var(--ax-space-1-5) var(--ax-space-1) 0.625rem", fontFamily: "var(--ax-font-base)", fontSize: "0.8125rem",
      color: c.fg, background: c.bg, border: `1px solid ${c.bd}`,
      borderRadius: "var(--ax-radius-sm)", ...style,
    }}>
      {children}
      {onRemove ? (
        <button onClick={onRemove} aria-label="Remove" style={{ display: "inline-flex", border: "none", background: "transparent", color: "var(--ax-icon-close)", cursor: "pointer", padding: "var(--ax-space-0-5)", borderRadius: "0.1875rem", opacity: 0.7 }}>
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      ) : null}
    </span>
  );
}
