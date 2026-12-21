import React from "react";

/**
 * Tabs — horizontal tab bar transcribed from the Tabs Figma kit
 * ("Horizontal tabs" / "_Tab button base": Type × Size × Full width).
 *
 * type: "underline" | "button-brand" | "button-gray" | "button-white"
 *       | "button-minimal" | "button-border"   ("pill" → button-border)
 * size: "sm" (2.25rem row, 14/20 type) | "md" (2.75rem row, 16/24 type)
 */

const SIZE = {
  sm: { h: "2.25rem", font: "var(--ax-text-sm)", line: "1.25rem", badgeFont: "var(--ax-text-xs)", badgeLine: "1.125rem", badgePad: "0.125rem 0.5rem", badgeH: "1.375rem", underlineH: "2rem" },
  md: { h: "2.75rem", font: "var(--ax-text-md)", line: "1.5rem", badgeFont: "var(--ax-text-sm)", badgeLine: "1.25rem", badgePad: "0.125rem 0.625rem", badgeH: "1.5rem", underlineH: "2.25rem" },
};

/* Track (container) geometry per type — exact values from the kit. */
const TRACK = {
  underline: { gap: "var(--ax-space-3)", borderBottom: "1px solid #E9EAEB" },
  "button-brand": { gap: "var(--ax-space-1)" },
  "button-gray": { gap: "var(--ax-space-1)" },
  "button-white": { gap: "var(--ax-space-1)" },
  "button-minimal": { gap: "var(--ax-space-1)" },
  "button-border": {
    gap: "var(--ax-space-1)", padding: "var(--ax-space-1-5)", borderRadius: "var(--ax-radius-xl)",
    background: "#FAFAFA", boxShadow: "inset 0 0 0 1px #E9EAEB",
  },
};

function Badge({ value, size, brand }) {
  const s = SIZE[size];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      height: s.badgeH, padding: s.badgePad, borderRadius: "var(--ax-radius-full)", boxSizing: "border-box",
      background: "#FAFAFA",
      boxShadow: "inset 0 0 0 1px #E9EAEB",
      color: "#414651",
      fontFamily: "var(--ax-font-base)", fontSize: s.badgeFont, lineHeight: s.badgeLine,
      fontWeight: "var(--ax-fw-medium)", textAlign: "center", whiteSpace: "nowrap", flexShrink: 0,
    }}>{value}</span>
  );
}

/* Per-type button appearance for the three Current/State combinations. */
/* Per-type tab appearance. Colors from the Figma "Horizontal tabs" set (node 2196:44701):
   inactive text #495057 (8.18:1), selected brand/underline text #064B50, underline bar #087990.
   Accessibility addition: the selected button-style tab also gets a 2px #087990 bar along its bottom edge
   (5.06:1, the same teal as the underline type) so the selected state is not shown by a near-white fill
   alone (WCAG 1.4.1 / 1.4.11). Lighter than a full outline; the Figma fills and shadows stay as they are. */
const T = {
  text: "#495057", textActive: "#212529", brand: "#064B50", bar: "#087990",
  fill: "#F8F9FA", hover: "#F8F9FA", white: "#FEFEFE", line: "#E9EAEB",
};
function buttonSkin(type, size, active, hover) {
  const s = SIZE[size];
  const base = {
    height: s.h, padding: "var(--ax-space-2) var(--ax-space-3)", borderRadius: "var(--ax-radius-sm)", border: "none",
    background: "transparent", color: T.text, boxShadow: "none",
  };
  const selRing = `inset 0 -2px 0 0 ${T.bar}`;
  switch (type) {
    case "underline":
      return {
        height: s.underlineH, padding: "0 var(--ax-space-1) var(--ax-space-3)", borderRadius: 0, border: "none",
        background: "transparent", boxShadow: "none", alignItems: "center",
        borderBottom: `2px solid ${active ? T.bar : "transparent"}`,
        color: active ? T.brand : hover ? T.textActive : T.text,
      };
    case "button-brand":
      return { ...base,
        background: active || hover ? T.fill : "transparent",
        boxShadow: active ? selRing : "none",
        color: active ? T.brand : hover ? T.textActive : T.text };
    case "button-gray":
      return { ...base,
        background: active || hover ? T.fill : "transparent",
        boxShadow: active ? selRing : "none",
        color: active || hover ? T.textActive : T.text };
    case "button-white":
      return { ...base,
        background: active ? T.white : hover ? T.hover : "transparent",
        boxShadow: active ? `${selRing}, 0px 1px 3px 0px rgba(10,13,18,0.1), 0px 1px 2px -1px rgba(10,13,18,0.1)` : "none",
        color: active || hover ? T.textActive : T.text };
    case "button-minimal":
      return { ...base, borderRadius: "var(--ax-radius-md)",
        background: active || hover ? T.fill : "transparent",
        boxShadow: active ? `${selRing}, 0px 1px 2px 0px rgba(10,13,18,0.05)` : "none",
        color: active || hover ? T.textActive : T.text };
    case "button-border":
    default:
      return { ...base,
        background: active ? T.white : hover ? T.hover : "transparent",
        boxShadow: active ? `${selRing}, 0px 1px 3px 0px rgba(10,13,18,0.1), 0px 1px 2px -1px rgba(10,13,18,0.1)` : "none",
        color: active || hover ? T.textActive : T.text };
  }
}

