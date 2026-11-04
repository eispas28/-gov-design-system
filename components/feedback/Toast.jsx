import React from "react";

const KINDS = {
  info:    { fg: "var(--ax-info-600)",    icon: "info-circle-fill" },
  success: { fg: "var(--ax-success-600)", icon: "check-circle-fill" },
  warning: { fg: "var(--ax-warning-700)", icon: "exclamation-triangle-fill" },
  danger:  { fg: "var(--ax-danger-600)",  icon: "x-circle-fill" },
};

/**
 * Toast — transient notification card. Render inside a fixed container
 * (e.g. bottom-right) for stacking. Self-contained look via inline styles.
 */
export function Toast({ kind = "info", title, children, onClose, action, className = "", style = {} }) {
  const k = KINDS[kind] || KINDS.info;
  return (
    <div role="status" className={`ax-toast ${className}`} style={{
      display: "flex", gap: "var(--ax-space-3)", alignItems: "flex-start",
      width: "22.5rem", maxWidth: "100%", padding: "0.875rem var(--ax-space-4)",
      background: "var(--ax-surface-card)", border: "1px solid var(--ax-border-subtle)",
      borderRadius: "var(--ax-radius-lg)", boxShadow: "var(--ax-shadow-lg)",
      fontFamily: "var(--ax-font-base)", ...style,
    }}>
      <span aria-hidden="true" style={{ color: k.fg, fontSize: "var(--ax-text-lg)", lineHeight: "1.25rem", flexShrink: 0 }}>
        <i className={`bi bi-${k.icon}`} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title ? <div style={{ fontWeight: "var(--ax-fw-semibold)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-primary)" }}>{title}</div> : null}
        {children ? <div style={{ fontSize: "0.8125rem", color: "var(--ax-text-secondary)", marginTop: "var(--ax-space-0-5)" }}>{children}</div> : null}
        {action ? <div style={{ marginTop: "0.625rem" }}>{action}</div> : null}
      </div>
      {onClose ? (
        <button onClick={onClose} aria-label="Close" style={{ border: "none", background: "transparent", color: "var(--ax-text-tertiary)", cursor: "pointer", padding: "var(--ax-space-0-5)" }}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      ) : null}
    </div>
  );
}
