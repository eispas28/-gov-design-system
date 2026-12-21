import React from "react";

const SIZES = {
  sm: { padding: "var(--ax-space-2) var(--ax-space-3)", fontSize: "var(--ax-text-sm)", lineHeight: "1rem" },
  md: { padding: "0.625rem 0.875rem", fontSize: "var(--ax-text-md)", lineHeight: "1.25rem" },
  lg: { padding: "0.625rem 0.875rem", fontSize: "var(--ax-text-md)", lineHeight: "1.5rem" },
};
const FIELD_BORDER = "var(--ax-border-input)";
const FIELD_SHADOW = "0px 1px 2px 0px rgba(10,13,18,0.05)";

/**
 * Input — single-line text field. Supports leading/trailing adornments,
 * invalid state, and sizes. Wrap with <FormField> for label + hint + error.
 */
export function Input({
  size = "md",
  invalid = false,
  disabled = false,
  leadingIcon,
  trailingIcon,
  className = "",
  style = {},
  ...props
}) {
  const s = SIZES[size] || SIZES.md;
  const wrap = {
    display: "flex",
    alignItems: "center",
    gap: "var(--ax-space-2)",
    background: disabled ? "var(--ax-surface-disabled)" : "var(--ax-surface-card)",
    border: `1px solid ${invalid ? "var(--ax-border-error)" : FIELD_BORDER}`,
    borderRadius: "var(--ax-radius-md)",
    padding: s.padding,
    boxShadow: FIELD_SHADOW,
    opacity: disabled ? 0.6 : 1,
    ...style,
  };
  const input = {
    flex: 1,
    border: "none",
    outline: "none",
    background: "transparent",
    fontFamily: "var(--ax-font-base)",
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    color: "var(--ax-text-primary)",
    width: "100%",
    minWidth: 0,
  };
  const iconStyle = { display: "inline-flex", color: "var(--ax-gray-600)", flexShrink: 0 };
  if (leadingIcon || trailingIcon) {
    return (
      <div className={`ax-input-wrap ${invalid ? "ax-invalid" : ""} ${className}`} style={wrap}>
        {leadingIcon ? <span style={iconStyle} aria-hidden="true">{leadingIcon}</span> : null}
        <input className="ax-input" style={input} disabled={disabled} aria-invalid={invalid || undefined} {...props} />
        {trailingIcon ? <span style={iconStyle} aria-hidden="true">{trailingIcon}</span> : null}
      </div>
    );
  }
  return <input className={`ax-input ${invalid ? "ax-invalid" : ""} ${className}`} disabled={disabled} aria-invalid={invalid || undefined} style={{ ...wrap, ...input, border: wrap.border, outline: "none", display: "block" }} {...props} />;
}

/**
 * Textarea — multi-line text field.
 */
export function Textarea({ invalid = false, disabled = false, rows = 4, className = "", style = {}, ...props }) {
  return (
    <textarea
      rows={rows}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      className={`ax-textarea ${invalid ? "ax-invalid" : ""} ${className}`}
      style={{
        display: "block",
        width: "100%",
        boxSizing: "border-box",
        resize: "vertical",
        background: disabled ? "var(--ax-surface-disabled)" : "var(--ax-surface-card)",
        border: `1px solid ${invalid ? "var(--ax-border-error)" : FIELD_BORDER}`,
        borderRadius: "var(--ax-radius-md)",
        padding: "var(--ax-space-3) 0.875rem",
        minHeight: "9.875rem",
        fontFamily: "var(--ax-font-base)",
        fontSize: "var(--ax-text-md)",
        lineHeight: "1.5rem",
        color: "var(--ax-text-primary)",
        boxShadow: FIELD_SHADOW,
        outline: "none",
        ...style,
      }}
      {...props}
    />
  );
}
