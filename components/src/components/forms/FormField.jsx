import React from "react";

/**
 * FormField — label + hint/error wrapper (Design system.fig "Input with label").
 * Label 16/400 gray-700 with red asterisk; hint 14/400 gray-600; error 14 danger.
 * Accessibility: the label is tied to the field (htmlFor/id), the hint or error is read with it
 * (aria-describedby), and errors set aria-invalid and are announced (role="alert").
 */
let _ffSeq = 0;
export function FormField({ label, hint, error, required = false, htmlFor, children, className = "", style = {} }) {
  const auto = React.useRef(null);
  if (auto.current === null) auto.current = `ax-field-${++_ffSeq}`;
  const only = React.Children.count(children) === 1 && React.isValidElement(children) ? children : null;
  const fieldId = htmlFor || (only && only.props.id) || auto.current;
  const msgId = `${fieldId}-msg`;
  const field = only ? React.cloneElement(only, {
    id: fieldId,
    "aria-describedby": [only.props["aria-describedby"], error || hint ? msgId : null].filter(Boolean).join(" ") || undefined,
    "aria-invalid": error ? true : only.props["aria-invalid"],
    "aria-required": required || undefined,
    ...(error && only.props.invalid === undefined && typeof only.type !== "string" ? { invalid: true } : {}),
  }) : children;
  return (
    <div className={`ax-field ${className}`} style={{ display: "flex", flexDirection: "column", gap: "var(--ax-space-1-5)", ...style }}>
      {label ? (
        <label htmlFor={fieldId} style={{ display: "flex", gap: "var(--ax-space-0-5)", fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-md)", fontWeight: 400, lineHeight: "1.25rem", color: "var(--ax-gray-700)" }}>
          {label}
          {required ? <span aria-hidden="true" style={{ color: "var(--ax-text-error)", fontWeight: 500, fontSize: "var(--ax-text-sm)" }}>*</span> : null}
        </label>
      ) : null}
      {field}
      {error ? (
        <span id={msgId} role="alert" style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", lineHeight: "1.25rem", color: "var(--ax-text-error)" }}>{error}</span>
      ) : hint ? (
        <span id={msgId} style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", lineHeight: "1.25rem", color: "var(--ax-gray-600)" }}>{hint}</span>
      ) : null}
    </div>
  );
}
