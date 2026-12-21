import React from "react";

// Buttons.fig "Dropdown" (Type Button | Icon | Avatar × Open) + "_Dropdown list item" + "_Dropdown list header".
const SH = "inset 0px 0px 0px 1px rgba(10,13,18,0.18), inset 0px -2px 0px 0px rgba(10,13,18,0.05), 0px 1px 2px 0px rgba(10,13,18,0.05)";
const RING = "var(--ax-focus-ring)";
const Chevron = ({ up }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ transform: up ? "rotate(180deg)" : "none", transition: "transform .15s ease" }}>
    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);
const Dots = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="3" r="1.4"></circle><circle cx="8" cy="8" r="1.4"></circle><circle cx="8" cy="13" r="1.4"></circle></svg>
);

function ButtonTrigger({ label, icon, open }) {
  const [hover, setHover] = React.useState(false);
  return (
    <span role="button" tabIndex={0} aria-haspopup="menu" aria-expanded={open} className="ax-dd-trigger"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        height: "2.5rem", boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: "var(--ax-space-1)", padding: "0.625rem 0.875rem",
        borderRadius: "var(--ax-radius-sm)", background: hover ? "rgb(242,242,242)" : "rgb(255,255,255)",
        boxShadow: "inset 0 0 0 1px var(--ax-border-input), " + SH + (open ? ", " + RING : ""),
        fontFamily: "var(--ax-font-base)", fontWeight: 600, fontSize: "var(--ax-text-sm)", lineHeight: "1.25rem",
        color: "rgb(73,80,87)", cursor: "pointer", whiteSpace: "nowrap", outline: "none",
      }}>
      {icon ? <span aria-hidden="true" style={{ width: "1.25rem", height: "1.25rem", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "1.0625rem", color: "rgb(173,181,189)" }}>{icon}</span> : null}
      <span style={{ padding: "0 var(--ax-space-0-5)" }}>{label}</span>
      <span style={{ display: "inline-flex", color: "rgb(173,181,189)" }}><Chevron up={open}></Chevron></span>
    </span>
  );
}

function IconTrigger({ open, label }) {
  const [hover, setHover] = React.useState(false);
  return (
    <span role="button" tabIndex={0} aria-haspopup="menu" aria-expanded={open} className="ax-dd-trigger" aria-label={label || "More"}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "var(--ax-space-1-5)", borderRadius: "var(--ax-radius-sm)",
        background: open ? "rgb(255,255,255)" : hover ? "rgb(242,242,242)" : "transparent",
        boxShadow: open ? RING : "none", color: hover || open ? "rgb(73,80,87)" : "rgb(113,118,128)", cursor: "pointer",
      }}>
      <Dots></Dots>
    </span>
  );
}

function AvatarTrigger({ open, avatar, label }) {
  return (
    <span role="button" tabIndex={0} aria-haspopup="menu" aria-expanded={open} className="ax-dd-trigger" aria-label={label || "Account menu"}
      style={{
        width: "2.5rem", height: "2.5rem", borderRadius: "50%", overflow: "hidden", display: "inline-flex", alignItems: "center", justifyContent: "center",
        background: "rgb(245,245,245)", boxShadow: "inset 0 0 0 0.75px rgba(0,0,0,0.08)" + (open ? ", " + RING : ""),
        cursor: "pointer", color: "rgb(113,118,128)", fontFamily: "var(--ax-font-base)", fontWeight: 600, fontSize: "var(--ax-text-md)",
      }}>
      {typeof avatar === "string" && /[./]/.test(avatar)
        ? <img src={avatar} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        : (avatar || <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 21c0-1.4 0-2.1-.17-2.67a4 4 0 0 0-2.66-2.66C16.6 15.5 15.9 15.5 14.5 15.5h-5c-1.4 0-2.1 0-2.67.17a4 4 0 0 0-2.66 2.66C4 18.9 4 19.6 4 21M16.5 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>)}
    </span>
  );
}

