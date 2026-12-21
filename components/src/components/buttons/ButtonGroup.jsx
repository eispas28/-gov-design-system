import React from "react";

/**
 * ButtonGroup — Buttons.fig "_Button group base" (Current × Icon False|Leading|Only|Dot × State).
 * Segments: min-height 40, 1px rgb(213,215,218) dividers, Roboto 14/20 semibold, gap 6 (dot: 8),
 * padding 8/16 (leading icon 8/16/8/14, icon-only 8/12). Current & hover: bg #FAFAFA, text #252B37.
 * Shell: radius 8, 1px --ax-border-button (#848B92, 3:1 like the secondary button; Figma's #D5D7DA is 1.4:1)
 * outer border and dividers, shadow-xs.
 */
export function ButtonGroup({ items = [], value, onChange, size = "md", className = "", style = {} }) {
  const h = size === "sm" ? 36 : size === "lg" ? 44 : 40;
  const fs = size === "lg" ? 16 : 14;
  const lh = size === "lg" ? "1.5rem" : "1.25rem";
  return (
    <div className={`ax-btn-group ${className}`} role="group" style={{
      display: "inline-flex", flexDirection: "row", alignItems: "stretch",
      borderRadius: "var(--ax-radius-md)", overflow: "hidden", isolation: "isolate",
      border: "1px solid var(--ax-border-button)", boxShadow: "0px 1px 2px 0px rgba(10,13,18,0.05)",
      ...style,
    }}>
      {items.map((item, i) => {
        const v = item.value ?? item.label;
        return (
          <Segment key={v ?? i} item={item} active={v === value} first={i === 0} h={h} fs={fs} lh={lh}
            onSelect={() => !item.disabled && onChange && onChange(v)} />
        );
      })}
    </div>
  );
}

function Segment({ item, active, first, h, fs, lh, onSelect }) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const iconOnly = item.iconOnly || (item.icon && !item.label);
  const dot = !!item.dot;
  const dis = !!item.disabled;
  const lit = !dis && (active || hover);
  const pad = iconOnly ? "0.5rem 0.75rem" : item.icon ? "0.5rem 1rem 0.5rem 0.875rem" : "0.5rem 1rem";
  return (
    <button type="button" aria-pressed={active} disabled={dis}
      className={`ax-btn-group-item ${active ? "ax-btn-group-item--active" : ""}`}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={(e) => { let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setFocus(v); }}
      onBlur={() => setFocus(false)}
      onClick={onSelect}
      title={iconOnly && item.label ? item.label : undefined}
      aria-label={iconOnly ? item.label : undefined}
      style={{
        display: "inline-flex", flexDirection: "row", gap: dot ? "var(--ax-space-2)" : "var(--ax-space-1-5)",
        alignItems: "center", justifyContent: "center", boxSizing: "border-box",
        minHeight: h, padding: pad,
        background: active || (hover && !dis) ? "rgb(250,250,250)" : "rgb(255,255,255)",
        color: dis ? "rgb(113,118,128)" : lit ? "rgb(37,43,55)" : "rgb(65,70,81)",
        border: "none", borderLeft: first ? "none" : "1px solid var(--ax-border-button)",
        fontFamily: "var(--ax-font-base)", fontSize: fs, lineHeight: lh, fontWeight: 600,
        whiteSpace: "nowrap", cursor: dis ? "not-allowed" : "pointer", appearance: "none", outline: "none",
        position: "relative", zIndex: focus ? 2 : active ? 1 : 0,
        // Inset ring: the shell clips with overflow hidden, so an outside ring would be cut off.
        boxShadow: focus ? "inset 0 0 0 2px var(--ax-blue-400)" : "none",
        transition: "background .12s ease, color .12s ease",
      }}>
      {dot ? (
        <span aria-hidden="true" style={{ width: "0.625rem", height: "0.625rem", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ width: "0.5rem", height: "0.5rem", borderRadius: "50%", background: dis ? "rgb(164,167,174)" : (item.dotColor || "rgb(23,178,106)") }}></span>
        </span>
      ) : item.icon ? (
        <span aria-hidden="true" style={{ width: "1.25rem", height: "1.25rem", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-text-lg)", lineHeight: 1 }}>{item.icon}</span>
      ) : null}
      {iconOnly ? null : item.label}
    </button>
  );
}
