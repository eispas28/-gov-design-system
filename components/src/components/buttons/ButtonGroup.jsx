import React from "react";

/**
 * ButtonGroup — connected buttons (Buttons.fig "_Button group base"). Two modes:
 *  - Actions (no `value`): each button does something once (Edit / Duplicate / Delete), like Primer's ButtonGroup.
 *  - Select (pass `value` + `onChange`): one option stays active, e.g. order-status filters above a table.
 *    The active item has a light grey fill (--ax-gray-200 #E9ECEF), #212529 text (13.0:1) and bold (700) text,
 *    so it is not shown by colour alone (WCAG 1.4.1). role="radiogroup" / role="radio" + aria-checked,
 *    one Tab stop, arrow keys move and select.
 * Segments: min-height 40 (sm 36, lg 44), Roboto 14/20 semibold, gap 6 (dot: 8), padding 8/16
 * (leading icon 8/16/8/14, icon-only 8/12). Hover: bg #FAFAFA, text #252B37.
 * Shell: radius 8, 1px #D5D7DA border and dividers (Figma), shadow-xs. The border is decorative (each
 * button has a text label or aria-label), so it is exempt from 3:1.
 * role="toolbar" (pass `label`) makes it one Tab stop with ArrowLeft/ArrowRight/Home/End between buttons.
 */
export function ButtonGroup(props) {
  if (props.value !== undefined) return <SelectGroup {...props} />;
  return <ActionGroup {...props} />;
}

function ActionGroup({ items = [], onChange, size = "md", toolbar = false, label, className = "", style = {} }) {
  const h = size === "sm" ? 36 : size === "lg" ? 44 : 40;
  const fs = size === "lg" ? 16 : 14;
  const lh = size === "lg" ? "1.5rem" : "1.25rem";
  const [cur, setCur] = React.useState(0);
  const firstEnabled = items.findIndex((it) => !it.disabled);
  const stop = items[cur] && !items[cur].disabled ? cur : firstEnabled;
  const onKeyDown = (e) => {
    if (!toolbar) return;
    const btns = [...e.currentTarget.querySelectorAll("button:not(:disabled)")];
    const i = btns.indexOf(document.activeElement);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: btns.length - 1 }[e.key];
    if (to == null || i < 0) return;
    e.preventDefault();
    const next = btns[(to + btns.length) % btns.length];
    next.focus();
    setCur(Number(next.dataset.index));
  };
  return (
    <div className={`ax-btn-group ${className}`} role={toolbar ? "toolbar" : "group"} aria-label={label}
      onKeyDown={onKeyDown}
      style={{
        display: "inline-flex", flexDirection: "row", alignItems: "stretch",
        borderRadius: "var(--ax-radius-md)", overflow: "hidden", isolation: "isolate",
        border: "1px solid #D5D7DA", boxShadow: "0px 1px 2px 0px rgba(10,13,18,0.05)",
        ...style,
      }}>
      {items.map((item, i) => {
        const v = item.value ?? item.label;
        return (
          <Segment key={v ?? i} index={i} item={item} first={i === 0} h={h} fs={fs} lh={lh} lg={size === "lg"}
            tabIndex={toolbar ? (i === stop ? 0 : -1) : undefined}
            onFocusIndex={() => setCur(i)}
            onSelect={(e) => { if (item.disabled) return; item.onClick && item.onClick(e); onChange && onChange(v); }} />
        );
      })}
    </div>
  );
}

// Count badge — same look as the Tabs badge (Figma): #FAFAFA fill, #E9EAEB ring, #414651 text (9.9:1).
function CountBadge({ value, label, lg }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      height: lg ? "1.5rem" : "1.375rem", padding: lg ? "0.125rem 0.625rem" : "0.125rem 0.5rem", boxSizing: "border-box",
      borderRadius: "var(--ax-radius-full)", background: "#FAFAFA", boxShadow: "inset 0 0 0 1px #E9EAEB", color: "#414651",
      fontFamily: "var(--ax-font-base)", fontSize: lg ? "var(--ax-text-sm)" : "var(--ax-text-xs)", lineHeight: lg ? "1.25rem" : "1.125rem",
      fontWeight: "var(--ax-fw-medium)", whiteSpace: "nowrap",
    }}>
      <span aria-hidden={label ? "true" : undefined}>{value}</span>
      {label ? <span style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: 0 }}>{label}</span> : null}
    </span>
  );
}

