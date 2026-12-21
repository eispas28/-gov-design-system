import React from "react";
const rem = (n) => `${n / 16}rem`;

// Values transcribed from Buttons.fig — "Buttons/Button" (120 variants) and
// "Buttons/Button danger" (105 variants). Size × Hierarchy × State × Icon only.
const SH = "inset 0px 0px 0px 1px rgba(10,13,18,0.18), inset 0px -2px 0px 0px rgba(10,13,18,0.05), 0px 1px 2px 0px rgba(10,13,18,0.05)";
const XS = "0px 1px 2px 0px rgba(10,13,18,0.05)";
const ring = (c) => `0px 0px 0px 2px rgb(255,255,255), 0px 0px 0px 4px ${c}`;
const TEAL_RING = "var(--ax-cyan-700)"; // Buttons.fig focus ring: 2px white gap + 2px #087990

const SIZES = {
  sm: { pad: "0.5rem 0.75rem", icoPad: "0.5rem", fs: "var(--ax-text-sm)", lh: "1.25rem", gap: "var(--ax-space-1)" },
  md: { pad: "0.625rem 0.875rem", icoPad: "0.625rem", fs: "var(--ax-text-sm)", lh: "1.25rem", gap: "var(--ax-space-1)" },
  lg: { pad: "0.625rem 1rem", icoPad: "0.75rem", fs: "var(--ax-text-md)", lh: "1.5rem", gap: "var(--ax-space-1-5)" },
};

const DISABLED_SOLID = { bg: "rgb(248,249,250)", sh: "inset 0 0 0 1px rgb(206,212,218), " + XS, c: "rgb(164,167,174)" };
const DISABLED_TEXT = { bg: "transparent", sh: "none", c: "rgb(164,167,174)" };

// [hierarchy][state] → { bg, sh, c }
const NEUTRAL = {
  primary: {
    default: { bg: "rgb(6,75,80)", sh: SH, c: "rgb(248,249,250)" },
    hover: { bg: "rgb(8,61,65)", sh: SH, c: "rgb(248,249,250)" },
    loading: { bg: "rgb(8,61,65)", sh: SH, c: "rgb(248,249,250)" },
    disabled: { bg: "rgb(248,249,250)", sh: "inset 0 0 0 1px rgb(233,234,235)", c: "rgb(173,181,189)" },
    ring: TEAL_RING,
  },
  secondary: {
    default: { bg: "rgb(255,255,255)", sh: "inset 0 0 0 1px var(--ax-border-button), " + SH, c: "rgb(73,80,87)" },
    hover: { bg: "rgb(242,242,242)", sh: "inset 0 0 0 1px var(--ax-border-button), 0px 2px 4px 0px rgba(0,0,0,0.075)", c: "rgb(52,58,64)" },
    focus: { bg: "rgb(255,255,255)", sh: "inset 0 0 0 1px var(--ax-border-button), " + SH, c: "rgb(52,58,64)" },
    loading: { bg: "rgb(248,249,250)", sh: "inset 0 0 0 1px var(--ax-border-button), 0px 2px 4px 0px rgba(0,0,0,0.075)", c: "rgb(73,80,87)" },
    disabled: DISABLED_SOLID,
    ring: TEAL_RING,
  },
  tertiary: {
    default: { bg: "transparent", sh: "none", c: "rgb(73,80,87)" },
    hover: { bg: "rgb(242,242,242)", sh: "none", c: "rgb(52,58,64)" },
    focus: { bg: "rgb(255,255,255)", sh: "none", c: "rgb(52,58,64)" },
    loading: { bg: "rgb(248,249,250)", sh: "none", c: "rgb(73,80,87)" },
    disabled: DISABLED_TEXT,
    ring: TEAL_RING,
  },
  link: {
    default: { bg: "transparent", sh: "none", c: "rgb(13,82,87)" },
    hover: { bg: "transparent", sh: "none", c: "rgb(6,75,80)" },
    disabled: DISABLED_TEXT,
    ring: TEAL_RING,
  },
  "link-gray": {
    default: { bg: "transparent", sh: "none", c: "rgb(73,80,87)" },
    hover: { bg: "transparent", sh: "none", c: "rgb(52,58,64)" },
    disabled: DISABLED_TEXT,
    ring: TEAL_RING,
  },
  // Legacy hierarchy kept for existing screens (not in Buttons.fig).
  outline: {
    default: { bg: "transparent", sh: "inset 0 0 0 1px rgb(13,82,87)", c: "rgb(13,82,87)" },
    hover: { bg: "rgb(242,242,242)", sh: "inset 0 0 0 1px rgb(13,82,87)", c: "rgb(6,75,80)" },
    disabled: DISABLED_SOLID,
    ring: TEAL_RING,
  },
};

