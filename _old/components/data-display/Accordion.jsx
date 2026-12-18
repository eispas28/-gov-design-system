import React from "react";

/**
 * Accordion — vertically stacked expandable panels.
 * items: [{ title, content }]. `multiple` allows several open at once.
 */
export function Accordion({ items = [], defaultOpen = [0], multiple = false, className = "", style = {} }) {
  const [open, setOpen] = React.useState(new Set(defaultOpen));
  const toggle = (i) => setOpen((prev) => {
    const next = new Set(multiple ? prev : []);
    if (prev.has(i)) next.delete(i); else next.add(i);
    return next;
  });
  return (
    <div className={`ax-accordion ${className}`} style={{ border: "1px solid var(--ax-border-subtle)", borderRadius: "var(--ax-radius-lg)", overflow: "hidden", background: "var(--ax-surface-card)", fontFamily: "var(--ax-font-base)", ...style }}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={i} style={{ borderTop: i === 0 ? "none" : "0.0625rem solid var(--ax-border-subtle)" }}>
            <button onClick={() => toggle(i)} aria-expanded={isOpen}
              style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-3)", width: "100%", textAlign: "left", padding: "0.875rem 1.125rem", border: "none", background: isOpen ? "var(--ax-gray-25)" : "var(--ax-surface-card)", cursor: "pointer" }}>
              <span style={{ flex: 1, fontSize: "0.9375rem", fontWeight: 600, color: "var(--ax-text-primary)" }}>{item.title}</span>
              <span aria-hidden="true" style={{ display: "inline-flex", color: "var(--ax-text-tertiary)", transform: isOpen ? "rotate(180deg)" : "none", transition: "transform .15s ease" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
            {isOpen ? <div style={{ padding: "0 1.125rem var(--ax-space-4)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-secondary)", lineHeight: "var(--ax-lh-base)" }}>{item.content}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
