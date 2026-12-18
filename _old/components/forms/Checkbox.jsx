import React from "react";

/**
 * Checkbox — controlled checkbox with optional label. Teal when checked.
 */
export function Checkbox({ checked, indeterminate = false, disabled = false, label, size = "md", onChange, className = "", style = {}, ...props }) {
  const ref = React.useRef(null);
  React.useEffect(() => { if (ref.current) ref.current.indeterminate = indeterminate; }, [indeterminate]);
  const box = size === "sm" ? 16 : 20;
  const on = checked || indeterminate;
  return (
    <label className={`ax-check-label ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-2)", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.55 : 1, ...style }}>
      <span style={{ position: "relative", display: "inline-flex", flexShrink: 0 }}>
        <input
          ref={ref}
          type="checkbox"
          className="ax-check"
          checked={!!checked}
          disabled={disabled}
          onChange={onChange}
          style={{ position: "absolute", opacity: 0, width: box, height: box, margin: 0, cursor: "inherit" }}
          {...props}
        />
        <span aria-hidden="true" style={{
          width: box, height: box, borderRadius: "var(--ax-radius-xs)",
          border: `1.5px solid ${on ? "var(--ax-sea-depths)" : "var(--ax-border-strong)"}`,
          background: on ? "var(--ax-sea-depths)" : "var(--ax-surface-card)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          color: "#fff", transition: "background .12s ease, border-color .12s ease",
        }}>
          {indeterminate ? (
            <svg width={box * 0.6} height={box * 0.6} viewBox="0 0 16 16" fill="none"><path d="M3 8h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          ) : checked ? (
            <svg width={box * 0.65} height={box * 0.65} viewBox="0 0 16 16" fill="none"><path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          ) : null}
        </span>
      </span>
      {label ? <span style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-primary)" }}>{label}</span> : null}
    </label>
  );
}