const DANGER = {
  primary: {
    default: { bg: "rgb(217,45,32)", sh: SH, c: "rgb(255,255,255)" },
    hover: { bg: "rgb(180,35,24)", sh: SH, c: "rgb(255,255,255)" },
    loading: { bg: "rgb(217,45,32)", sh: SH, c: "rgb(255,255,255)" },
    disabled: DISABLED_SOLID,
    ring: "rgb(240,68,56)",
  },
  secondary: {
    default: { bg: "rgb(255,255,255)", sh: "inset 0 0 0 1px rgb(241,174,181), " + SH, c: "rgb(217,45,32)" },
    hover: { bg: "rgb(254,243,242)", sh: "inset 0 0 0 1px rgb(241,174,181), " + SH, c: "rgb(180,35,24)" },
    loading: { bg: "rgb(254,243,242)", sh: "inset 0 0 0 1px rgb(241,174,181), " + SH, c: "rgb(180,35,24)" },
    disabled: DISABLED_SOLID,
    ring: "rgb(217,45,32)",
  },
  tertiary: {
    default: { bg: "transparent", sh: "none", c: "rgb(217,45,32)" },
    hover: { bg: "rgb(254,243,242)", sh: "none", c: "rgb(180,35,24)" },
    focus: { bg: "rgb(255,255,255)", sh: "none", c: "rgb(217,45,32)" },
    loading: { bg: "rgb(254,243,242)", sh: "none", c: "rgb(180,35,24)" },
    disabled: DISABLED_TEXT,
    ring: "rgb(217,45,32)",
  },
  link: {
    default: { bg: "transparent", sh: "none", c: "rgb(217,45,32)" },
    hover: { bg: "transparent", sh: "none", c: "rgb(180,35,24)" },
    disabled: DISABLED_TEXT,
    ring: "rgb(217,45,32)",
  },
};

function resolve(variant, destructive) {
  if (variant === "danger") return DANGER.primary;
  if (destructive) return DANGER[variant === "link-gray" ? "link" : variant] || DANGER.primary;
  return NEUTRAL[variant] || NEUTRAL.primary;
}

/** Spinner — "Buttons/Button loading icon" (sm 20 / md 24): 30% track + arc. */
export function ButtonSpinner({ size = 20 }) {
  const inset = size === 24 ? 2 : 1;
  const d = size - inset * 2;
  return (
    <span aria-hidden="true" style={{ position: "relative", width: rem(size), height: rem(size), flexShrink: 0, display: "inline-block" }}>
      <span style={{ position: "absolute", left: rem(inset), top: rem(inset), width: rem(d), height: rem(d), boxSizing: "border-box", borderRadius: "50%", border: "2px solid currentColor", opacity: 0.3 }}></span>
      <span style={{ position: "absolute", left: rem(inset), top: rem(inset), width: rem(d), height: rem(d), boxSizing: "border-box", borderRadius: "50%", border: "2px solid transparent", borderTopColor: "currentColor", animation: "ax-spin .8s linear infinite" }}></span>
    </span>
  );
}

