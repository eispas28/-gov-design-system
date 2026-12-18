import React from "react";
const rem = (n) => `${n / 16}rem`;

const SIZES = { xs: 24, sm: 32, md: 40, lg: 48, xl: 56, "2xl": 64 };
const STATUS = { online: "var(--ax-success-500)", busy: "var(--ax-danger-500)", away: "var(--ax-warning-500)", offline: "var(--ax-gray-400)" };

function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

/**
 * Avatar — circular user/company image with initials fallback + status dot.
 */
export function Avatar({ name, src, size = "md", status, square = false, className = "", style = {} }) {
  const px = SIZES[size] || size || 40;
  const dot = Math.max(8, Math.round(px * 0.28));
  return (
    <span className={`ax-avatar ${className}`} style={{ position: "relative", display: "inline-flex", width: rem(px), height: rem(px), flexShrink: 0, ...style }}>
      <span style={{
        width: rem(px), height: rem(px), borderRadius: square ? "var(--ax-radius-md)" : "50%",
        overflow: "hidden", background: "var(--ax-teal-50)", color: "var(--ax-sea-depths)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--ax-font-base)", fontWeight: "var(--ax-fw-semibold)", fontSize: rem(px * 0.4),
        border: "1px solid var(--ax-border-subtle)",
      }}>
        {src ? <img src={src} alt={name || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initials(name)}
      </span>
      {status ? <span style={{ position: "absolute", right: 0, bottom: 0, width: rem(dot), height: rem(dot), borderRadius: "50%", background: STATUS[status] || STATUS.offline, border: "2px solid var(--ax-surface-card)" }} /> : null}
    </span>
  );
}

/**
 * AvatarGroup — overlapping stack with optional +N overflow.
 */
export function AvatarGroup({ avatars = [], max = 4, size = "md", className = "", style = {} }) {
  const px = SIZES[size] || 40;
  const shown = avatars.slice(0, max);
  const extra = avatars.length - shown.length;
  return (
    <span className={`ax-avatar-group ${className}`} style={{ display: "inline-flex", alignItems: "center", ...style }}>
      {shown.map((a, i) => (
        <span key={i} style={{ marginLeft: i === 0 ? 0 : rem(-px * 0.3), borderRadius: "50%", boxShadow: "0 0 0 2px var(--ax-surface-card)" }}>
          <Avatar {...a} size={size} />
        </span>
      ))}
      {extra > 0 ? (
        <span style={{ marginLeft: rem(-px * 0.3), width: rem(px), height: rem(px), borderRadius: "50%", background: "var(--ax-gray-100)", color: "var(--ax-text-secondary)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ax-font-base)", fontSize: rem(px * 0.34), fontWeight: "var(--ax-fw-semibold)", boxShadow: "0 0 0 2px var(--ax-surface-card)" }}>+{extra}</span>
      ) : null}
    </span>
  );
}
