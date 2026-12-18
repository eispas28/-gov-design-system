/* global React */
const NSL = window.ApostilleXpressDesignSystem_141fbe;

const ORDERS = [
  { id: "#307-600", doc: "Marriage Certificate", type: "Electronic", applicant: "Maria Rodriguez", country: "Italy", status: "In Process", updated: "2 min ago" },
  { id: "#307-598", doc: "Birth Certificate", type: "Electronic", applicant: "James Smith", country: "Spain", status: "Submitted", updated: "18 min ago" },
  { id: "#307-595", doc: "Power of Attorney", type: "Paper", applicant: "Priya Nair", country: "India", status: "Issued", updated: "1 hr ago" },
  { id: "#307-591", doc: "Diploma", type: "Electronic", applicant: "Sam Cruz", country: "Mexico", status: "Flagged", updated: "3 hr ago" },
  { id: "#307-588", doc: "Marriage Certificate", type: "Paper", applicant: "Lena Park", country: "France", status: "Rejected", updated: "Yesterday" },
  { id: "#307-585", doc: "Background Check", type: "Electronic", applicant: "Omar Said", country: "Germany", status: "Issued", updated: "Yesterday" },
];

const STATUS_COLOR = { "In Process": "warning", Submitted: "info", Issued: "success", Flagged: "warning", Rejected: "danger" };

function Stat({ label, value, icon, tint }) {
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "0.875rem", background: "var(--ax-surface-card)", border: "1px solid var(--ax-border-subtle)", borderRadius: "var(--ax-radius-lg)", padding: "var(--ax-space-4) 1.125rem", boxShadow: "var(--ax-shadow-xs)" }}>
      <span style={{ width: "2.625rem", height: "2.625rem", borderRadius: "var(--ax-radius-md)", background: tint, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-text-lg)" }}><i className={`bi bi-${icon}`} /></span>
      <div>
        <div style={{ fontFamily: "var(--ax-font-heading)", fontSize: "var(--ax-h4)", fontWeight: 700, color: "var(--ax-text-primary)", lineHeight: 1.1 }}>{value}</div>
        <div style={{ fontFamily: "var(--ax-font-base)", fontSize: "0.8125rem", color: "var(--ax-text-tertiary)" }}>{label}</div>
      </div>
    </div>
  );
}

function OrderList({ onOpen }) {
  const [tab, setTab] = React.useState("All");
  const [page, setPage] = React.useState(1);
  const cols = [
    { key: "id", header: "Order", width: "6rem", render: (v) => <span style={{ fontWeight: 600, color: "var(--ax-sea-depths)" }}>{v}</span> },
    { key: "doc", header: "Document", render: (v, r) => <div><div style={{ fontWeight: 500 }}>{v}</div><div style={{ fontSize: "var(--ax-text-xs)", color: "var(--ax-text-tertiary)" }}>{r.type} · {r.country}</div></div> },
    { key: "applicant", header: "Applicant", render: (v) => <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-2)" }}><NSL.Avatar name={v} size="xs" />{v}</span> },
    { key: "status", header: "Status", render: (v) => <NSL.Badge color={STATUS_COLOR[v]} dot>{v}</NSL.Badge> },
    { key: "updated", header: "Updated", align: "right", render: (v) => <span style={{ color: "var(--ax-text-tertiary)", fontSize: "0.8125rem" }}>{v}</span> },
  ];
  return (
    <div style={{ padding: "1.375rem 1.75rem 1.75rem", maxWidth: "73.75rem" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "1.125rem" }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: "var(--ax-font-heading)", fontSize: "1.625rem", fontWeight: 700, color: "var(--ax-text-primary)" }}>Order Management</h1>
          <p style={{ margin: "var(--ax-space-1) 0 0", fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-tertiary)" }}>Review and process incoming apostille requests.</p>
        </div>
        <NSL.Button leadingIcon={<i className="bi bi-plus-lg" />}>Create New Order</NSL.Button>
      </div>

      <div style={{ display: "flex", gap: "0.875rem", marginBottom: "var(--ax-space-5)" }}>
        <Stat label="Awaiting review" value="9" icon="inbox" tint="var(--ax-freedom-blue)" />
        <Stat label="In process" value="4" icon="hourglass-split" tint="var(--ax-warning-500)" />
        <Stat label="Issued today" value="27" icon="patch-check" tint="var(--ax-success-600)" />
        <Stat label="Flagged" value="2" icon="flag" tint="var(--ax-patriot-red)" />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.875rem", gap: "var(--ax-space-4)" }}>
        <NSL.Tabs value={tab} onChange={setTab} tabs={[{ label: "All" }, { label: "Submitted" }, { label: "In Process" }, { label: "Issued" }]} />
        <div style={{ width: "17.5rem" }}>
          <NSL.Input leadingIcon={<i className="bi bi-search" />} placeholder="Search order #, applicant…" size="sm" />
        </div>
      </div>

      <NSL.Table columns={cols} rows={ORDERS} rowKey="id" onRowClick={onOpen} />

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1.125rem" }}>
        <NSL.Pagination page={page} total={8} onChange={setPage} />
      </div>
    </div>
  );
}
window.OrderList = OrderList;
