import React from "react";

/**
 * Breadcrumb — page hierarchy. `items` = [{label, href?}]; last is current.
 */
export function Breadcrumb({ items = [], separator, className = "", style = {} }) {
  const sep = separator || <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  return (
    <nav aria-label="Breadcrumb" className={`ax-breadcrumb ${className}`} style={{ ...style }}>
      <ol style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "var(--ax-space-2)", listStyle: "none", margin: 0, padding: 0, fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)" }}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-2)" }}>
              {item.href && !last ? (
                <a href={item.href} className="ax-link" style={{ color: "var(--ax-text-tertiary)", fontWeight: "var(--ax-fw-medium)", textDecoration: "none" }}>{item.label}</a>
              ) : (
                <span style={{ color: last ? "var(--ax-text-primary)" : "var(--ax-text-tertiary)", fontWeight: last ? "var(--ax-fw-semibold)" : "var(--ax-fw-medium)" }} aria-current={last ? "page" : undefined}>{item.label}</span>
              )}
              {!last ? <span style={{ color: "var(--ax-gray-400)", display: "inline-flex" }}>{sep}</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
