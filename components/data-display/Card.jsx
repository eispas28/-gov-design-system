import React from "react";

/**
 * Card — surface container with optional header/footer. White, soft shadow,
 * 0.75rem radius. Compose freely; or use CardHeader / CardBody / CardFooter.
 */
export function Card({ children, padding = "1.25rem", hoverable = false, className = "", style = {} }) {
  return (
    <div className={`ax-card ${className}`} style={{
      background: "var(--ax-surface-card)",
      border: "1px solid var(--ax-border-subtle)",
      borderRadius: "var(--ax-radius-xl)",
      boxShadow: "var(--ax-shadow-xs)",
      overflow: "hidden",
      transition: hoverable ? "box-shadow .15s ease, transform .15s ease" : "none",
      ...style,
    }}>
      {padding && !style.padding ? <div style={{ padding }}>{children}</div> : children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, children, className = "", style = {} }) {
  return (
    <div className={`ax-card-header ${className}`} style={{
      display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "var(--ax-space-3)",
      padding: "var(--ax-space-4) var(--ax-space-5)", borderBottom: "1px solid var(--ax-border-subtle)", ...style,
    }}>
      <div style={{ minWidth: 0 }}>
        {title ? <div style={{ fontFamily: "var(--ax-font-heading)", fontSize: "var(--ax-text-md)", fontWeight: "var(--ax-fw-semibold)", color: "var(--ax-text-primary)" }}>{title}</div> : null}
        {subtitle ? <div style={{ fontFamily: "var(--ax-font-base)", fontSize: "0.8125rem", color: "var(--ax-text-tertiary)", marginTop: "var(--ax-space-0-5)" }}>{subtitle}</div> : null}
        {children}
      </div>
      {action ? <div style={{ flexShrink: 0 }}>{action}</div> : null}
    </div>
  );
}

export function CardBody({ children, padding = "1.25rem", className = "", style = {} }) {
  return <div className={`ax-card-body ${className}`} style={{ padding, ...style }}>{children}</div>;
}

export function CardFooter({ children, className = "", style = {} }) {
  return (
    <div className={`ax-card-footer ${className}`} style={{
      display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "0.625rem",
      padding: "0.875rem var(--ax-space-5)", borderTop: "1px solid var(--ax-border-subtle)", background: "var(--ax-gray-25)", ...style,
    }}>{children}</div>
  );
}
