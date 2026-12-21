import React from "react";

/**
 * Breadcrumb — page hierarchy, from Figma "Breadcrumbs" (Design System 2.0, node 1802:8995).
 * Text with a 16px chevron divider (#A4A7AE, aria-hidden, decorative).
 * Items: Roboto 14 semibold #495057 (8.18:1); hover #343A40 + underline; current page #064B50 (9.86:1).
 * Focus: 2px white + 2px #087990 ring.
 * Gap 8px (6px on mobile).
 * `maxItems` collapses the middle into a "…" button that expands the trail.
 * Every link has at least a 24px-tall target (WCAG 2.5.8).
 */
const ICON = {
  chevron: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ display: "block" }}>
      <path d="M6 12l4-4-4-4" stroke="#A4A7AE" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function Breadcrumb({
  items = [], maxItems, label = "Breadcrumb", className = "", style = {},
}) {
  const [expanded, setExpanded] = React.useState(false);
  const sep = ICON.chevron;

  // Build the trail; collapse the middle when asked.
  let trail = items.map((it, i) => ({ ...it, key: `i${i}`, current: i === items.length - 1 }));
  if (maxItems && !expanded && trail.length > maxItems && maxItems >= 2) {
    // Figma pattern: first › … › current
    const keepStart = 1;
    const keepEnd = Math.max(1, maxItems - keepStart);
    trail = [...trail.slice(0, keepStart), { key: "more", more: true, hidden: trail.length - keepStart - keepEnd }, ...trail.slice(trail.length - keepEnd)];
  }

  return (
    <nav aria-label={label} className={`ax-breadcrumb ${className}`} style={{ fontFamily: "var(--ax-font-base)", ...style }}>
      <ol className="ax-breadcrumb-list" style={{
        display: "flex", alignItems: "center", flexWrap: "wrap", listStyle: "none", margin: 0,
        padding: 0,
      }}>
        {trail.map((it, i) => (
          <li key={it.key} className="ax-breadcrumb-li" style={{ display: "inline-flex", alignItems: "center" }}>
            {i > 0 ? <span className="ax-breadcrumb-sep" aria-hidden="true" style={{ display: "inline-flex" }}>{sep}</span> : null}
            {it.more ? (
              <button type="button" className="ax-breadcrumb-item" aria-label={`Show ${it.hidden} more breadcrumb${it.hidden === 1 ? "" : "s"}`}
                onClick={() => setExpanded(true)}>…</button>
            ) : it.current ? (
              <span className="ax-breadcrumb-item ax-breadcrumb-item--current" aria-current="page">
                {it.label}
              </span>
            ) : (
              <a className="ax-breadcrumb-item" href={it.href || "#"} onClick={it.onClick}>{it.label}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
