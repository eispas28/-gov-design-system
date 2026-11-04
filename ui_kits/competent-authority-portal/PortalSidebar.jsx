/**
 * PortalSidebar — thin adapter that renders the design-system SideNav with
 * the Competent Authority portal's nav model. All chrome, states and glyphs
 * live in the DS component; this file only owns the item list.
 */
function PortalSidebar({ active = "orders", onNavigate, logoBase = "../../assets/logos" }) {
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
      logo={`${logoBase}/ax-gov-color.svg`}
      logoMark={`${logoBase}/ax-mark-color.svg`}
      flag="../../assets/flags/us.png"
      height="100%"
      style={{ flexShrink: 0 }}
    />
  );
}
window.PortalSidebar = PortalSidebar;