function Segment({ item, index, first, h, fs, lh, lg, tabIndex, onFocusIndex, onSelect }) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const iconOnly = item.iconOnly || (item.icon && !item.label);
  const dot = !!item.dot;
  const dis = !!item.disabled;
  const lit = !dis && hover;
  const pad = iconOnly ? "0.5rem 0.75rem" : item.icon ? "0.5rem 1rem 0.5rem 0.875rem" : "0.5rem 1rem";
  return (
    <button type="button" disabled={dis} tabIndex={tabIndex} data-index={index}
      className="ax-btn-group-item"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={(e) => { onFocusIndex && onFocusIndex(); let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setFocus(v); }}
      onBlur={() => setFocus(false)}
      onClick={onSelect}
      title={iconOnly && item.label ? item.label : undefined}
      aria-label={iconOnly ? (item.badge != null ? `${item.label}, ${item.badgeLabel || item.badge}` : item.label) : undefined}
      style={{
        display: "inline-flex", flexDirection: "row", gap: dot ? "var(--ax-space-2)" : "var(--ax-space-1-5)",
        alignItems: "center", justifyContent: "center", boxSizing: "border-box",
        minHeight: h, padding: pad,
        background: hover && !dis ? "rgb(250,250,250)" : "rgb(255,255,255)",
        color: dis ? "rgb(113,118,128)" : lit ? "rgb(37,43,55)" : "rgb(65,70,81)",
        border: "none", borderLeft: first ? "none" : "1px solid #D5D7DA",
        fontFamily: "var(--ax-font-base)", fontSize: fs, lineHeight: lh, fontWeight: 600,
        whiteSpace: "nowrap", cursor: dis ? "not-allowed" : "pointer", appearance: "none", outline: "none",
        position: "relative", zIndex: focus ? 2 : 0,
        // Inset ring: the shell clips with overflow hidden, so an outside ring would be cut off.
        boxShadow: focus ? "inset 0 0 0 2px var(--ax-focus-control)" : "none",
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
      {item.badge != null ? <CountBadge value={item.badge} label={item.badgeLabel} lg={lg} /> : null}
    </button>
  );
}

/* ---- Select mode (value) ---- */
const SR = { position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: 0 };

function SelectGroup({ items = [], value, onChange, label, size = "md", fullWidth = false, className = "", style = {} }) {
  const h = size === "sm" ? 36 : size === "lg" ? 44 : 40;
  const fs = size === "lg" ? 16 : 14;
  const lh = size === "lg" ? "1.5rem" : "1.25rem";
  const lg = size === "lg";
  const keyOf = (it) => it.value ?? it.label;
  const enabled = items.filter((it) => !it.disabled);
  const activeKey = items.some((it) => keyOf(it) === value && !it.disabled) ? value : (enabled[0] ? keyOf(enabled[0]) : undefined);
  const refs = React.useRef([]);

  const onKeyDown = (e, i) => {
    const order = items.map((it, k) => k).filter((k) => !items[k].disabled);
    const pos = order.indexOf(i);
    let to = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") to = order[(pos + 1) % order.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = order[(pos - 1 + order.length) % order.length];
    else if (e.key === "Home") to = order[0];
    else if (e.key === "End") to = order[order.length - 1];
    else if (e.key === " " || e.key === "Enter") { e.preventDefault(); onChange && onChange(keyOf(items[i])); return; }
    if (to == null) return;
    e.preventDefault();
    refs.current[to] && refs.current[to].focus();
    onChange && onChange(keyOf(items[to]));
  };

  return (
    <div role="radiogroup" aria-label={label} className={`ax-btn-group ax-btn-group--select ${className}`} style={{
      display: fullWidth ? "flex" : "inline-flex", width: fullWidth ? "100%" : undefined, alignSelf: fullWidth ? undefined : "flex-start", alignItems: "stretch",
      borderRadius: "var(--ax-radius-md)", overflow: "hidden", isolation: "isolate",
      border: "1px solid #D5D7DA", boxShadow: "0px 1px 2px 0px rgba(10,13,18,0.05)", background: "#FFFFFF",
      ...style,
    }}>
      {items.map((it, i) => (
        <SelectSegment key={keyOf(it) ?? i} item={it} first={i === 0} active={keyOf(it) === activeKey}
          h={h} fs={fs} lh={lh} lg={lg} fullWidth={fullWidth}
          btnRef={(el) => (refs.current[i] = el)}
          onKeyDown={(e) => onKeyDown(e, i)}
          onSelect={() => !it.disabled && onChange && onChange(keyOf(it))} />
      ))}
    </div>
  );
}

function SelectSegment({ item, first, active, h, fs, lh, lg, fullWidth, btnRef, onKeyDown, onSelect }) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const dis = !!item.disabled;
  const iconOnly = item.iconOnly || (item.icon && !item.label);
  const color = dis ? "rgb(113,118,128)" : active || hover ? "#212529" : "#414651";
  const name = iconOnly ? (item.badge != null ? `${item.label}, ${item.badgeLabel || item.badge}` : item.label) : undefined;
  return (
    <button type="button" role="radio" aria-checked={active} aria-label={name} title={iconOnly ? item.label : undefined}
      ref={btnRef} disabled={dis} tabIndex={active ? 0 : -1}
      className={`ax-btn-group-item ${active ? "ax-btn-group-item--active" : ""}`}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={(e) => { let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setFocus(v); }}
      onBlur={() => setFocus(false)}
      onKeyDown={onKeyDown} onClick={onSelect}
      style={{
        position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center",
        gap: "var(--ax-space-1-5)", boxSizing: "border-box", minHeight: h,
        padding: iconOnly ? "0.5rem 0.75rem" : "0.5rem 1rem",
        flex: fullWidth ? "1 1 0" : "0 0 auto",
        background: active ? "var(--ax-gray-200)" : hover && !dis ? "#F8F9FA" : "#FFFFFF",
        color, border: "none", borderLeft: first ? "none" : "1px solid #D5D7DA",
        fontFamily: "var(--ax-font-base)", fontSize: fs, lineHeight: lh, fontWeight: active ? 700 : 600,
        whiteSpace: "nowrap", cursor: dis ? "not-allowed" : "pointer", appearance: "none", outline: "none",
        zIndex: focus ? 2 : 0,
        boxShadow: focus ? "inset 0 0 0 2px var(--ax-focus-control)" : "none",
        transition: "background .12s ease, color .12s ease",
      }}>
      {item.icon ? <span aria-hidden="true" style={{ display: "inline-flex", width: "1.25rem", height: "1.25rem", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-text-lg)", lineHeight: 1 }}>{item.icon}</span> : null}
      {iconOnly ? null : <span>{item.label}</span>}
      {item.badge != null ? <CountBadge value={item.badge} label={item.badgeLabel} lg={lg} /> : null}
    </button>
  );
}
