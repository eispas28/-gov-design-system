import React from "react";

const KINDS = {
  info:    { bg: "var(--ax-info-50)",    bd: "var(--ax-info-200)",    fg: "var(--ax-info-700)",    icon: "info-circle-fill" },
  success: { bg: "var(--ax-success-50)", bd: "var(--ax-success-200)", fg: "var(--ax-success-600)", icon: "check-circle-fill" },
  warning: { bg: "var(--ax-warning-50)", bd: "var(--ax-warning-200)", fg: "var(--ax-warning-700)", icon: "exclamation-triangle-fill" },
  danger:  { bg: "var(--ax-danger-50)",  bd: "var(--ax-danger-200)",  fg: "var(--ax-danger-600)",  icon: "x-circle-fill" },
  brand:   { bg: "var(--ax-teal-50)",    bd: "var(--ax-teal-100)",    fg: "var(--ax-sea-depths)",  icon: "stars" },
};

/**
 * Alert — inline contextual message. Uses Bootstrap Icons by default
 * (pass your own `icon` node to override). Optional title + dismiss.
 */
export function Alert({ kind = "info", title, children, icon, onDismiss, className = "", style = {} }) {
  const k = KINDS[kind] || KINDS.info;
  return (
    <div role="alert" className={`ax-alert ${className}`} style={{
      display: "flex", gap: "var(--ax-space-3)", padding: "0.875rem var(--ax-space-4)",
      background: k.bg, border: `1px solid ${k.bd}`, borderRadius: "var(--ax-radius-lg)",
      fontFamily: "var(--ax-font-base)", color: "var(--ax-text-primary)", ...style,
    }}>
      <span aria-hidden="true" style={{ color: k.fg, fontSize: "var(--ax-text-lg)", lineHeight: "1.375rem", flexShrink: 0 }}>
        {icon || <i className={`bi bi-${k.icon}`} />}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title ? <div style={{ fontWeight: "var(--ax-fw-semibold)", fontSize: "var(--ax-text-sm)", marginBottom: children ? "var(--ax-space-0-5)" : 0 }}>{title}</div> : null}
        {children ? <div style={{ fontSize: "var(--ax-text-sm)", color: "var(--ax-text-secondary)" }}>{children}</div> : null}
      </div>
      {onDismiss ? (
        <button onClick={onDismiss} aria-label="Dismiss" style={{ border: "none", background: "transparent", color: "var(--ax-text-tertiary)", cursor: "pointer", padding: "var(--ax-space-0-5)", height: "fit-content" }}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      ) : null}
    </div>
  );
}
