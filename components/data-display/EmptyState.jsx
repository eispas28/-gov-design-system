import React from "react";

/**
 * EmptyState — friendly placeholder for empty lists/searches.
 * Provide an icon (Bootstrap-Icon node), title, description and an action.
 */
export function EmptyState({ icon, title, description, action, className = "", style = {} }) {
  return (
    <div className={`ax-empty ${className}`} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "var(--ax-space-1-5)", padding: "2.75rem var(--ax-space-6)", fontFamily: "var(--ax-font-base)", ...style }}>
      <span style={{ width: "3.25rem", height: "3.25rem", borderRadius: "var(--ax-radius-full)", background: "var(--ax-teal-50)", color: "var(--ax-sea-depths)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-h4)", marginBottom: "var(--ax-space-1-5)" }}>
        {icon || <i className="bi bi-inbox" />}
      </span>
      <div style={{ fontFamily: "var(--ax-font-heading)", fontSize: "var(--ax-text-md)", fontWeight: 600, color: "var(--ax-text-primary)" }}>{title}</div>
      {description ? <div style={{ fontSize: "var(--ax-text-sm)", color: "var(--ax-text-tertiary)", maxWidth: "22.5rem" }}>{description}</div> : null}
      {action ? <div style={{ marginTop: "var(--ax-space-3)" }}>{action}</div> : null}
    </div>
  );
}
