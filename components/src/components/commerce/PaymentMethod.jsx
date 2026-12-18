import React from "react";

const BRANDS = {
  visa: { label: "VISA", color: "#1a1f71" },
  mastercard: { label: "MC", color: "#eb001b" },
  amex: { label: "AMEX", color: "#006fcf" },
  discover: { label: "DISC", color: "#e87722" },
};

/**
 * PaymentMethod — a saved card row (brand chip + masked number + actions).
 * Mirrors the order "Payment Method · ending with 9849" pattern.
 */
export function PaymentMethod({ brand = "visa", last4 = "0000", label, selected = false, onSelect, action, className = "", style = {} }) {
  const b = BRANDS[brand] || BRANDS.visa;
  return (
    <div onClick={onSelect} className={`ax-payment ${className}`} style={{
      display: "flex", alignItems: "center", gap: "0.875rem", padding: "0.875rem var(--ax-space-4)",
      border: `1px solid ${selected ? "var(--ax-sea-depths)" : "var(--ax-border)"}`,
      borderRadius: "var(--ax-radius-lg)", background: selected ? "var(--ax-teal-50)" : "var(--ax-surface-card)",
      cursor: onSelect ? "pointer" : "default", fontFamily: "var(--ax-font-base)", ...style,
    }}>
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "2.875rem", height: "1.875rem", borderRadius: "var(--ax-radius-sm)", background: "#fff", border: "1px solid var(--ax-border-subtle)", color: b.color, fontWeight: 800, fontStyle: "italic", fontSize: "var(--ax-text-xs)", flexShrink: 0 }}>{b.label}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "var(--ax-text-sm)", fontWeight: 600, color: "var(--ax-text-primary)" }}>{label || `${brand[0].toUpperCase()}${brand.slice(1)} ending with ${last4}`}</div>
        <div style={{ fontSize: "0.8125rem", color: "var(--ax-text-tertiary)" }}>Credit Card (CC)</div>
      </div>
      {action || (onSelect ? (
        <span aria-hidden="true" style={{ width: "1.25rem", height: "1.25rem", borderRadius: "50%", border: `2px solid ${selected ? "var(--ax-sea-depths)" : "var(--ax-border-strong)"}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          {selected ? <span style={{ width: "0.625rem", height: "0.625rem", borderRadius: "50%", background: "var(--ax-sea-depths)" }} /> : null}
        </span>
      ) : null)}
    </div>
  );
}
