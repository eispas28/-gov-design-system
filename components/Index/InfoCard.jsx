/**
 * InfoCard — the order-detail section card with the signature teal left accent.
 * Header row (title + optional action), then arbitrary children (usually rows).
 */
function InfoCard({ title, action, children, style = {} }) {
  return (
    <section style={{ display: "flex", background: "var(--ax-surface-card)", border: "1px solid var(--ax-border-subtle)", borderRadius: "var(--ax-radius-lg)", boxShadow: "var(--ax-shadow-xs)", overflow: "hidden", ...style }}>
      <span style={{ width: "0.375rem", flexShrink: 0, background: "linear-gradient(180deg, var(--ax-aqua), var(--ax-sea-depths))" }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--ax-space-3)", padding: "var(--ax-space-4) var(--ax-space-5)", borderBottom: "1px solid var(--ax-border-subtle)" }}>
          <h3 style={{ margin: 0, fontFamily: "var(--ax-font-heading)", fontSize: "var(--ax-text-md)", fontWeight: 600, color: "var(--ax-text-primary)" }}>{title}</h3>
          {action}
        </div>
        <div style={{ padding: "var(--ax-space-4) var(--ax-space-5)" }}>{children}</div>
      </div>
    </section>
  );
}

/**
 * KVRow — a label/value pair row inside InfoCard.
 */
function KVRow({ label, children }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "12.5rem 1fr", gap: "var(--ax-space-4)", padding: "0.4375rem 0", fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)" }}>
      <span style={{ color: "var(--ax-text-tertiary)" }}>{label}</span>
      <span style={{ color: "var(--ax-text-primary)", fontWeight: 500 }}>{children}</span>
    </div>
  );
}

/**
 * EditPill — the outline "Edit" affordance used on card headers.
 */
function EditPill({ children = "Edit", onClick }) {
  return (
    <button onClick={onClick} className="ax-btn ax-btn--secondary" style={{ display: "inline-flex", alignItems: "center", gap: "0.4375rem", padding: "var(--ax-space-1-5) var(--ax-space-3)", border: "1px solid var(--ax-border)", borderRadius: "var(--ax-radius-full)", background: "var(--ax-surface-card)", color: "var(--ax-text-secondary)", fontFamily: "var(--ax-font-base)", fontSize: "0.8125rem", fontWeight: 600, cursor: "pointer" }}>
      <i className="bi bi-pencil" style={{ fontSize: "0.8125rem" }} />{children}
    </button>
  );
}
Object.assign(window, { InfoCard, KVRow, EditPill });
