import React from "react";

/**
 * NumberStepper — minus button, a number field you can type in, plus button (e.g. number of copies).
 * Joined like ButtonGroup, but it is a form field, so the outer border is the input border
 * (--ax-border-input #8D949B, 3.07:1) and FormField can wrap it for label / hint / error.
 *
 * Accessibility: the field is a native text input with inputMode="numeric" and role="spinbutton"
 * (aria-valuenow / -valuemin / -valuemax); ArrowUp/ArrowDown step, PageUp/PageDown step x10,
 * Home/End jump to min/max. The buttons are named "Decrease {label}" / "Increase {label}" and are
 * disabled at min / max. Values typed out of range are clamped on blur.
 */
const SIZES = { sm: { h: 36, fs: 14, w: 56 }, md: { h: 40, fs: 16, w: 64 }, lg: { h: 44, fs: 16, w: 72 } };

const Minus = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.167 10h11.666" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" /></svg>);
const Plus = () => (<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 4.167v11.666M4.167 10h11.666" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" /></svg>);

function StepButton({ label, disabled, onClick, children, h, side }) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  return (
    <button type="button" aria-label={label} title={label} disabled={disabled} tabIndex={-1}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={(e) => { let v = true; try { v = e.target.matches(":focus-visible"); } catch (_) {} setFocus(v); }}
      onBlur={() => setFocus(false)}
      onClick={onClick}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", width: h, minHeight: h, padding: 0,
        border: "none", [side === "left" ? "borderRight" : "borderLeft"]: "1px solid var(--ax-border-input)",
        background: disabled ? "var(--ax-gray-100)" : hover ? "#F8F9FA" : "#FFFFFF",
        color: disabled ? "#ADB5BD" : hover ? "#212529" : "#495057",
        cursor: disabled ? "not-allowed" : "pointer", appearance: "none", outline: "none",
        boxShadow: focus ? "inset 0 0 0 2px var(--ax-focus-control)" : "none",
      }}>{children}</button>
  );
}

export function NumberStepper({
  value, defaultValue = 1, onChange, min = 0, max = Infinity, step = 1,
  label = "quantity", size = "md", disabled = false, invalid = false, id, className = "", style = {}, ...props
}) {
  const s = SIZES[size] || SIZES.md;
  const controlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const cur = controlled ? value : inner;
  const [text, setText] = React.useState(String(cur ?? ""));
  React.useEffect(() => { setText(String(cur ?? "")); }, [cur]);
  const [focus, setFocus] = React.useState(false);

  const clamp = (n) => Math.min(max, Math.max(min, n));
  const set = (n) => { const v = clamp(n); if (!controlled) setInner(v); onChange && onChange(v); setText(String(v)); };
  const num = Number(cur) || 0;

  const onKeyDown = (e) => {
    const k = { ArrowUp: step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 }[e.key];
    if (k != null) { e.preventDefault(); set(num + k); return; }
    if (e.key === "Home" && Number.isFinite(min)) { e.preventDefault(); set(min); }
    if (e.key === "End" && Number.isFinite(max)) { e.preventDefault(); set(max); }
  };

  return (
    <div className={`ax-stepper ${className}`} style={{
      display: "inline-flex", alignItems: "stretch", alignSelf: "flex-start", height: s.h, boxSizing: "border-box",
      borderRadius: "var(--ax-radius-md)", overflow: "hidden", background: "#FFFFFF",
      border: `1px solid ${invalid ? "var(--ax-border-error)" : "var(--ax-border-input)"}`,
      boxShadow: focus ? (invalid ? "var(--ax-ring-error)" : "var(--ax-focus-ring)") : "0px 1px 2px 0px rgba(10,13,18,0.05)",
      opacity: disabled ? 0.6 : 1, ...style,
    }}>
      <StepButton side="left" h={s.h - 2} label={`Decrease ${label}`} disabled={disabled || num <= min} onClick={() => set(num - step)}><Minus /></StepButton>
      <input id={id} type="text" inputMode="numeric" role="spinbutton" disabled={disabled}
        aria-label={id ? undefined : label} aria-valuenow={num} aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined} aria-invalid={invalid || undefined}
        value={text}
        onChange={(e) => { const t = e.target.value.replace(/[^\d-]/g, ""); setText(t); if (t !== "" && t !== "-" && !isNaN(Number(t))) { const v = Number(t); if (!controlled) setInner(v); onChange && onChange(v); } }}
        onBlur={() => { setFocus(false); set(text === "" || isNaN(Number(text)) ? (Number.isFinite(min) ? min : 0) : Number(text)); }}
        onFocus={() => setFocus(true)}
        onKeyDown={onKeyDown}
        style={{
          width: s.w, border: "none", outline: "none", textAlign: "center", padding: 0, margin: 0,
          fontFamily: "var(--ax-font-base)", fontSize: s.fs, fontWeight: 500, color: "var(--ax-text-primary)",
          background: "transparent", MozAppearance: "textfield",
        }} {...props} />
      <StepButton side="right" h={s.h - 2} label={`Increase ${label}`} disabled={disabled || num >= max} onClick={() => set(num + step)}><Plus /></StepButton>
    </div>
  );
}
