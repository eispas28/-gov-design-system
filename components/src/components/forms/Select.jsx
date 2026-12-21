import React from "react";

/**
 * Select — styled native select with a 1.25rem chevron (Design system.fig "Select").
 * md: 2.75rem tall, 10/14 padding, 1rem text. sm: 2.5rem, 0.875rem text. Focus: --ax-focus-control border + --ax-focus-ring-control (2px white gap + 2px #2A9AA1 teal).
 */
export function Select({ size = "md", invalid = false, disabled = false, children, className = "", style = {}, ...props }) {
  const sm = size === "sm";
  const [open, setOpen] = React.useState(false);
  return (
    <div className={`ax-select-wrap ${className}`} style={{ position: "relative", display: "inline-block", width: "100%", ...style }}>
      <select
        className={`ax-select ${invalid ? "ax-invalid" : ""}`}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        style={{
          appearance: "none",
          WebkitAppearance: "none",
          width: "100%",
          boxSizing: "border-box",
          height: sm ? "2.5rem" : "2.75rem",
          padding: sm ? "0.5rem 2.5rem 0.5rem 0.75rem" : "0.625rem 2.625rem 0.625rem 0.875rem",
          fontFamily: "var(--ax-font-base)",
          fontSize: sm ? "0.875rem" : "1rem",
          color: "var(--ax-gray-900)",
          background: disabled ? "var(--ax-surface-disabled)" : "#fff",
          border: `1px solid ${invalid ? "var(--ax-border-error)" : open ? "var(--ax-focus-control)" : "var(--ax-border-input)"}`,
          borderRadius: "var(--ax-radius-md)",
          boxShadow: "0px 1px 2px 0px rgba(10,13,18,0.05)",
          outline: "none",
          cursor: disabled ? "not-allowed" : "pointer",
        }}
        {...props}
      >
        {children}
      </select>
      <span aria-hidden="true" style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--ax-gray-500)", display: "inline-flex" }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </div>
  );
}
