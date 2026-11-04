import React from "react";

/**
 * Navbar — horizontal top navigation bar. Logo (left), links (center),
 * actions (right). Generic app/marketing bar, distinct from the portal masthead.
 * `links`: [{label, href, active}]. `brand` and `actions` are nodes.
 */
export function Navbar({ brand, links = [], actions, className = "", style = {} }) {
  return (
    <nav className={`ax-navbar ${className}`} style={{
      display: "flex", alignItems: "center", gap: "var(--ax-space-6)", height: "4rem", padding: "0 var(--ax-space-6)",
      background: "var(--ax-surface-card)", borderBottom: "1px solid var(--ax-border-subtle)",
      fontFamily: "var(--ax-font-base)", ...style,
    }}>
      <div style={{ display: "inline-flex", alignItems: "center", flexShrink: 0 }}>{brand}</div>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-1)", flex: 1 }}>
        {links.map((l, i) => (
          <a key={i} href={l.href || "#"} className="ax-navlink" style={{
            padding: "var(--ax-space-2) var(--ax-space-3)", borderRadius: "var(--ax-radius-md)", fontSize: "var(--ax-text-sm)",
            fontWeight: l.active ? 600 : 500, textDecoration: "none",
            color: l.active ? "var(--ax-sea-depths)" : "var(--ax-text-secondary)",
            background: l.active ? "var(--ax-teal-50)" : "transparent",
          }}>{l.label}</a>
        ))}
      </div>
      <div style={{ display: "inline-flex", alignItems: "center", gap: "0.625rem", flexShrink: 0 }}>{actions}</div>
    </nav>
  );
}