let spinInjected = false;
function injectSpin() {
  if (spinInjected || typeof document === "undefined") return;
  spinInjected = true;
  const s = document.createElement("style");
  s.textContent = "@keyframes ax-spin{to{transform:rotate(360deg)}}";
  document.head.appendChild(s);
}

const iconSlot = (node) => (
  <span aria-hidden="true" style={{ width: "1.25rem", height: "1.25rem", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-text-lg)", lineHeight: 1 }}>{node}</span>
);

/**
 * ApostilleXpress Button — Buttons.fig "Buttons/Button" + "Buttons/Button danger".
 */
export function Button({
  children,
  variant = "primary",
  destructive = false,
  size = "md",
  iconOnly = false,
  leadingIcon,
  trailingIcon,
  loading = false,
  state,
  disabled = false,
  fullWidth = false,
  className = "",
  style = {},
  onMouseEnter, onMouseLeave, onFocus, onBlur,
  ...props
}) {
  if (loading) injectSpin();
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const isLink = variant === "link" || variant === "link-gray";
  const pal = resolve(variant, destructive);
  const st = (focus && !disabled) ? "focused" : state || (disabled ? "disabled" : loading ? "loading" : hover ? "hover" : "default");
  const look = st === "disabled" ? pal.disabled
    : st === "loading" ? (pal.loading || pal.default)
    : st === "hover" ? pal.hover
    : st === "focused" ? (pal.focus || pal.default)
    : pal.default;
  const focused = st === "focused";
  const shadow = [look.sh !== "none" ? look.sh : null, focused ? ring(pal.ring) : null].filter(Boolean).join(", ") || "none";

  const base = {
    display: fullWidth ? "flex" : "inline-flex",
    width: fullWidth ? "100%" : "auto",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    boxSizing: "border-box",
    fontFamily: "var(--ax-font-base)",
    fontWeight: 600,
    fontSize: s.fs,
    lineHeight: s.lh,
    padding: isLink ? 0 : iconOnly ? s.icoPad : s.pad,
    borderRadius: isLink ? "var(--ax-radius-xs)" : (destructive || variant === "danger") ? "var(--ax-radius-md)" : "var(--ax-radius-sm)",
    border: "none",
    appearance: "none",
    background: look.bg,
    color: look.c,
    boxShadow: shadow,
    cursor: st === "disabled" ? "not-allowed" : "pointer",
    transition: "background .15s ease, box-shadow .15s ease, color .15s ease",
    textDecoration: "none",
    whiteSpace: "nowrap",
    outline: "none",
    ...style,
  };

  const handlers = {
    onMouseEnter: (e) => { setHover(true); onMouseEnter && onMouseEnter(e); },
    onMouseLeave: (e) => { setHover(false); onMouseLeave && onMouseLeave(e); },
    onFocus: (e) => { let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setFocus(v); onFocus && onFocus(e); },
    onBlur: (e) => { setFocus(false); onBlur && onBlur(e); },
  };
  const cls = `ax-btn ax-btn--${variant}${destructive ? " ax-btn--destructive" : ""} ${className}`;
  const isDisabled = disabled || st === "disabled";

  if (iconOnly) {
    return (
      <button className={cls} style={base} disabled={isDisabled} aria-busy={st === "loading" || undefined} {...handlers} {...props}>
        {st === "loading" ? <ButtonSpinner size={20} /> : iconSlot(leadingIcon || children)}
      </button>
    );
  }
  return (
    <button className={cls} style={base} disabled={isDisabled} aria-busy={st === "loading" || undefined} {...handlers} {...props}>
      {st === "loading" ? <ButtonSpinner size={20} /> : leadingIcon ? iconSlot(leadingIcon) : null}
      <span style={{ display: "inline-flex", padding: isLink ? 0 : "0 0.125rem" }}>{children}</span>
      {st !== "loading" && trailingIcon ? iconSlot(trailingIcon) : null}
    </button>
  );
}