function Tab({ item, type, size, active, fullWidth, onSelect }) {
  const [hover, setHover] = React.useState(false);
  const s = SIZE[size];
  const skin = buttonSkin(type, size, active, hover);
  const brandBadge = active && (type === "underline" || type === "button-brand");
  return (
    <button type="button" role="tab" aria-selected={active} tabIndex={active ? 0 : -1}
      aria-label={item.iconOnly ? item.label : undefined}
      className={`ax-tab ${active ? "ax-tab--active" : ""}`}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onClick={() => onSelect && onSelect()}
      onKeyDown={(e) => {
        // Tabs pattern: arrow keys / Home / End move between tabs and select them.
        const list = e.currentTarget.closest('[role="tablist"]');
        if (!list) return;
        const all = [...list.querySelectorAll('[role="tab"]:not(:disabled)')];
        const i = all.indexOf(e.currentTarget);
        const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: all.length - 1 }[e.key];
        if (to == null) return;
        e.preventDefault();
        const next = all[(to + all.length) % all.length];
        next.focus(); next.click();
      }}
      style={{
        display: "inline-flex", flexDirection: "row", gap: "var(--ax-space-2)", alignItems: "center",
        justifyContent: "center", boxSizing: "border-box", flexShrink: 0,
        flex: fullWidth ? "1 1 0" : "0 0 auto", minWidth: 0, cursor: "pointer",
        fontFamily: "var(--ax-font-base)", fontSize: s.font, lineHeight: s.line,
        fontWeight: "var(--ax-fw-semibold)", whiteSpace: "nowrap", appearance: "none",
        outline: "none", transition: "background .12s ease, color .12s ease, box-shadow .12s ease, border-color .12s ease",
        ...skin,
      }}>
      {item.icon ? <span aria-hidden="true" style={{ display: "inline-flex", flexShrink: 0 }}>{item.icon}</span> : null}
      {item.iconOnly ? null : <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>}
      {item.badge != null ? <Badge value={item.badge} size={size} brand={brandBadge} /> : null}
    </button>
  );
}

export function Tabs({
  tabs = [], value, onChange,
  type, variant = "underline", size = "md", fullWidth = false,
  className = "", style = {},
}) {
  const t = type || (variant === "pill" ? "button-border" : variant);
  const track = TRACK[t] || TRACK["button-gray"];
  return (
    <div className={`ax-tabs ax-tabs--${t} ${className}`} role="tablist" style={{
      display: fullWidth ? "flex" : "inline-flex", flexDirection: "row",
      alignItems: t === "underline" ? "flex-start" : "center",
      gap: track.gap, padding: track.padding || 0,
      borderRadius: track.borderRadius || 0,
      background: track.background || "transparent",
      boxShadow: track.boxShadow || "none",
      borderBottom: track.borderBottom || "none",
      boxSizing: "border-box", ...style,
    }}>
      {tabs.map((item) => {
        const v = item.value ?? item.label;
        return (
          <Tab key={v} item={item} type={t} size={size} fullWidth={fullWidth}
            active={v === value} onSelect={() => onChange && onChange(v)} />
        );
      })}
    </div>
  );
}
