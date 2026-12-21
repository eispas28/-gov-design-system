import React from "react";

const TYPES = {
  info:    { icon: "info-circle-fill",    color: "var(--ax-info-600)" },
  success: { icon: "check-circle-fill",   color: "var(--ax-success-600)" },
  warning: { icon: "exclamation-triangle-fill", color: "var(--ax-warning-700)" },
  order:   { icon: "file-earmark-text-fill", color: "var(--ax-sea-depths)" },
};

/**
 * NotificationItem — a single notification row for a bell/inbox panel.
 * Use `avatar` for people, or `type` for a colored status icon. `unread`
 * shows a teal dot.
 */
export function NotificationItem({ title, body, time, type = "order", avatar, unread = false, onClick, className = "", style = {} }) {
  const t = TYPES[type] || TYPES.order;
  return (
    <div onClick={onClick} {...(onClick ? { role: "button", tabIndex: 0, onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(e); } } } : {})} className={`ax-notification ${onClick ? "ax-row--hover" : ""} ${className}`}
      style={{ display: "flex", gap: "var(--ax-space-3)", padding: "0.8125rem var(--ax-space-4)", background: unread ? "var(--ax-teal-50)" : "transparent", cursor: onClick ? "pointer" : "default", fontFamily: "var(--ax-font-base)", ...style }}>
      {avatar ? (
        <span style={{ flexShrink: 0 }}>{avatar}</span>
      ) : (
        <span style={{ width: "2.25rem", height: "2.25rem", flexShrink: 0, borderRadius: "50%", background: "var(--ax-gray-100)", color: t.color, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-text-md)" }}>
          <i className={`bi bi-${t.icon}`} />
        </span>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "var(--ax-text-sm)", color: "var(--ax-text-primary)" }}>
          <span style={{ fontWeight: 600 }}>{title}</span>
        </div>
        {body ? <div style={{ fontSize: "0.8125rem", color: "var(--ax-text-secondary)", marginTop: "0.0625rem" }}>{body}</div> : null}
        {time ? <div style={{ fontSize: "var(--ax-text-xs)", color: "var(--ax-text-tertiary)", marginTop: "0.1875rem" }}>{time}</div> : null}
      </div>
      {unread ? <span style={{ width: "0.5rem", height: "0.5rem", borderRadius: "50%", background: "var(--ax-sea-depths)", flexShrink: 0, marginTop: "var(--ax-space-1-5)" }} /> : null}
    </div>
  );
}
