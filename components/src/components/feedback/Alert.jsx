import React from "react";

// Figma "Alert" component set (Design System 2.0, node 3896:7102):
// Theme Light | Dark × Hierarchy Primary | Secondary × Variant Info | Warning | Error | Success × Breakpoint Desktop | Mobile.
// Toggles: Show heading, Show Info Icon, Description, Action, Show Close Button, Show additional content.
// Primary tints are Figma's overlays: 100-shade at 48% on white (light) and 800-shade at 32% on gray-900 (dark).

const FG_LIGHT = { info: "var(--ax-blue-700)", warning: "var(--ax-yellow-800)", error: "var(--ax-red-800)", success: "var(--ax-green-800)" };
const FG_DARK = { info: "var(--ax-blue-300)", warning: "var(--ax-yellow-300)", error: "var(--ax-red-300)", success: "var(--ax-green-300)" };
const TINT_LIGHT = { info: "--ax-blue-100", warning: "--ax-yellow-100", error: "--ax-red-100", success: "--ax-green-100" };
const BD_LIGHT = { info: "var(--ax-blue-200)", warning: "var(--ax-yellow-200)", error: "var(--ax-red-200)", success: "var(--ax-green-200)" };
const BASE_DARK = { info: "--ax-blue-800", warning: "--ax-yellow-800", error: "--ax-red-800", success: "--ax-green-800" };

// Legacy `kind` values map onto the Figma variants (danger → Error; brand has no Figma variant → Info).
const KIND_TO_VARIANT = { info: "info", success: "success", warning: "warning", danger: "error", error: "error", brand: "info" };

function look(theme, hierarchy, v) {
  if (theme === "dark") {
    if (hierarchy === "secondary") return { bg: "var(--ax-gray-900)", bd: "var(--ax-gray-800)", text: "var(--ax-gray-100)", icon: FG_DARK[v] };
    return { bg: `color-mix(in srgb, var(${BASE_DARK[v]}) 32%, var(--ax-gray-900))`, bd: `var(${BASE_DARK[v]})`, text: FG_DARK[v], icon: FG_DARK[v] };
  }
  if (hierarchy === "secondary") return { bg: "var(--ax-white)", bd: "var(--ax-gray-300)", text: "var(--ax-gray-900)", icon: FG_LIGHT[v] };
  return { bg: `color-mix(in srgb, var(${TINT_LIGHT[v]}) 48%, var(--ax-white))`, bd: BD_LIGHT[v], text: FG_LIGHT[v], icon: FG_LIGHT[v] };
}

