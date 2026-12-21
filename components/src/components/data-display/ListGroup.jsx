import React from "react";

/**
 * ListGroup — bordered vertical list of rows. Compose with ListItem.
 */
export function ListGroup({ children, className = "", style = {} }) {
  return (
    <div className={`ax-list-group ${className}`} style={{ border: "1px solid var(--ax-border-subtle)", borderRadius: "var(--ax-radius-lg)", overflow: "hidden", background: "var(--ax-surface-card)", fontFamily: "var(--ax-font-base)", ...style }}>
      {React.Children.map(children, (child, i) => child ? React.cloneElement(child, { _first: i === 0 }) : child)}
    </div>
  );
}

/**
 * ListItem — a single row: optional leading media, title/subtitle, trailing.
 */
export function ListItem({ leading, title, subtitle, trailing, onClick, active = false, _first, className = "", style = {} }) {
  return (
    <div onClick={onClick} {...(onClick ? { role: "button", "aria-current": active || undefined, tabIndex: 0, onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(e); } } } : {})} className={`ax-list-item ${onClick ? "ax-row--hover" : ""} ${className}`}
      style={{
        display: "flex", alignItems: "center", gap: "var(--ax-space-3)", padding: "var(--ax-space-3) var(--ax-space-4)",
        borderTop: _first ? "none" : "0.0625rem solid var(--ax-border-subtle)",
        background: active ? "var(--ax-teal-50)" : "transparent",
        cursor: onClick ? "pointer" : "default", ...style,
      }}>
      {leading ? <span style={{ display: "inline-flex", flexShrink: 0 }}>{leading}</span> : null}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "var(--ax-text-sm)", fontWeight: 600, color: "var(--ax-text-primary)" }}>{title}</div>
        {subtitle ? <div style={{ fontSize: "0.8125rem", color: "var(--ax-text-tertiary)", marginTop: "0.0625rem" }}>{subtitle}</div> : null}
      </div>
      {trailing ? <span style={{ display: "inline-flex", flexShrink: 0, color: "var(--ax-text-tertiary)" }}>{trailing}</span> : null}
    </div>
  );
}
