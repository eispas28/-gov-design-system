import React from "react";

function range(total, current, siblings = 2) {
  const pages = new Set([1, total, current]);
  for (let i = 1; i <= siblings; i++) { pages.add(current - i); pages.add(current + i); }
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  let prev = 0;
  for (const p of sorted) { if (p - prev > 1) out.push("…"); out.push(p); prev = p; }
  return out;
}

const PATHS = {
  first: <><path d="M5 3.5v9" /><path d="M11 4l-4 4 4 4" /></>,
  prev: <path d="M10 4l-4 4 4 4" />,
  next: <path d="M6 4l4 4-4 4" />,
  last: <><path d="M11 3.5v9" /><path d="M5 4l4 4-4 4" /></>,
};
const LABELS = { first: "First page", prev: "Previous page", next: "Next page", last: "Last page" };

/**
 * Pagination — joined page group with first/prev/next/last, ellipsis, an optional
 * "Total N items" count and an optional "Items per page" select.
 * Looks like ButtonGroup: 40px cells, 1px #D5D7DA border and dividers (decorative), radius 8, 14/20 semibold
 * #414651. Current page: #E9ECEF fill + bold #212529 text + aria-current="page", so it is not colour-only.
 */
export function Pagination({
  page = 1, total, onChange, totalItems, pageSize = 10, pageSizeOptions = [10, 20, 50, 100],
  onPageSizeChange, showTotal, showPageSize, showFirstLast = true, siblings = 2,
  className = "", style = {},
}) {
  const pages = Math.max(1, total != null ? total : Math.ceil((totalItems || 0) / pageSize) || 1);
  const items = range(pages, page, siblings);
  const go = (p) => { if (p >= 1 && p <= pages && p !== page && onChange) onChange(p); };
  const withTotal = showTotal != null ? showTotal : totalItems != null;
  const withSize = showPageSize != null ? showPageSize : !!onPageSizeChange;
  const cell = { display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
    height: "2.5rem", padding: "0 0.875rem", margin: 0, marginLeft: "-1px", border: "1px solid #D5D7DA",
    background: "var(--ax-surface-card)", fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", lineHeight: "1.25rem",
    fontWeight: 600, color: "#414651" };
  const arrow = (dir, disabled, target) => (
    <button key={dir} type="button" className="ax-page-item ax-page-item--icon" onClick={() => go(target)} disabled={disabled}
      aria-label={LABELS[dir]}
      style={{ ...cell, width: "2.5rem", padding: 0, color: disabled ? "var(--ax-gray-400)" : "#414651", cursor: disabled ? "not-allowed" : "pointer" }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PATHS[dir]}</svg>
    </button>
  );
  const atStart = page <= 1, atEnd = page >= pages;
  return (
    <nav aria-label="Pagination" className={`ax-pagination ${className}`}
      style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-md)", color: "var(--ax-text-primary)", ...style }}>
      {withTotal ? <span className="ax-pagination-total" style={{ whiteSpace: "nowrap" }}>Total {totalItems != null ? totalItems : pages} items</span> : null}
      <div className="ax-page-group" style={{ display: "inline-flex", alignItems: "stretch", paddingLeft: "1px", borderRadius: "var(--ax-radius-md)", boxShadow: "0px 1px 2px 0px rgba(10,13,18,0.05)" }}>
        {showFirstLast ? arrow("first", atStart, 1) : null}
        {arrow("prev", atStart, page - 1)}
        {items.map((it, i) => it === "…" ? (
          <span key={`e${i}`} className="ax-page-item ax-page-item--ellipsis" aria-hidden="true" style={cell}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="3" cy="8" r="1.25" /><circle cx="8" cy="8" r="1.25" /><circle cx="13" cy="8" r="1.25" /></svg>
          </span>
        ) : (
          <button key={it} type="button" onClick={() => go(it)} aria-current={it === page ? "page" : undefined}
            className={`ax-page-item ax-page-num ${it === page ? "ax-page-num--active" : ""}`}
            style={{ ...cell, minWidth: "2.5rem", cursor: "pointer",
              background: it === page ? "var(--ax-gray-200)" : "var(--ax-surface-card)",
              fontWeight: it === page ? 700 : 600,
              color: it === page ? "#212529" : "#414651" }}>{it}</button>
        ))}
        {arrow("next", atEnd, page + 1)}
        {showFirstLast ? arrow("last", atEnd, pages) : null}
      </div>
      {withSize ? (
        <label className="ax-pagination-size" style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginLeft: "auto", whiteSpace: "nowrap" }}>
          Items per page
          <span style={{ position: "relative", display: "inline-flex" }}>
            <select value={pageSize} onChange={(e) => onPageSizeChange && onPageSizeChange(Number(e.target.value))}
              className="ax-page-size"
              style={{ appearance: "none", WebkitAppearance: "none", boxSizing: "border-box", height: "2.5rem",
                padding: "0 1.875rem 0 1rem", border: "1px solid var(--ax-border-input)", borderRadius: "var(--ax-radius-md)",
                background: "var(--ax-surface-card)", fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-md)",
                color: "var(--ax-text-tertiary)", cursor: "pointer" }}>
              {pageSizeOptions.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--ax-gray-800)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
              style={{ position: "absolute", right: "0.875rem", top: "50%", marginTop: "-8px", pointerEvents: "none" }}><path d="M4 6l4 4 4-4" /></svg>
          </span>
        </label>
      ) : null}
    </nav>
  );
}
