import React from "react";

// Dialog behaviour: focus moves into the dialog on open, Tab stays inside it,
// Escape closes it, and focus returns to the element that opened it.
function useDialogFocus(open, onClose, ref) {
  React.useEffect(() => {
    if (!open || !ref.current) return;
    const prev = document.activeElement;
    const sel = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])';
    const first = ref.current.querySelector(sel);
    (first || ref.current).focus();
    const onKey = (e) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose && onClose(); return; }
      if (e.key !== "Tab" || !ref.current) return;
      const f = [...ref.current.querySelectorAll(sel)];
      if (!f.length) { e.preventDefault(); return; }
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev && prev.focus && prev.focus(); };
  }, [open]);
}

/**
 * Modal — centered dialog over a scrim. Controlled via `open`.
 * Renders nothing when closed. Includes header (title + close), body, footer.
 */
export function Modal({ open, onClose, title, children, footer, width = 520, className = "", style = {} }) {
  const dlg = React.useRef(null);
  useDialogFocus(open, onClose, dlg);
  if (!open) return null;
  return (
    <div className="ax-modal-backdrop" onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: "var(--ax-z-modal)",
      background: "rgba(9,16,29,0.55)", backdropFilter: "blur(2px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "var(--ax-space-6)",
    }}>
      <div role="dialog" aria-modal="true" ref={dlg} tabIndex={-1} aria-label={typeof title === "string" ? title : undefined}
        className={`ax-modal ${className}`} onClick={(e) => e.stopPropagation()}
        style={{
          width, maxWidth: "100%", maxHeight: "90vh", display: "flex", flexDirection: "column",
          background: "var(--ax-surface-card)", borderRadius: "var(--ax-radius-xs)",
          boxShadow: "var(--ax-shadow-2xl)", overflow: "hidden", fontFamily: "var(--ax-font-base)", ...style,
        }}>
        {title ? (
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "var(--ax-space-4)", padding: "var(--ax-space-5) var(--ax-space-6) var(--ax-space-3)", borderBottom: "1px solid var(--ax-border-subtle)" }}>
            <h2 style={{ margin: 0, fontFamily: "var(--ax-font-heading)", fontSize: "var(--ax-text-lg)", fontWeight: "var(--ax-fw-semibold)", color: "var(--ax-text-primary)" }}>{title}</h2>
            <button type="button" onClick={onClose} aria-label="Close" style={{ border: "none", background: "transparent", color: "var(--ax-icon-close)", cursor: "pointer", padding: "var(--ax-space-1)", marginTop: "-0.125rem" }}>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
        ) : null}
        <div style={{ padding: title ? "0 1.5rem 1.25rem" : "1.5rem", overflowY: "auto", color: "var(--ax-text-secondary)", fontSize: "var(--ax-text-sm)", lineHeight: "var(--ax-lh-base)", paddingTop: title ? "1.25rem" : "1.5rem", textAlign: "left" }}>{children}</div>
        {footer ? (
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.625rem", padding: "var(--ax-space-4) var(--ax-space-6)", borderTop: "1px solid var(--ax-border-subtle)", background: "var(--ax-gray-25)" }}>{footer}</div>
        ) : null}
      </div>
    </div>
  );
}
