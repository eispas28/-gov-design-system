import React from "react";

/**
 * SearchBox — search input with a live results dropdown.
 * `results`: [{label, meta, icon, onClick}]. Filtering is up to the caller
 * (pass already-filtered results); this renders the field + panel.
 */
export function SearchBox({ value, onChange, onSelect, results = [], placeholder = "Search…", label = "Search", loading = false, width = 360, className = "", style = {} }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  const show = open && (results.length > 0 || loading);
  return (
    <div ref={ref} className={`ax-searchbox ${className}`} style={{ position: "relative", width, fontFamily: "var(--ax-font-base)", ...style }}>
      {/* ax-input-wrap: the focus ring is drawn around the whole box (focus-within), not on the inner input */}
      <div className="ax-input-wrap" style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-2)", padding: "0.5625rem var(--ax-space-3)", background: "var(--ax-surface-card)", border: "1px solid var(--ax-border-input)", borderRadius: "var(--ax-radius-md)", boxShadow: "var(--ax-shadow-xs)" }}>
        <i className="bi bi-search" aria-hidden="true" style={{ color: "var(--ax-text-tertiary)" }} />
        <input
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          aria-label={label}
          className="ax-input"
          style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontSize: "0.9375rem", color: "var(--ax-text-primary)" }}
        />
        {value ? (
          <button type="button" onClick={() => onChange && onChange("")} aria-label="Clear search" style={{ border: "none", background: "transparent", color: "var(--ax-icon-close)", cursor: "pointer", padding: "var(--ax-space-0-5)" }}>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        ) : null}
      </div>
      {show ? (
        <div style={{ position: "absolute", top: "calc(100% + 0.375rem)", left: 0, right: 0, zIndex: "var(--ax-z-dropdown)", background: "var(--ax-surface-card)", border: "1px solid var(--ax-border-subtle)", borderRadius: "var(--ax-radius-lg)", boxShadow: "var(--ax-shadow-lg)", padding: "var(--ax-space-1-5)", maxHeight: "20rem", overflowY: "auto" }}>
          {loading ? (
            <div style={{ padding: "var(--ax-space-3) 0.625rem", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-tertiary)" }}>Searching…</div>
          ) : results.map((r, i) => (
            <button key={i} className="ax-dropdown-item" onClick={() => { setOpen(false); (r.onClick || onSelect) && (r.onClick ? r.onClick() : onSelect(r)); }}
              style={{ display: "flex", alignItems: "center", gap: "0.625rem", width: "100%", textAlign: "left", padding: "var(--ax-space-2) 0.625rem", border: "none", background: "transparent", cursor: "pointer", borderRadius: "var(--ax-radius-sm)" }}>
              {r.icon ? <span style={{ display: "inline-flex", color: "var(--ax-text-tertiary)", width: "1rem" }} aria-hidden="true">{r.icon}</span> : null}
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "block", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-primary)", fontWeight: 500 }}>{r.label}</span>
                {r.meta ? <span style={{ display: "block", fontSize: "var(--ax-text-xs)", color: "var(--ax-text-tertiary)" }}>{r.meta}</span> : null}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
