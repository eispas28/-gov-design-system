import React from "react";
const rem = (n) => `${n / 16}rem`;

/* RadioGroupItem — selectable card row from the "Radio group item" Figma set.
   Axes: type (radio | checkbox | icon | card | payment | avatar) × size (sm | md)
   × selected × state (default | hover | focused | disabled). */

const SZ = {
  sm: { control: "1rem", media: "2rem", contentGap: "var(--ax-space-3)", textGap: 0, subGap: "var(--ax-space-1)", title: "var(--ax-text-sm)", body: "var(--ax-text-sm)" },
  md: { control: "1rem", media: "2.5rem", contentGap: "var(--ax-space-3)", textGap: "var(--ax-space-0-5)", subGap: "var(--ax-space-1-5)", title: "var(--ax-text-sm)", body: "var(--ax-text-sm)" },
};

function Control({ kind, selected, disabled, size = "sm" }) {
  const d = size === "md" && kind === "checkboxBase" ? 20 : 16;
  const on = !!selected;
  const accent = disabled ? "var(--ax-border-strong)" : "var(--ax-sea-depths)";
  const shell = {
    width: rem(d), height: rem(d), flexShrink: 0, boxSizing: "border-box",
    borderRadius: kind === "radio" ? "50%" : d >= 20 ? "var(--ax-radius-sm)" : "var(--ax-radius-xs)",
    border: `1px solid ${on ? accent : "var(--ax-border-strong)"}`,
    background: on ? accent : disabled ? "var(--ax-surface-disabled)" : "var(--ax-surface-card)",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    transition: "background .12s ease, border-color .12s ease",
  };
  return (
    <span aria-hidden="true" style={shell}>
      {on && kind === "radio" ? <span style={{ width: rem(d * 0.375), height: rem(d * 0.375), borderRadius: "50%", background: "var(--ax-white)" }} /> : null}
      {on && kind !== "radio" ? (
        <svg width={d * 0.7} height={d * 0.7} viewBox="0 0 12 12" fill="none"><path d="M10 3.5 4.75 8.75 2 6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      ) : null}
    </span>
  );
}

function Media({ type, size, icon, avatarSrc, paymentIcon }) {
  const s = SZ[size];
  if (type === "avatar") {
    return <span style={{ width: s.media, height: s.media, borderRadius: "50%", flexShrink: 0, background: avatarSrc ? `url(${avatarSrc}) center/cover no-repeat` : "var(--ax-gray-200)" }} />;
  }
  if (type === "payment") {
    return (
      <span style={{ width: "2.875rem", height: "2rem", flexShrink: 0, borderRadius: "var(--ax-radius-xs)", background: "var(--ax-surface-card)", boxShadow: "inset 0 0 0 1px var(--ax-border), var(--ax-shadow-xs)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.8125rem", fontWeight: 700, letterSpacing: ".02em", color: "var(--ax-text-secondary)", fontFamily: "var(--ax-font-base)" }}>{paymentIcon || "VISA"}</span>
    );
  }
  return (
    <span style={{ width: s.media, height: s.media, flexShrink: 0, borderRadius: "var(--ax-radius-md)", background: "var(--ax-white)", boxShadow: "inset 0 0 0 1px var(--ax-border-strong), var(--ax-shadow-xs)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: size === "md" ? "var(--ax-text-xl)" : "var(--ax-text-md)", color: "var(--ax-text-secondary)" }}>{icon}</span>
  );
}

export function RadioGroupItem({
  type = "radio", size = "sm", selected = false, disabled = false, focused = false,
  title = "Basic plan", subtext, supportingText, icon, avatarSrc, paymentIcon, badge,
  price, period, actions, name, value, onSelect, tabIndex, className = "", style = {}, ...props
}) {
  const [hover, setHover] = React.useState(false);
  const [kbFocus, setKbFocus] = React.useState(false);
  const titleId = React.useRef(`ax-rgi-${Math.random().toString(36).slice(2, 9)}`).current;
  const s = SZ[size];
  const isCard = type === "card";
  const trailing = type === "radio" ? "radio" : "checkbox";
  const textColor = disabled ? "var(--ax-text-disabled)" : "var(--ax-text-secondary)";
  const ring = focused || kbFocus ? ", var(--ax-focus-ring-control)" : "";
  const container = {
    position: "relative", boxSizing: "border-box", width: "100%", textAlign: "left",
    fontFamily: "var(--ax-font-base)", border: "none", appearance: "none",
    borderRadius: "var(--ax-radius-xl)",
    background: disabled ? "var(--ax-surface-hover)" : hover && !isCard ? "var(--ax-surface-hover)" : "var(--ax-surface-card)",
    boxShadow: `0px 0px 0px 1px #CED4DA${ring}`,
    display: "flex", flexDirection: isCard ? "column" : "row", gap: isCard ? 0 : "var(--ax-space-1)",
    padding: isCard ? 0 : "var(--ax-space-4)", alignItems: isCard ? "stretch" : "flex-start",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "background .12s ease, box-shadow .12s ease",
    ...style,
  };
  const handlers = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: disabled ? undefined : () => onSelect && onSelect(value),
    // Keyboard: Space/Enter select; arrow keys move to the next/previous option and select it (radio pattern).
    onFocus: (e) => { let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setKbFocus(v); },
    onBlur: () => setKbFocus(false),
    onKeyDown: (e) => {
      if (disabled) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); onSelect && onSelect(value); return; }
      const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!dir) return;
      const group = e.currentTarget.closest('[role="radiogroup"]');
      if (!group) return;
      e.preventDefault();
      const radios = [...group.querySelectorAll('[role="radio"]:not([aria-disabled="true"])')];
      const cur = radios.indexOf(e.target.closest('[role="radio"]'));
      const next = radios[(cur + dir + radios.length) % radios.length];
      if (next) { next.focus(); next.click(); }
    },
  };
  // The element that carries role="radio". With actions (buttons) inside, the radio moves to the
  // check indicator so interactive controls are not nested inside it.
  const radioProps = { role: "radio", "aria-checked": selected, "aria-disabled": disabled || undefined, tabIndex: disabled ? -1 : (tabIndex ?? 0) };
  const titleStyle = { fontSize: s.title, fontWeight: "var(--ax-fw-semibold, 600)", lineHeight: 1, color: disabled ? "var(--ax-text-disabled)" : "var(--ax-text-secondary)", whiteSpace: "nowrap" };
  const bodyStyle = { fontSize: s.body, lineHeight: 1.35, color: textColor };

  if (isCard) {
    return (
      <div {...radioProps} aria-labelledby={titleId} className={`ax-radio-item ${className}`} style={{ ...container, outline: "none" }} {...handlers} {...props}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-1)", padding: "var(--ax-space-3) var(--ax-space-5) var(--ax-space-3) var(--ax-space-3)", borderRadius: "var(--ax-radius-xl) var(--ax-radius-xl) 0 0", boxShadow: "inset 0 0 0 1px var(--ax-border-subtle)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-3)", flexGrow: 1, minWidth: 0 }}>
            <Media type="icon" size="md" icon={icon} />
            <span id={titleId} style={{ fontSize: "var(--ax-text-md)", fontWeight: 600, lineHeight: 1, color: disabled ? "var(--ax-text-disabled)" : "var(--ax-text-primary)" }}>{title}</span>
          </div>
          <Control kind="checkboxBase" size="md" selected={selected} disabled={disabled} />
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--ax-space-1)", padding: "var(--ax-space-4)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--ax-space-2)", flexGrow: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "var(--ax-space-1)" }}>
              <span style={{ fontSize: "var(--ax-h3)", fontWeight: 600, lineHeight: 1, color: disabled ? "var(--ax-text-disabled)" : "var(--ax-text-primary)" }}>{price || "$10"}</span>
              <span style={{ fontSize: "var(--ax-text-sm)", lineHeight: 1, paddingBottom: "0.1875rem", color: textColor }}>{period || "per month"}</span>
            </div>
            {supportingText ? <span style={bodyStyle}>{supportingText}</span> : null}
          </div>
          {badge ? <span style={{ flexShrink: 0 }}>{badge}</span> : null}
        </div>
      </div>
    );
  }

  const showMedia = type === "icon" || type === "avatar" || type === "payment";
  const leadingControl = type === "radio" || type === "checkbox";
  return (
    <div {...(actions ? {} : { ...radioProps, "aria-labelledby": titleId })} className={`ax-radio-item ${className}`} style={{ ...container, outline: "none" }} {...handlers} {...props}>
      <div style={{ display: "flex", flexDirection: "row", gap: type === "payment" ? "var(--ax-space-4)" : leadingControl ? (size === "md" ? "var(--ax-space-3)" : "var(--ax-space-2)") : s.contentGap, alignItems: "flex-start", flexGrow: 1, minWidth: 0 }}>
        {leadingControl ? <span {...(actions ? { ...radioProps, "aria-labelledby": titleId } : {})} style={{ display: "inline-flex", padding: "0.0625rem 0", flexShrink: 0, outline: "none" }}><Control kind={type} size={size} selected={selected} disabled={disabled} /></span> : null}
        {showMedia ? <Media type={type} size={size} icon={icon} avatarSrc={avatarSrc} paymentIcon={paymentIcon} /> : null}
        <div style={{ display: "flex", flexDirection: "column", gap: type === "payment" ? "var(--ax-space-3)" : s.textGap, flexGrow: 1, minWidth: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: type === "payment" ? "var(--ax-space-0-5)" : s.textGap }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: s.subGap, flexWrap: "wrap" }}>
              <span id={titleId} style={type === "payment" ? { fontSize: "var(--ax-text-md)", fontWeight: 500, lineHeight: "1.5rem", color: disabled ? "var(--ax-text-disabled)" : "var(--ax-gray-700)" } : titleStyle}>{title}</span>
              {subtext ? <span style={type === "payment" ? { fontSize: "var(--ax-text-md)", lineHeight: "1.5rem", color: textColor } : { ...bodyStyle, lineHeight: 1, whiteSpace: "nowrap" }}>{subtext}</span> : null}
            </div>
            {supportingText ? <span style={type === "payment" ? { fontSize: "var(--ax-text-md)", lineHeight: "1.5rem", color: textColor } : bodyStyle}>{supportingText}</span> : null}
          </div>
          {actions ? <div style={{ display: "flex", gap: "var(--ax-space-3)", alignItems: "center" }}>{actions}</div> : null}
        </div>
      </div>
      {!leadingControl ? <span {...(actions ? { ...radioProps, "aria-labelledby": titleId } : {})} style={{ display: "inline-flex", flexShrink: 0, outline: "none" }}><Control kind="checkboxBase" size={size} selected={selected} disabled={disabled} /></span> : null}
    </div>
  );
}

/* RadioGroupItemGroup — manages single-select across a list of items. */
export function RadioGroupItemGroup({ options = [], value, onChange, type = "radio", size = "sm", gap = 12, label, "aria-label": ariaLabel, className = "", style = {} }) {
  return (
    <div role="radiogroup" aria-label={ariaLabel || label} className={`ax-radio-item-group ${className}`} style={{ display: "flex", flexDirection: "column", gap, ...style }}>
      {options.map((o) => (
        <RadioGroupItem key={o.value} {...o} type={o.type || type} size={o.size || size} value={o.value} selected={value === o.value} onSelect={onChange}
          tabIndex={value === o.value || (value == null && o === options.find((x) => !x.disabled)) ? 0 : -1} />
      ))}
    </div>
  );
}