function Item({ it, close }) {
  const [hover, setHover] = React.useState(false);
  const dis = !!it.disabled;
  const lit = hover && !dis;
  const color = dis ? "rgb(108,117,125)" : it.danger ? (lit ? "rgb(180,35,24)" : "rgb(217,45,32)") : lit ? "rgb(33,37,41)" : "rgb(73,80,87)";
  return (
    <div style={{ display: "flex", padding: "0.0625rem var(--ax-space-1-5)" }}>
      <button type="button" role={it.checkbox ? "menuitemcheckbox" : "menuitem"} aria-checked={it.checkbox ? !!it.checked : undefined} disabled={dis}
        className="ax-dd-item" tabIndex={-1}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onClick={() => { if (!it.checkbox) close(); it.onClick && it.onClick(); }}
        style={{
          flexGrow: 1, display: "flex", alignItems: "center", gap: "var(--ax-space-3)", padding: "var(--ax-space-2) 0.625rem", borderRadius: "var(--ax-radius-sm)",
          border: "none", appearance: "none", textAlign: "left", cursor: dis ? "not-allowed" : "pointer",
          background: lit ? (it.danger ? "rgb(254,243,242)" : "rgb(250,250,250)") : "transparent",
          fontFamily: "var(--ax-font-base)", outline: "none",
        }}>
        <span style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-2)", flexGrow: 1, minWidth: 0 }}>
          {it.checkbox ? (
            <span aria-hidden="true" style={{ width: "1rem", height: "1rem", flexShrink: 0, boxSizing: "border-box", borderRadius: "var(--ax-radius-xs)", border: "1px solid " + (it.checked ? "rgb(13,82,87)" : "rgb(213,215,218)"), background: it.checked ? "rgb(13,82,87)" : "rgb(255,255,255)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              {it.checked ? <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M10 3 4.5 8.5 2 6" stroke="#fff" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"></path></svg> : null}
            </span>
          ) : it.icon ? (
            <span aria-hidden="true" style={{ width: "1rem", height: "1rem", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.9375rem", color: dis ? "rgb(164,167,174)" : it.danger ? color : "rgb(113,118,128)" }}>{it.icon}</span>
          ) : null}
          <span style={{ flexGrow: 1, fontWeight: 600, fontSize: "var(--ax-text-sm)", lineHeight: "1.25rem", color, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.label}</span>
        </span>
        {it.shortcut ? (
          <span style={{ flexShrink: 0, borderRadius: "var(--ax-radius-xs)", boxShadow: "inset 0 0 0 1px rgb(233,234,235)", padding: "0.0625rem var(--ax-space-1)", fontWeight: 500, fontSize: "var(--ax-text-xs)", lineHeight: "1.125rem", color: "rgb(113,118,128)" }}>{it.shortcut}</span>
        ) : null}
      </button>
    </div>
  );
}

/**
 * Dropdown — click-to-open menu. Built-in triggers (`type`) or pass a custom `trigger`.
 * items: [{ label, icon, shortcut, onClick, danger, disabled, checkbox, checked, divider, header }].
 */
export function Dropdown({ type = "button", trigger, label = "Account", icon, avatar, header, headerContent, items = [], align, width = 248, className = "", style = {} }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  const menuRef = React.useRef(null);
  const pending = React.useRef(null); // "first" | "last" when opened from the keyboard
  const itemsOf = () => (menuRef.current ? [...menuRef.current.querySelectorAll(".ax-dd-item:not(:disabled)")] : []);
  const trigEl = () => (ref.current ? ref.current.querySelector(".ax-dd-trigger, [aria-haspopup], button, [tabindex]") : null);
  const close = (refocus) => { setOpen(false); if (refocus) { const t = trigEl(); t && t.focus(); } };
  React.useEffect(() => {
    if (!open || !pending.current) return;
    const list = itemsOf();
    const el = pending.current === "last" ? list[list.length - 1] : list[0];
    pending.current = null;
    el && el.focus();
  }, [open]);
  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") { e.preventDefault(); close(true); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);
  const side = align || (type === "button" && !trigger ? "left" : "right");
  const trig = trigger
    ? (React.isValidElement(trigger)
        ? React.cloneElement(trigger, {
            "aria-haspopup": "menu", "aria-expanded": open, className: `${trigger.props.className || ""} ax-dd-trigger`.trim(),
            // a non-button element used as trigger becomes a focusable button
            ...(typeof trigger.type === "string" && trigger.type !== "button" && !trigger.props.role ? { role: "button", tabIndex: trigger.props.tabIndex ?? 0 } : {}),
          })
        : trigger)
    : type === "icon" ? <IconTrigger open={open} label={label}></IconTrigger>
    : type === "avatar" ? <AvatarTrigger open={open} avatar={avatar} label={label}></AvatarTrigger>
    : <ButtonTrigger open={open} label={label} icon={icon}></ButtonTrigger>;
  return (
    <div ref={ref} className={`ax-dropdown ${className}`} style={{ position: "relative", display: "inline-block", ...style }}>
      <span onClick={() => setOpen((o) => !o)} onKeyDown={(e) => {
        // Menu button pattern: Enter/Space/ArrowDown open and focus the first item; ArrowUp the last.
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") { e.preventDefault(); pending.current = "first"; if (open) { const l = itemsOf(); l[0] && l[0].focus(); } else setOpen(true); }
        else if (e.key === "ArrowUp") { e.preventDefault(); pending.current = "last"; if (open) { const l = itemsOf(); l[l.length - 1] && l[l.length - 1].focus(); } else setOpen(true); }
      }} style={{ display: "inline-flex" }}>{trig}</span>
      {open ? (
        <div role="menu" ref={menuRef} aria-label={typeof label === "string" ? label : "Menu"}
          onKeyDown={(e) => {
            const list = itemsOf();
            const i = list.indexOf(document.activeElement);
            const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[e.key];
            if (to != null && list.length) { e.preventDefault(); list[(to + list.length) % list.length].focus(); }
            else if (e.key === "Tab") { setOpen(false); }
          }}
          style={{
          position: "absolute", top: "calc(100% + 0.5rem)", [side]: 0, zIndex: "var(--ax-z-dropdown, 1000)",
          width, boxSizing: "border-box", overflow: "hidden", borderRadius: "var(--ax-radius-md)", background: "rgb(255,255,255)",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.08), 0px 12px 16px -4px rgba(10,13,18,0.08), 0px 4px 6px -2px rgba(10,13,18,0.03), 0px 2px 2px -1px rgba(10,13,18,0.04)",
          display: "flex", flexDirection: "column", fontFamily: "var(--ax-font-base)",
        }}>
          {headerContent ? (
            <div style={{ padding: "var(--ax-space-3)", borderBottom: "1px solid rgb(233,236,239)" }}>{headerContent}</div>
          ) : header ? (
            <div style={{ padding: "var(--ax-space-3) var(--ax-space-4)", borderBottom: "1px solid rgb(233,236,239)", fontWeight: 600, fontSize: "var(--ax-text-sm)", lineHeight: "1.25rem", color: "rgb(73,80,87)" }}>{header}</div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", padding: "var(--ax-space-1) 0" }}>
            {items.map((it, i) => {
              if (it.divider) return <div key={i} style={{ padding: "var(--ax-space-1) 0" }}><div style={{ height: 1, background: "rgb(233,234,235)" }}></div></div>;
              if (it.header) return <div key={i} style={{ padding: "var(--ax-space-2) var(--ax-space-4) var(--ax-space-1)", fontWeight: 600, fontSize: "var(--ax-text-xs)", lineHeight: "1.125rem", color: "rgb(113,118,128)" }}>{it.header}</div>;
              return <Item key={i} it={it} close={() => close(true)}></Item>;
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
