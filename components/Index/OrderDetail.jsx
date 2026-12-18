/* global React */
const NS = window.ApostilleXpressDesignSystem_141fbe;

function DocChip({ name, ago }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", padding: "0.625rem 0.875rem", border: "1px solid var(--ax-border-subtle)", borderRadius: "var(--ax-radius-md)", background: "var(--ax-surface-card)", minWidth: "12.5rem" }}>
      <i className="bi bi-file-earmark-pdf-fill" style={{ color: "var(--ax-danger-600)", fontSize: "1.375rem" }} />
      <div style={{ fontFamily: "var(--ax-font-base)" }}>
        <div style={{ fontSize: "var(--ax-text-sm)", fontWeight: 600, color: "var(--ax-text-primary)" }}>{name}</div>
        <div style={{ fontSize: "var(--ax-text-xs)", color: "var(--ax-text-tertiary)" }}>Uploaded {ago}</div>
      </div>
    </div>
  );
}

function Recipient({ name, meta }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--ax-space-3)", padding: "var(--ax-space-3) 0", borderTop: "1px solid var(--ax-border-subtle)" }}>
      <NS.Checkbox />
      <div style={{ flex: 1, fontFamily: "var(--ax-font-base)" }}>
        <div style={{ fontSize: "var(--ax-text-sm)", fontWeight: 600, color: "var(--ax-text-primary)" }}>{name}</div>
        <div style={{ fontSize: "0.8125rem", color: "var(--ax-text-tertiary)", marginTop: "var(--ax-space-0-5)" }}>{meta}</div>
      </div>
      <NS.IconButton icon={<i className="bi bi-pencil" />} label="Edit recipient" variant="secondary" size="sm" />
    </div>
  );
}

function OrderDetail({ onProcess, onBack }) {
  const elec = <NS.Badge color="brand" style={{ borderRadius: "var(--ax-radius-full)" }}>Electronic</NS.Badge>;
  return (
    <div style={{ padding: "1.375rem 1.75rem 1.75rem", maxWidth: "73.75rem" }}>
      <NS.Breadcrumb items={[{ label: "Order Management", href: "#" }, { label: "Order Preview", href: "#" }, { label: "Order Details" }]} />
      <div style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-3)", margin: "var(--ax-space-3) 0 var(--ax-space-5)" }}>
        <h1 style={{ margin: 0, fontFamily: "var(--ax-font-heading)", fontSize: "1.625rem", fontWeight: 700, color: "var(--ax-text-primary)" }}>Order Details #307-600</h1>
        <NS.Badge color="warning" pill>In Process</NS.Badge>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.125rem" }}>
        <InfoCard title="Document Information" action={<EditPill />}>
          <KVRow label="Product Type">{elec}</KVRow>
          <KVRow label="Name on Document or Entity Name">—</KVRow>
          <KVRow label="Document Type">Vital Record</KVRow>
          <KVRow label="Document Description">Marriage Certificate</KVRow>
          <KVRow label="Adoption Agency">Angel Adoption</KVRow>
          <KVRow label="Destination Country">Italy</KVRow>
        </InfoCard>
        <InfoCard title="Customer Information" action={<EditPill />}>
          <KVRow label="First and Last Name">Maria Rodriguez</KVRow>
          <KVRow label="Email">maria.rodriguez@gmail.com</KVRow>
          <KVRow label="Phone Number">(312) 867-5309</KVRow>
          <KVRow label="Address">1234 Elm Street, Springfield, DM 62704, United States</KVRow>
          <KVRow label="Company Name">Keller Law Group</KVRow>
          <KVRow label="Title">Senior Associate Attorney</KVRow>
        </InfoCard>
      </div>

      <InfoCard title="Notes / Special Instructions" action={<EditPill />} style={{ marginTop: "1.125rem" }}>
        <p style={{ margin: 0, fontFamily: "var(--ax-font-base)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-secondary)", lineHeight: 1.55 }}>
          Please process an apostille for the attached birth certificate. This document is required to acquire Spanish citizenship. Let me know if any additional steps or documents are needed. Thank you!
        </p>
      </InfoCard>

      <InfoCard title="Recipient Information" action={<NS.Button variant="secondary" size="sm" leadingIcon={<i className="bi bi-person-plus" />}>Add Recipient</NS.Button>} style={{ marginTop: "1.125rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <NS.Checkbox label="Select All Recipients" />
          <NS.Button variant="danger" size="sm" leadingIcon={<i className="bi bi-trash" />}>Delete (2)</NS.Button>
        </div>
        <Recipient name="Maria Rodriguez" meta="Legal Advisor, Rodriguez & Associate · maria.rodriguez@gmail.com · France" />
        <Recipient name="James Smith" meta="Senior Software Engineer, Tech Innovations Inc. · james.smith@techinnovations.com · USA" />
      </InfoCard>

      <InfoCard title="Attached Documents: 2" style={{ marginTop: "1.125rem" }}>
        <div style={{ display: "flex", gap: "0.875rem", flexWrap: "wrap" }}>
          <DocChip name="POA pages 1-10" ago="20 min ago" />
          <DocChip name="POA pages 11-20" ago="20 min ago" />
        </div>
      </InfoCard>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "var(--ax-space-6)" }}>
        <NS.Button variant="secondary" onClick={onBack}>Previous</NS.Button>
        <NS.Button onClick={onProcess} trailingIcon={<i className="bi bi-arrow-right" />}>Process Order</NS.Button>
      </div>
    </div>
  );
}
window.OrderDetail = OrderDetail;