// Desktop / Mobile metrics from Figma. "auto" switches to Mobile below 576px (Bootstrap sm).
const CSS = `
.ax-alert{--axa-pad:var(--ax-space-6);--axa-gap:var(--ax-space-4);--axa-h:var(--ax-text-xl);--axa-hlh:30px;--axa-close:16px;--axa-cr:-12px;--axa-ct:-8px;--axa-dcr:-10px;--axa-dct:-10px}
.ax-alert[data-breakpoint=mobile]{--axa-pad:var(--ax-space-4);--axa-gap:var(--ax-space-2);--axa-h:var(--ax-text-md);--axa-hlh:24px;--axa-close:36px;--axa-cr:2px;--axa-ct:2px;--axa-dcr:0px;--axa-dct:0px}
@media (max-width:575.98px){.ax-alert[data-breakpoint=auto]{--axa-pad:var(--ax-space-4);--axa-gap:var(--ax-space-2);--axa-h:var(--ax-text-md);--axa-hlh:24px;--axa-close:36px;--axa-cr:2px;--axa-ct:2px;--axa-dcr:0px;--axa-dct:0px}}
.ax-alert__desc a{color:inherit;text-decoration:underline}
.ax-alert__extra a{color:inherit;text-decoration:underline}
.ax-alert__extra p{margin:0}
.ax-alert__extra ul,.ax-alert__extra ol{margin:0;padding-left:1.25rem}
.ax-alert__desc p{margin:0}
.ax-alert__desc ul,.ax-alert__desc ol{margin:0;padding-left:1.25rem}
.ax-alert__body{flex:1 0 0;min-width:1px;display:flex;flex-direction:column;gap:var(--ax-space-4);align-items:flex-start}
.ax-alert__text{display:flex;flex-direction:column;gap:var(--ax-space-2);width:100%}
.ax-alert__buttons{display:flex;flex-wrap:wrap;gap:var(--ax-space-3)}
.ax-alert__footer{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ax-space-2) var(--ax-space-3);padding:var(--ax-space-3) var(--ax-space-6);font-size:var(--ax-text-sm);line-height:20px;word-break:break-word}
.ax-alert[data-breakpoint=mobile] .ax-alert__footer,.ax-alert--compact .ax-alert__footer{padding:var(--ax-space-3) var(--ax-space-4)}
@media (max-width:575.98px){.ax-alert[data-breakpoint=auto] .ax-alert__footer{padding:var(--ax-space-3) var(--ax-space-4)}}
.ax-alert__footer strong{font-weight:var(--ax-fw-semibold)}
.ax-alert__footer-item{display:inline-flex;align-items:center;gap:var(--ax-space-1-5)}
.ax-alert__footer-sep{width:1px;height:16px;background:currentColor;opacity:.4}
/* layout="inline": buttons sit beside the text on desktop, under it on mobile */
.ax-alert--inline[data-breakpoint=desktop] .ax-alert__body{flex-direction:row;flex-wrap:wrap;align-items:center;column-gap:var(--ax-space-6)}
.ax-alert--inline[data-breakpoint=desktop] .ax-alert__text{flex:1 1 280px;width:auto}
.ax-alert--inline[data-breakpoint=desktop] .ax-alert__extra{order:10;flex-basis:100%}
@media (min-width:576px){
.ax-alert--inline[data-breakpoint=auto] .ax-alert__body{flex-direction:row;flex-wrap:wrap;align-items:center;column-gap:var(--ax-space-6)}
.ax-alert--inline[data-breakpoint=auto] .ax-alert__text{flex:1 1 280px;width:auto}
.ax-alert--inline[data-breakpoint=auto] .ax-alert__extra{order:10;flex-basis:100%}}
/* compact: one row, title and description run together */
.ax-alert--compact,.ax-alert--compact[data-breakpoint]{--axa-pad:var(--ax-space-3) var(--ax-space-4);--axa-gap:var(--ax-space-3);--axa-h:var(--ax-text-md);--axa-hlh:24px;--axa-close:16px;--axa-cr:-8px;--axa-ct:-4px;--axa-dcr:-8px;--axa-dct:-4px}
.ax-alert--compact .ax-alert__body{flex-direction:row;flex-wrap:wrap;align-items:center;gap:var(--ax-space-2) var(--ax-space-4)}
.ax-alert--compact .ax-alert__text{flex-direction:row;flex-wrap:wrap;align-items:baseline;column-gap:var(--ax-space-2);row-gap:0;width:auto;flex:1 1 240px}
.ax-alert--compact .ax-alert__body>.ax-btn,.ax-alert--compact .ax-alert__buttons{flex:none;align-self:center}
.ax-alert--compact .ax-alert__extra{flex-basis:100%}
/* banner: full-width page banner, square corners, bottom border only */
.ax-alert--banner{border-radius:0 !important;border-width:0 0 1px !important;box-shadow:none !important}
`;
// Icon/text alignment: the icon slot takes the height of the first text line (heading line
// height when a heading shows, else the body line height) and centers the 24px icon in it.
const BODY_LH = "calc(var(--ax-text-md) * 1.5)";

let cssInjected = false;
function injectCss() {
  if (cssInjected || typeof document === "undefined") return;
  cssInjected = true;
  const s = document.createElement("style");
  s.setAttribute("data-ax", "alert-v2");
  s.textContent = CSS;
  document.head.appendChild(s);
}

// Icons use the vector data of Figma's Essentials/alert/circle, arrow-narrow-right, Arrows/arrow/right and x-close.
const AlertCircle = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 8V13M12 16V16.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const ArrowNarrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ color: "var(--ax-gray-500)" }}>
    <path d="M11.6667 5L16.6667 10L11.6667 15M3.3333 10H16.6667" stroke="currentColor" strokeWidth="1.6667" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.3333 8H12M8.6667 4L12.1953 7.5286C12.4556 7.7889 12.4556 8.2111 12.1953 8.4714L8.6667 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const XClose = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// The close controls reuse the system's CloseButton (dark) and UtilityButton (light), looked up
// from the bundle namespace at render time because each source file is bundled in its own scope.
function dsPart(name) {
  const ns = typeof window !== "undefined" ? window.ApostilleXpressDesignSystem_141fbe : null;
  return ns && ns[name];
}

