/**
 * PortalTopBar — agency masthead with seal, authority name and user.
 */
function PortalTopBar({ authority = "Montana Secretary of State", user = "Emily Rodriguez" }) {
  return (
    <header style={{ height: "4.5rem", flexShrink: 0, background: "var(--ax-surface-card)", borderBottom: "1px solid var(--ax-border-subtle)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 1.75rem", fontFamily: "var(--ax-font-base)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
        <span style={{ width: "2.375rem", height: "2.375rem", borderRadius: "50%", background: "radial-gradient(circle at 50% 40%, #c8a24a, #8a6d2a)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.5625rem", fontWeight: 700, textAlign: "center", lineHeight: 1.05, border: "2px solid #b9952f" }}>SEAL</span>
        <span style={{ fontFamily: "var(--ax-font-condensed)", fontWeight: 600, fontSize: "var(--ax-text-lg)", letterSpacing: ".04em", textTransform: "uppercase", color: "var(--ax-text-primary)" }}>{authority}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
        <span style={{ width: "2.125rem", height: "2.125rem", borderRadius: "50%", background: "var(--ax-teal-50)", color: "var(--ax-sea-depths)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: "0.8125rem", border: "1px solid var(--ax-border-subtle)" }}>
          {user.split(" ").map((w) => w[0]).slice(0, 2).join("")}
        </span>
        <span style={{ fontSize: "var(--ax-text-sm)", fontWeight: 500, color: "var(--ax-text-primary)" }}>{user}</span>
      </div>
    </header>
  );
}
window.PortalTopBar = PortalTopBar;
