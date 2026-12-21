import React from "react";

const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function sameDay(a, b) { return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }

/**
 * Datepicker — calendar input. Click to open a month grid; select a day.
 * Controlled via `value` (Date|null) + `onChange`.
 */
export function Datepicker({ value, onChange, placeholder = "Select date", className = "", style = {} }) {
  const [open, setOpen] = React.useState(false);
  const [view, setView] = React.useState(value || new Date());
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const y = view.getFullYear(), m = view.getMonth();
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(new Date(y, m, d));
  const today = new Date();

  return (
    <div ref={ref} className={`ax-datepicker ${className}`} style={{ position: "relative", display: "inline-block", fontFamily: "var(--ax-font-base)", ...style }}>
      <button type="button" className="ax-datepicker-trigger" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)} style={{
        display: "inline-flex", alignItems: "center", gap: "0.625rem", minWidth: "13.75rem", padding: "0.625rem 0.875rem",
        background: "var(--ax-surface-card)", border: "1px solid var(--ax-border-input)", borderRadius: "var(--ax-radius-md)",
        boxShadow: "var(--ax-shadow-xs)", cursor: "pointer", fontSize: "var(--ax-text-md)", color: value ? "var(--ax-text-primary)" : "var(--ax-text-placeholder)",
      }}>
        <i className="bi bi-calendar3" style={{ color: "var(--ax-text-tertiary)" }} />
        <span style={{ flex: 1, textAlign: "left" }}>{value ? `${MONTHS[value.getMonth()]} ${value.getDate()}, ${value.getFullYear()}` : placeholder}</span>
      </button>
      {open ? (
        <div style={{ position: "absolute", top: "calc(100% + 0.375rem)", left: 0, zIndex: "var(--ax-z-dropdown)", width: "17.5rem", background: "var(--ax-surface-card)", border: "1px solid var(--ax-border-subtle)", borderRadius: "var(--ax-radius-lg)", boxShadow: "var(--ax-shadow-lg)", padding: "0.875rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.625rem" }}>
            <button type="button" className="ax-datepicker-nav" onClick={() => setView(new Date(y, m - 1, 1))} aria-label="Previous month" style={navBtn}><i className="bi bi-chevron-left" /></button>
            <span style={{ fontSize: "var(--ax-text-sm)", fontWeight: 600, color: "var(--ax-text-primary)" }}>{MONTHS[m]} {y}</span>
            <button type="button" className="ax-datepicker-nav" onClick={() => setView(new Date(y, m + 1, 1))} aria-label="Next month" style={navBtn}><i className="bi bi-chevron-right" /></button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "var(--ax-space-0-5)", marginBottom: "var(--ax-space-1)" }}>
            {DOW.map((d) => <div key={d} style={{ textAlign: "center", fontSize: "0.6875rem", fontWeight: 600, color: "var(--ax-text-tertiary)", padding: "var(--ax-space-1) 0" }}>{d}</div>)}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "var(--ax-space-0-5)" }}>
            {cells.map((d, i) => {
              if (!d) return <div key={i} />;
              const selected = sameDay(d, value);
              const isToday = sameDay(d, today);
              return (
                <button key={i} type="button" className="ax-datepicker-day" aria-pressed={!!selected} onClick={() => { onChange && onChange(d); setOpen(false); }}
                  style={{
                    height: "2.125rem", borderRadius: "var(--ax-radius-sm)", border: "none", cursor: "pointer", fontSize: "0.8125rem",
                    background: selected ? "var(--ax-sea-depths)" : "transparent",
                    color: selected ? "#fff" : "var(--ax-text-primary)",
                    fontWeight: selected || isToday ? 600 : 400,
                    boxShadow: isToday && !selected ? "inset 0 0 0 1px var(--ax-border-strong)" : "none",
                  }}>{d.getDate()}</button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

const navBtn = { display: "inline-flex", alignItems: "center", justifyContent: "center", width: "1.75rem", height: "1.75rem", border: "1px solid var(--ax-border)", borderRadius: "var(--ax-radius-sm)", background: "var(--ax-surface-card)", cursor: "pointer", color: "var(--ax-text-secondary)" };
