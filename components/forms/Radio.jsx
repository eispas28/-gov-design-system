import React from "react";

/**
 * Radio — single radio with optional label. Use matching `name` to group.
 */
export function Radio({ checked, disabled = false, label, value, name, onChange, className = "", style = {}, ...props }) {
  return (
    <label className={`ax-radio-label ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-2)", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.55 : 1, ...style }}>
      <span style={{ position: "relative", display: "inline-flex", flexShrink: 0 }}>
        <input type="radio" className="ax-check" checked={!!checked} disabled={disabled} value={value} name={name} onChange={onChange} style={{ position: "absolute", opacity: 0, width: "1.25rem", height: "1.25rem", margin: 0, cursor: "inherit" }} {...props} />
        <span aria-hidden="true" style={{
          width: "1.25rem", height: "1.25rem", borderRadius: "50%",
          border: `1.5px solid ${checked ? "var(--ax-sea-depths)" : "var(--ax-border-strong)"}`,
          background: "var(--ax-surface-card)", display: "inline-flex", alignItems: "center", justifyContent: "center",
          transition: "border-color .12s ease",
        }}>
          {checked ? <span style={{ width: "0.625rem", height: "0.625rem", borderRadius: "50%", background: "var(--ax-sea-depths)" }} /> : null}
        </span>
      </span>
      {label ? <span style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-primary)" }}>{label}</span> : null}
    </label>
  );
}

/**
 * RadioGroup — vertical/horizontal set of radios from options.
 */
export function RadioGroup({ name, value, options = [], onChange, direction = "column", className = "", style = {} }) {
  return (
    <div role="radiogroup" className={`ax-radio-group ${className}`} style={{ display: "flex", flexDirection: direction, gap: direction === "row" ? "1.25rem" : "0.75rem", ...style }}>
      {options.map((o) => {
        const opt = typeof o === "string" ? { label: o, value: o } : o;
        return <Radio key={opt.value} name={name} label={opt.label} value={opt.value} checked={value === opt.value} onChange={() => onChange && onChange(opt.value)} />;
      })}
    </div>
  );
}
