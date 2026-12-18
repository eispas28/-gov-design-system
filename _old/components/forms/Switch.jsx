import React from "react";
const rem = (n) => `${n / 16}rem`;

/**
 * Switch — on/off toggle. Teal track when on.
 */
export function Switch({ checked = false, disabled = false, label, size = "md", onChange, className = "", style = {}, ...props }) {
  const w = size === "sm" ? 36 : 44;
  const h = size === "sm" ? 20 : 24;
  const knob = h - 6;
  return (
    <label className={`ax-switch-label ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.625rem", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.55 : 1, ...style }}>
      <span style={{ position: "relative", display: "inline-flex" }}>
        <input type="checkbox" className="ax-switch" role="switch" checked={checked} disabled={disabled} onChange={onChange} style={{ position: "absolute", opacity: 0, width: rem(w), height: rem(h), margin: 0, cursor: "inherit" }} {...props} />
        <span aria-hidden="true" style={{
          width: rem(w), height: rem(h), borderRadius: "var(--ax-radius-full)",
          background: checked ? "var(--ax-sea-depths)" : "var(--ax-gray-300)",
          transition: "background .15s ease", display: "inline-block", position: "relative",
        }}>
          <span style={{
            position: "absolute", top: "0.1875rem", left: rem(checked ? w - knob - 3 : 3),
            width: rem(knob), height: rem(knob), borderRadius: "50%", background: "#fff",
            boxShadow: "var(--ax-shadow-sm)", transition: "left .15s ease",
          }} />
        </span>
      </span>
      {label ? <span style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-primary)" }}>{label}</span> : null}
    </label>
  );
}
