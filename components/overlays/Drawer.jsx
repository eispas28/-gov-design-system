import React from "react";

/**
 * Drawer (Offcanvas) — side panel that slides in over a scrim.
 * Controlled via `open`. `side`: "right" | "left".
 */
export function Drawer({ open, onClose, title, children, footer, side = "right", width = 420, className = "", style = {} }) {
  if (!open) return null;
  const edge = side === "left" ? { left: 0 } : { right: 0 };
  return (
    <div className="ax-drawer-backdrop" onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: "var(--ax-z-offcanvas)", background: "rgba(9,16,29,0.5)" }}>
      <div role="dialog" aria-modal="true" className={`ax-drawer ${className}`} onClick={(e) => e.stopPropagation()}
        style={{
          position: "absolute", top: 0, bottom: 0, ...edge, width, maxWidth: "100%",
          background: "var(--ax-surface-card)", boxShadow: "var(--ax-shadow-2xl)",
          display: "flex", flexDirection: "column", fontFamily: "var(--ax-font-base)", ...style,
        }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--ax-space-3)", padding: "1.125rem 1.375rem", borderBottom: "1px solid var(--ax-border-subtle)" }}>
          <h2 style={{ margin: 0, fontFamily: "var(--ax-font-heading)", fontSize: "var(--ax-text-lg)", fontWeight: 600, color: "var(--ax-text-primary)" }}>{title}</h2>
          <button onClick={onClose} aria-label="Close" style={{ border: "none", background: "transparent", color: "var(--ax-text-tertiary)", cursor: "pointer", padding: "var(--ax-space-1)" }}>
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "var(--ax-space-5) 1.375rem", color: "var(--ax-text-secondary)", fontSize: "var(--ax-text-sm)", lineHeight: "var(--ax-lh-base)" }}>{children}</div>
        {footer ? <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.625rem", padding: "var(--ax-space-4) 1.375rem", borderTop: "1px solid var(--ax-border-subtle)", background: "var(--ax-gray-25)" }}>{footer}</div> : null}
      </div>
    </div>
  );
}
