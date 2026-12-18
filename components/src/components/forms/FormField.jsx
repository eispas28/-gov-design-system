import React from "react";

/**
 * FormField — label + hint/error wrapper (Design system.fig "Input with label").
 * Label 16/400 gray-700 with red asterisk; hint 14/400 gray-600; error 14 danger.
 */
export function FormField({ label, hint, error, required = false, htmlFor, children, className = "", style = {} }) {
  return (
    <div className={`ax-field ${className}`} style={{ display: "flex", flexDirection: "column", gap: "var(--ax-space-1-5)", ...style }}>
      {label ? (
        <label htmlFor={htmlFor} style={{ display: "flex", gap: "var(--ax-space-0-5)", fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-md)", fontWeight: 400, lineHeight: "1.25rem", color: "var(--ax-gray-700)" }}>
          {label}
          {required ? <span style={{ color: "var(--ax-text-error)", fontWeight: 500, fontSize: "var(--ax-text-sm)" }}>*</span> : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <span style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", lineHeight: "1.25rem", color: "var(--ax-text-error)" }}>{error}</span>
      ) : hint ? (
        <span style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", lineHeight: "1.25rem", color: "var(--ax-gray-600)" }}>{hint}</span>
      ) : null}
    </div>
  );
}
