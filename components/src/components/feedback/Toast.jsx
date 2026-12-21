import React from "react";

// Featured icons (38×38, from the Figma Notification component) for success, error and warning.
const FEATURED = {
  success: (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <g opacity="0.3"><path d="M19 6C26.1797 6 32 11.8203 32 19C32 26.1797 26.1797 32 19 32C11.8203 32 6 26.1797 6 19C6 11.8203 11.8203 6 19 6Z" stroke="#198754" strokeWidth="2" /></g>
      <g opacity="0.1"><path d="M19 1C28.9411 1 37 9.05887 37 19C37 28.9411 28.9411 37 19 37C9.05887 37 1 28.9411 1 19C1 9.05887 9.05887 1 19 1Z" stroke="#198754" strokeWidth="2" /></g>
      <path d="M15.25 19L17.75 21.5L22.75 16.5M27.3333 19C27.3333 23.6023 23.6023 27.3333 19 27.3333C14.3976 27.3333 10.6666 23.6023 10.6666 19C10.6666 14.3976 14.3976 10.6666 19 10.6666C23.6023 10.6666 27.3333 14.3976 27.3333 19Z" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" stroke="#198754" />
    </svg>
  ),
  danger: (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <g opacity="0.3"><path d="M19 6C26.1797 6 32 11.8203 32 19C32 26.1797 26.1797 32 19 32C11.8203 32 6 26.1797 6 19C6 11.8203 11.8203 6 19 6Z" stroke="#DC3545" strokeWidth="2" /></g>
      <g opacity="0.1"><path d="M19 1C28.9411 1 37 9.05887 37 19C37 28.9411 28.9411 37 19 37C9.05887 37 1 28.9411 1 19C1 9.05887 9.05887 1 19 1Z" stroke="#DC3545" strokeWidth="2" /></g>
      <path d="M19 15.6667V19M19 22.3334H19.0083M27.3333 19C27.3333 23.6024 23.6023 27.3334 19 27.3334C14.3976 27.3334 10.6666 23.6024 10.6666 19C10.6666 14.3976 14.3976 10.6667 19 10.6667C23.6023 10.6667 27.3333 14.3976 27.3333 19Z" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" stroke="#DC3545" />
    </svg>
  ),
  warning: (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <g opacity="0.3"><path d="M19 6C26.1797 6 32 11.8203 32 19C32 26.1797 26.1797 32 19 32C11.8203 32 6 26.1797 6 19C6 11.8203 11.8203 6 19 6Z" stroke="#DC6803" strokeWidth="2" /></g>
      <g opacity="0.1"><path d="M19 1C28.9411 1 37 9.05887 37 19C37 28.9411 28.9411 37 19 37C9.05887 37 1 28.9411 1 19C1 9.05887 9.05887 1 19 1Z" stroke="#DC6803" strokeWidth="2" /></g>
      <path d="M19 15.6666V19M19 22.3333H19.0083M27.3333 19C27.3333 23.6023 23.6023 27.3333 19 27.3333C14.3976 27.3333 10.6666 23.6023 10.6666 19C10.6666 14.3976 14.3976 10.6666 19 10.6666C23.6023 10.6666 27.3333 14.3976 27.3333 19Z" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" stroke="#FD7E14" />
    </svg>
  ),
};
FEATURED.error = FEATURED.danger;

function dsPart(name) {
  const ns = typeof window !== "undefined" ? window.ApostilleXpressDesignSystem_141fbe : null;
  return ns && ns[name];
}

const KINDS = {
  info:    { fg: "var(--ax-info-600)",    icon: "info-circle-fill" },
  success: { fg: "var(--ax-success-600)", icon: "check-circle-fill" },
  warning: { fg: "var(--ax-warning-700)", icon: "exclamation-triangle-fill" },
  danger:  { fg: "var(--ax-danger-600)",  icon: "x-circle-fill" },
};
KINDS.error = KINDS.danger;

/**
 * Toast — transient notification card. Render inside a fixed container
 * (e.g. bottom-right) for stacking. Self-contained look via inline styles.
 */
export function Toast({ kind = "info", title, children, onClose, action, className = "", style = {} }) {
  const k = KINDS[kind] || KINDS.info;
  const featured = FEATURED[kind];
  const CloseButton = dsPart("CloseButton");
  const urgent = kind === "danger" || kind === "error" || kind === "warning";
  return (
    <div role={urgent ? "alert" : "status"} className={`ax-toast ${className}`} style={{
      display: "flex", gap: "var(--ax-space-3)", alignItems: "flex-start",
      width: "22.5rem", maxWidth: "100%", padding: "0.875rem var(--ax-space-4)",
      background: "var(--ax-surface-card)", border: "1px solid var(--ax-border-subtle)",
      borderRadius: "var(--ax-radius-lg)", boxShadow: "var(--ax-shadow-lg)",
      fontFamily: "var(--ax-font-base)", ...style,
    }}>
      {featured ? (
        <span aria-hidden="true" style={{ display: "inline-flex", flexShrink: 0, margin: "-0.5625rem 0 -0.5625rem -0.5625rem" }}>{featured}</span>
      ) : (
        <span aria-hidden="true" style={{ color: k.fg, fontSize: "var(--ax-text-lg)", lineHeight: "1.25rem", flexShrink: 0 }}>
          <i className={`bi bi-${k.icon}`} />
        </span>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title ? <div style={{ fontWeight: "var(--ax-fw-semibold)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-primary)" }}>{title}</div> : null}
        {children ? <div style={{ fontSize: "0.8125rem", color: "var(--ax-text-secondary)", marginTop: "var(--ax-space-0-5)" }}>{children}</div> : null}
        {action ? <div style={{ marginTop: "0.625rem" }}>{action}</div> : null}
      </div>
      {onClose ? (
        CloseButton ? (
          <CloseButton size="sm" label="Close" onClick={onClose} style={{ margin: "-0.5rem -0.5rem -0.5rem 0", flexShrink: 0 }} />
        ) : (
          <button type="button" onClick={onClose} aria-label="Close" style={{ border: "none", background: "transparent", color: "var(--ax-icon-close)", cursor: "pointer", width: "2.25rem", height: "2.25rem", margin: "-0.5rem -0.5rem -0.5rem 0", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--ax-radius-md)", flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" /></svg>
          </button>
        )
      ) : null}
    </div>
  );
}
