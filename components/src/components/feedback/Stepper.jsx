import React from "react";

/**
 * Stepper — horizontal order-flow progress indicator.
 * Steps are { label, description? }. `current` is the 0-based active index.
 * Completed steps show a check + teal connector; current shows a ring.
 */
export function Stepper({ steps = [], current = 0, type = "number", className = "", style = {} }) {
  return (
    <ol className={`ax-stepper ${className}`} style={{ display: "flex", listStyle: "none", margin: 0, padding: 0, ...style }}>
      {steps.map((step, i) => {
        const status = i < current ? "complete" : i === current ? "current" : "upcoming";
        const last = i === steps.length - 1;
        const circleBg = status === "complete" ? "var(--ax-sea-depths)" : status === "current" ? "var(--ax-surface-card)" : "var(--ax-surface-card)";
        const circleBd = status === "upcoming" ? "var(--ax-gray-300)" : "var(--ax-sea-depths)";
        const circleFg = status === "complete" ? "#fff" : status === "current" ? "var(--ax-sea-depths)" : "var(--ax-text-tertiary)";
        return (
          <li key={i} aria-current={status === "current" ? "step" : undefined} style={{ flex: last ? "0 0 auto" : 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
              <span style={{
                width: "2rem", height: "2rem", flexShrink: 0, borderRadius: "var(--ax-radius-full)",
                background: circleBg, border: `2px solid ${circleBd}`, color: circleFg,
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", fontWeight: "var(--ax-fw-semibold)",
                boxShadow: status === "current" ? "var(--ax-ring)" : "none",
              }}>
                {status === "complete"
                  ? <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  : (type === "number" ? i + 1 : <span style={{ width: "0.5rem", height: "0.5rem", borderRadius: "50%", background: "currentColor" }} />)}
              </span>
              {!last ? <span style={{ flex: 1, height: 2, margin: "0 var(--ax-space-2)", background: i < current ? "#087990" : "var(--ax-gray-200)", borderRadius: "0.125rem" }} /> : null}
            </div>
            <div style={{ paddingTop: "var(--ax-space-2)", paddingRight: "var(--ax-space-3)" }}>
              <div style={{ fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", fontWeight: "var(--ax-fw-semibold)", color: status === "upcoming" ? "var(--ax-text-tertiary)" : "var(--ax-text-primary)" }}>{step.label}</div>
              {step.description ? <div style={{ fontFamily: "var(--ax-font-base)", fontSize: "0.8125rem", color: "var(--ax-text-tertiary)", marginTop: "var(--ax-space-0-5)" }}>{step.description}</div> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
