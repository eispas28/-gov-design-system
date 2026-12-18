/**
 * PortalSidebar — thin adapter that renders the design-system SideNav with
 * the Competent Authority portal's nav model. All chrome, states and glyphs
 * live in the DS component; this file only owns the item list.
 */
function PortalSidebar({ active = "orders", onNavigate, logoBase }) {
  const { SideNav } = window.ApostilleXpressDesignSystem_141fbe;
  const [collapsed, setCollapsed] = React.useState(false);
  const groups = [
    { label: "MAIN", items: [
      { id: "dashboard", label: "Dashboard", icon: "dashboard" },
      { id: "orders", label: "Order Management", icon: "order-management", badge: 9 },
      { id: "signatures", label: "Signature Directory", icon: "pen" },
    ] },
    { label: "SERVICES CENTER", items: [
      { id: "create", label: "Create New Order", icon: "plus-square" },
    ] },
    { label: "PLATFORM SETTINGS", items: [
      { id: "admin", label: "Admin Management", icon: "gear" },
    ] },
    { items: [
      { id: "profile", label: "My Profile", icon: "person" },
      { id: "logout", label: "Log Out", icon: "box-arrow-left" },
    ] },
  ].map((g) => ({ ...g, items: g.items.map((i) => ({ ...i, active: i.id === active })) }));

  return (
    <SideNav
      groups={groups}
      collapsed={collapsed}
      onToggleCollapse={() => setCollapsed((c) => !c)}
      onNavigate={(item) => onNavigate && onNavigate(item.id)}
      logo={logoBase ? `${logoBase}/ax-gov-color.svg` : "/_blob/973dbbf2b2df5ce2385583d922f9c38c"}
      logoMark={logoBase ? `${logoBase}/ax-mark-color.svg` : "/_blob/13ff4899a0e9f7eb3f33406b857f78bb"}
      flag="/_blob/69425285b648bcd86a3e56e00ce59456"
      height="100%"
      style={{ flexShrink: 0 }}
    />
  );
}
window.PortalSidebar = PortalSidebar;
