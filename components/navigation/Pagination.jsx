import React from "react";

function range(total, current, span = 1) {
  const pages = new Set([1, total, current]);
  for (let i = 1; i <= span; i++) { pages.add(current - i); pages.add(current + i); }
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  let prev = 0;
  for (const p of sorted) { if (p - prev > 1) out.push("…"); out.push(p); prev = p; }
  return out;
}

/**
 * Pagination — page navigation with prev/next and ellipsis.
 */
export function Pagination({ page = 1, total = 1, onChange, className = "", style = {} }) {
  const items = range(total, page);
  const arrow = (dir, disabled) => (
    <button onClick={() => !disabled && onChange && onChange(dir === "prev" ? page - 1 : page + 1)} disabled={disabled}
      aria-label={dir === "prev" ? "Previous page" : "Next page"}
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "2.25rem", height: "2.25rem", borderRadius: "var(--ax-radius-md)", border: "1px solid var(--ax-border)", background: "var(--ax-surface-card)", color: disabled ? "var(--ax-gray-400)" : "var(--ax-text-secondary)", cursor: disabled ? "not-allowed" : "pointer" }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: dir === "prev" ? "rotate(180deg)" : "none" }}><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
  return (
    <nav aria-label="Pagination" className={`ax-pagination ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-1-5)", fontFamily: "var(--ax-font-base)", ...style }}>
      {arrow("prev", page <= 1)}
      {items.map((it, i) => it === "…" ? (
        <span key={`e${i}`} style={{ width: "2.25rem", textAlign: "center", color: "var(--ax-text-tertiary)" }}>…</span>
      ) : (
        <button key={it} onClick={() => onChange && onChange(it)} aria-current={it === page ? "page" : undefined}
          className={`ax-page-num ${it === page ? "ax-page-num--active" : ""}`}
          style={{
            minWidth: "2.25rem", height: "2.25rem", padding: "0 var(--ax-space-2)", borderRadius: "var(--ax-radius-md)",
            border: `1px solid ${it === page ? "var(--ax-sea-depths)" : "var(--ax-border)"}`,
            background: it === page ? "var(--ax-teal-50)" : "var(--ax-surface-card)",
            color: it === page ? "var(--ax-sea-depths)" : "var(--ax-text-secondary)",
            fontWeight: "var(--ax-fw-semibold)", fontSize: "var(--ax-text-sm)", cursor: "pointer",
          }}>{it}</button>
      ))}
      {arrow("next", page >= total)}
    </nav>
  );
}
