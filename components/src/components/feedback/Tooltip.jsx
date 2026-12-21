import React from "react";

/**
 * Tooltip — dark hover label. CSS-only show/hide on hover/focus of children.
 */
export function Tooltip({ label, placement = "top", children, className = "", style = {} }) {
  const pos = {
    top: { bottom: "100%", left: "50%", transform: "translateX(-50%)", marginBottom: "0.5rem" },
    bottom: { top: "100%", left: "50%", transform: "translateX(-50%)", marginTop: "0.5rem" },
    left: { right: "100%", top: "50%", transform: "translateY(-50%)", marginRight: "0.5rem" },
    right: { left: "100%", top: "50%", transform: "translateY(-50%)", marginLeft: "0.5rem" },
  }[placement];
  // The bubble is the trigger's description (aria-describedby) and shows on hover and keyboard focus.
  const id = React.useRef(`ax-tip-${Math.random().toString(36).slice(2, 9)}`).current;
  const child = React.isValidElement(children)
    ? React.cloneElement(children, { "aria-describedby": [children.props["aria-describedby"], id].filter(Boolean).join(" ") })
    : children;
  return (
    <span className={`ax-tooltip-wrap ${className}`} style={{ position: "relative", display: "inline-flex", ...style }}>
      {child}
      <span className="ax-tooltip-bubble" id={id} role="tooltip" style={{
        position: "absolute", ...pos, zIndex: "var(--ax-z-tooltip)",
        background: "var(--ax-gray-900)", color: "#fff",
        fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-xs)", fontWeight: "var(--ax-fw-medium)",
        padding: "var(--ax-space-1-5) 0.625rem", borderRadius: "var(--ax-radius-sm)", whiteSpace: "nowrap",
        boxShadow: "var(--ax-shadow-md)", opacity: 0, visibility: "hidden",
        transition: "opacity .12s ease", pointerEvents: "none",
      }}>{label}</span>
      <style>{`.ax-tooltip-wrap:hover .ax-tooltip-bubble,.ax-tooltip-wrap:focus-within .ax-tooltip-bubble{opacity:1;visibility:visible}`}</style>
    </span>
  );
}