/**
 * Alert — inline contextual message, matching the Figma Alert component set.
 * Every section toggles independently: showHeading, showInfoIcon, showDescription,
 * showAction, showCloseButton, showAdditionalContent.
 * Buttons: primaryAction and/or secondaryAction ({ label, onClick, icon?, disabled? }) — both, one or none.
 * With both, the main action is a secondary button and the other a tertiary button (lighter in an alert);
 * with one, primaryAction is a primary button and secondaryAction a secondary button.
 * Colors (variant): info, warning, error, success.
 * Layouts: layout="stacked" (default) or "inline" (buttons beside the text on desktop);
 * compact (one row); banner (full-width page banner). description and children take any content.
 * footer: a lighter strip along the bottom for supporting details (dates, deadlines, references).
 */
export function Alert({
  theme = "light",
  hierarchy = "primary",
  variant,
  kind,
  breakpoint = "auto",
  title,
  description,
  children,
  actionLabel,
  actionHref,
  onAction,
  primaryAction,
  secondaryAction,
  icon,
  onDismiss,
  dismissLabel = "Dismiss",
  showHeading,
  showInfoIcon = true,
  showDescription,
  showAction,
  showCloseButton,
  showAdditionalContent,
  layout = "stacked",
  compact = false,
  banner = false,
  bannerMaxWidth,
  footer,
  className = "",
  style = {},
  ...props
}) {
  injectCss();
  const CloseButton = dsPart("CloseButton");
  const UtilityButton = dsPart("UtilityButton");
  const v = KIND_TO_VARIANT[variant || kind] || "info";
  const dark = theme === "dark";
  const L = look(dark ? "dark" : "light", hierarchy === "secondary" ? "secondary" : "primary", v);

  // Legacy usage: <Alert title="…">message</Alert> — children are the description when no
  // `description` prop is given and the additional-content slot isn't requested.
  const legacy = description === undefined && showAdditionalContent === undefined;
  const descNode = legacy ? children : description;
  const extraNode = legacy ? null : children;

  const hasHeading = showHeading ?? (title != null && title !== false);
  const hasDesc = showDescription ?? (descNode != null && descNode !== false);
  const hasExtra = showAdditionalContent ?? (extraNode != null && extraNode !== false);
  const hasAction = showAction ?? actionLabel != null;
  const Button = dsPart("Button");
  const hasButtons = !!(primaryAction || secondaryAction);
  const hasClose = showCloseButton ?? typeof onDismiss === "function";

  const actionStyle = dark
    ? { color: "var(--ax-gray-100)", gap: "var(--ax-space-1-5)", lineHeight: "20px", letterSpacing: "0.1px", borderRadius: "var(--ax-radius-sm)" }
    : { lineHeight: "normal" };
  const actionInner = (
    <>
      <span>{actionLabel}</span>
      {dark ? <ArrowRight /> : <ArrowNarrowRight />}
    </>
  );
  const linkBtnBase = {
    display: "inline-flex", alignItems: "center", gap: "var(--ax-space-1)", padding: 0, border: "none", background: "transparent",
    fontFamily: "var(--ax-font-base)", fontWeight: "var(--ax-fw-semibold)", fontSize: "var(--ax-text-sm)",
    color: "var(--ax-gray-700)", textDecoration: "none", cursor: "pointer", whiteSpace: "nowrap", alignSelf: "flex-start",
  };

  const hasFooter = footer != null && footer !== false;
  const sidePad = banner && bannerMaxWidth ? (() => { const w = typeof bannerMaxWidth === "number" ? bannerMaxWidth + "px" : bannerMaxWidth; const side = `max(var(--ax-space-4), calc((100% - ${w}) / 2))`; return { paddingLeft: side, paddingRight: side }; })() : null;
  const rowStyle = { display: "flex", alignItems: "flex-start", gap: "var(--axa-gap)", padding: "var(--axa-pad)", boxSizing: "border-box", width: "100%", ...sidePad };
  // Footer strip: a lighter tint of the alert color with the alert border above it.
  const footerBg = dark
    ? (hierarchy === "secondary" ? "color-mix(in srgb, var(--ax-gray-800) 40%, var(--ax-gray-900))" : `color-mix(in srgb, var(${BASE_DARK[v]}) 16%, var(--ax-gray-900))`)
    : (hierarchy === "secondary" ? "var(--ax-gray-100)" : `color-mix(in srgb, var(${TINT_LIGHT[v]}) 20%, var(--ax-white))`);

  const main = (
    <>
      {showInfoIcon ? (
        <span aria-hidden="true" style={{ width: 24, height: hasHeading ? "var(--axa-hlh)" : BODY_LH, flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center", color: L.icon }}>
          {icon || <AlertCircle />}
        </span>
      ) : null}

      <div className="ax-alert__body">
        {hasHeading || hasDesc ? (
          <div className="ax-alert__text" style={{ color: L.text, wordBreak: "break-word", overflowWrap: "anywhere" }}>
            {hasHeading ? <p style={{ margin: 0, fontFamily: "var(--ax-font-heading)", fontWeight: "var(--ax-fw-semibold)", fontSize: "var(--axa-h)", lineHeight: "var(--axa-hlh)" }}>{title}</p> : null}
            {hasDesc ? <div className="ax-alert__desc" style={{ margin: 0, fontWeight: 400, fontSize: "var(--ax-text-md)", lineHeight: 1.5 }}>{descNode}</div> : null}
          </div>
        ) : null}

        {hasExtra ? (
          <div className="ax-alert__extra" style={{ width: "100%", color: L.text, fontSize: "var(--ax-text-md)", lineHeight: 1.5, wordBreak: "break-word", overflowWrap: "anywhere" }}>
            {extraNode}
          </div>
        ) : null}

        {hasButtons ? (
          <div className="ax-alert__buttons">
            {secondaryAction ? (Button
              ? <Button variant={primaryAction ? "tertiary" : "secondary"} size="sm" leadingIcon={secondaryAction.icon} disabled={secondaryAction.disabled} onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>
              : <button type="button" onClick={secondaryAction.onClick}>{secondaryAction.label}</button>) : null}
            {primaryAction ? (Button
              ? <Button variant={secondaryAction ? "secondary" : "primary"} size="sm" leadingIcon={primaryAction.icon} disabled={primaryAction.disabled} onClick={primaryAction.onClick}>{primaryAction.label}</Button>
              : <button type="button" onClick={primaryAction.onClick}>{primaryAction.label}</button>) : null}
          </div>
        ) : null}

        {hasAction ? (
          actionHref ? (
            <a href={actionHref} onClick={onAction} className="ax-btn ax-btn--link-gray" style={{ ...linkBtnBase, ...actionStyle }}>{actionInner}</a>
          ) : (
            <button type="button" onClick={onAction} className="ax-btn ax-btn--link-gray" style={{ ...linkBtnBase, ...actionStyle }}>{actionInner}</button>
          )
        ) : null}
      </div>

      {hasClose ? (
        <div style={{ position: "relative", flexShrink: 0, width: "var(--axa-close)", height: "var(--axa-close)" }}>
          {dark ? (
            <CloseButton size="sm" darkBackground label={dismissLabel} onClick={onDismiss}
              style={{ position: "absolute", right: "var(--axa-dcr)", top: "var(--axa-dct)" }} />
          ) : (
            <UtilityButton hierarchy="tertiary" size="sm" label={dismissLabel} icon={<XClose />} onClick={onDismiss}
              style={{ position: "absolute", right: "var(--axa-cr)", top: "var(--axa-ct)", width: 32, height: 32, color: "var(--ax-icon-close)" }} />
          )}
        </div>
      ) : null}
    </>
  );

  return (
    <div
      role={v === "error" || v === "warning" ? "alert" : "status"}
      data-breakpoint={breakpoint}
      data-theme={dark ? "dark" : "light"}
      data-hierarchy={hierarchy === "secondary" ? "secondary" : "primary"}
      data-variant={v}
      className={`ax-alert ax-alert--${v}${layout === "inline" ? " ax-alert--inline" : ""}${compact ? " ax-alert--compact" : ""}${banner ? " ax-alert--banner" : ""} ${className}`}
      {...props}
      style={{
        ...(hasFooter ? { display: "flex", flexDirection: "column", boxSizing: "border-box", width: "100%" } : rowStyle),
        overflow: "hidden",
        background: L.bg, border: `1px solid ${L.bd}`, borderRadius: "var(--ax-radius-xl)",
        boxShadow: "var(--ax-shadow-xs)",
        fontFamily: "var(--ax-font-base)",
        ...style,
      }}
    >
      {hasFooter ? <div className="ax-alert__main" style={rowStyle}>{main}</div> : main}
      {hasFooter ? (
        <div className="ax-alert__footer" style={{ ...sidePad, background: footerBg, borderTop: `1px solid ${L.bd}`, color: dark ? "var(--ax-gray-100)" : "var(--ax-gray-900)" }}>
          {footer}
        </div>
      ) : null}
    </div>
  );
}

