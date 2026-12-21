import React from "react";

/**
 * Table — data table from the Figma "Table" set (Design System 2.0, node 3945:49663):
 * card header, filter bar, sortable header cells, lead cells, selection, alternating fills,
 * loading / error / empty states, selection bar and pagination footer.
 *
 * Backward compatible: <Table columns rows rowKey onRowClick /> works as before.
 *
 * Colors from Figma: header #F8F9FA, row lines #E9ECEF, header text #495057 (12/18 semibold),
 * cell text #212529 (14/20), supporting text #6C757D, alternating fill #FDFDFD, selected row #F8F9FA.
 * Accessibility changes: unavailable rows use #6C757D (Figma #ADB5BD is 2.07:1), the help icon is
 * #6C757D, checkbox borders use --ax-border-input (3:1).
 */

function dsPart(name) {
  const ns = typeof window !== "undefined" ? window.ApostilleXpressDesignSystem_141fbe : null;
  return ns && ns[name];
}

const C = {
  head: "#F8F9FA", line: "#E9ECEF", headText: "#495057", text: "#212529", sub: "#6C757D",
  alt: "#FDFDFD", selected: "#F8F9FA", cardLine: "#E9EAEB",
};

const Icon = {
  up: <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 9.5v-7M6 2.5 2.5 6M6 2.5 9.5 6" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  down: <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 2.5v7M6 9.5 9.5 6M6 9.5 2.5 6" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  selector: <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3.5 7.5 6 10l2.5-2.5M3.5 4.5 6 2l2.5 2.5" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  help: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.67" stroke="currentColor" strokeWidth="1.33" /><path d="M6.06 6a2 2 0 0 1 3.88.67c0 1.33-2 2-2 2M8 11.33h.01" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  alert: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 8v4m0 4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  retry: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  dots: <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="10" cy="4.5" r="1.5" /><circle cx="10" cy="10" r="1.5" /><circle cx="10" cy="15.5" r="1.5" /></svg>,
};

/* ---- Cell helpers -------------------------------------------------------- */

/** TableLead — the primary column: optional avatar / icon / media, title and supporting text. */
export function TableLead({ avatar, icon, media, title, subtitle, className = "", style = {} }) {
  return (
    <span className={`ax-table-lead ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-3)", minWidth: 0, ...style }}>
      {avatar || media || (icon ? <span aria-hidden="true" style={{ display: "inline-flex", color: C.sub }}>{icon}</span> : null)}
      <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <span style={{ fontWeight: 600, fontSize: "var(--ax-text-sm)", lineHeight: "20px", color: "inherit" }}>{title}</span>
        {subtitle ? <span style={{ fontWeight: 400, fontSize: "var(--ax-text-sm)", lineHeight: "20px", color: C.sub }}>{subtitle}</span> : null}
      </span>
    </span>
  );
}

/** TableTrend — positive / negative change with an arrow; the direction is also in the text. */
export function TableTrend({ value, direction = "up", label, className = "", style = {} }) {
  const up = direction === "up";
  return (
    <span className={`ax-table-trend ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: "var(--ax-text-sm)", fontWeight: 500, color: up ? "var(--ax-success-700)" : "var(--ax-danger-700)", ...style }}>
      {up ? Icon.up : Icon.down}
      <span>{value}</span>
      <span className="ax-table-sr">{up ? "increase" : "decrease"}</span>
      {label ? <span style={{ color: C.sub, fontWeight: 400 }}>{label}</span> : null}
    </span>
  );
}

/** TableActions — row action icon buttons. Each action needs a `label` (it becomes the button name). */
export function TableActions({ actions = [], className = "", style = {} }) {
  const UtilityButton = dsPart("UtilityButton");
  return (
    <span className={`ax-table-actions ${className}`} style={{ display: "inline-flex", gap: 2, ...style }}>
      {actions.map((a, i) => UtilityButton
        ? <UtilityButton key={i} hierarchy="tertiary" size="sm" icon={a.icon} label={a.label} onClick={a.onClick} disabled={a.disabled} />
        : <button key={i} type="button" aria-label={a.label} onClick={a.onClick} disabled={a.disabled}>{a.icon}</button>)}
    </span>
  );
}

/** TableSelectionBar — footer shown while rows are selected (count, quick links, actions). */
export function TableSelectionBar({ count = 0, label = "selected", links = [], actions, className = "", style = {} }) {
  return (
    <div role="region" aria-label="Selection" className={`ax-table-selection ${className}`} style={{
      display: "flex", alignItems: "center", gap: "var(--ax-space-4)", flexWrap: "wrap",
      padding: "var(--ax-space-3) var(--ax-space-6)", borderTop: `1px solid ${C.line}`, background: "var(--ax-white)", ...style,
    }}>
      <span aria-live="polite" style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-2)", fontSize: "var(--ax-text-sm)", fontWeight: 600, color: C.text, marginRight: "auto" }}>
        <span style={{ minWidth: 24, height: 24, padding: "0 6px", boxSizing: "border-box", borderRadius: 9999, background: C.head, border: `1px solid ${C.line}`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-text-xs)" }}>{count}</span>
        {label}
      </span>
      {links.length ? (
        <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-4)" }}>
          {links.map((l, i) => (
            <React.Fragment key={i}>
              {i ? <span aria-hidden="true" style={{ width: 1, height: 20, background: C.line }} /> : null}
              <button type="button" className="ax-table-link" onClick={l.onClick}>{l.label}</button>
            </React.Fragment>
          ))}
        </span>
      ) : null}
      {actions ? <span style={{ display: "inline-flex", gap: "var(--ax-space-3)" }}>{actions}</span> : null}
    </div>
  );
}

/** TablePagination — footer from Figma: "Page X of Y" with Previous / Next. For numbered pages use <Pagination>. */
export function TablePagination({ page = 1, total = 1, onChange, className = "", style = {} }) {
  const Button = dsPart("Button");
  const btn = (label, to, dis) => Button
    ? <Button variant="secondary" size="sm" disabled={dis} onClick={() => onChange && onChange(to)}>{label}</Button>
    : <button type="button" disabled={dis} onClick={() => onChange && onChange(to)}>{label}</button>;
  return (
    <nav aria-label="Table pagination" className={`ax-table-pagination ${className}`} style={{
      display: "flex", alignItems: "center", gap: "var(--ax-space-3)", padding: "var(--ax-space-3) var(--ax-space-6) var(--ax-space-4)",
      borderTop: `1px solid ${C.cardLine}`, ...style,
    }}>
      <span aria-live="polite" style={{ fontSize: "var(--ax-text-sm)", fontWeight: 500, color: "#495057", marginRight: "auto" }}>Page {page} of {total}</span>
      {btn("Previous", page - 1, page <= 1)}
      {btn("Next", page + 1, page >= total)}
    </nav>
  );
}

/* ---- Table ---------------------------------------------------------------- */

export function Table({
  columns = [], rows = [], rowKey = "id", onRowClick,
  // card header
  title, titleBadge, description, headerActions, menuItems, caption,
  // toolbar / footer
  toolbar, footer,
  // look
  size = "sm", dividers = "line", bordered = true,
  // selection
  selectable = false, selected = [], onSelectionChange, isRowSelectable, unavailableReason, rowLabel,
  // sorting
  sort, onSortChange,
  // states
  state = "default", loadingText = "Loading results…", errorTitle = "Unable to load data.",
  errorText = "There was a problem loading this table. Please check your connection and try again.",
  onRetry, retryLabel = "Try again", empty,
  className = "", style = {},
}) {
  const Checkbox = dsPart("Checkbox");
  const Spinner = dsPart("Spinner");
  const Button = dsPart("Button");
  const Tooltip = dsPart("Tooltip");
  const Dropdown = dsPart("Dropdown");

  const keyOf = (row, i) => row[rowKey] ?? i;
  const nameOf = (row) => (rowLabel ? rowLabel(row) : String(row[columns[0] && columns[0].key] ?? ""));
  const canSelect = (row) => !isRowSelectable || isRowSelectable(row);
  const sel = new Set(selected);
  const selectableKeys = rows.filter(canSelect).map((r, i) => keyOf(r, i));
  const allOn = selectableKeys.length > 0 && selectableKeys.every((k) => sel.has(k));
  const someOn = !allOn && selectableKeys.some((k) => sel.has(k));
  const setSel = (next) => onSelectionChange && onSelectionChange([...next]);
  const toggleRow = (k) => { const n = new Set(sel); n.has(k) ? n.delete(k) : n.add(k); setSel(n); };
  const toggleAll = () => setSel(allOn ? new Set([...sel].filter((k) => !selectableKeys.includes(k))) : new Set([...sel, ...selectableKeys]));

  const rowMin = size === "md" ? 72 : 52;
  const cellPad = "var(--ax-space-4) var(--ax-space-6)";
  const colCount = columns.length + (selectable ? 1 : 0);
  const tableName = caption || (typeof title === "string" ? title : undefined);

  const check = (props) => (Checkbox ? <Checkbox {...props} /> : <input type="checkbox" {...props} />);

  const headerCell = (c, i) => {
    const sorted = sort && sort.key === c.key ? sort.direction : null;
    const label = (
      <>
        <span>{c.header}</span>
        {c.sortable ? (sorted === "asc" ? Icon.up : sorted === "desc" ? Icon.down : Icon.selector) : null}
      </>
    );
    const help = c.help ? (Tooltip
      ? <Tooltip label={c.help}><button type="button" className="ax-table-sort" aria-label={`About ${c.header}`} style={{ color: C.sub }}>{Icon.help}</button></Tooltip>
      : <span title={c.help} style={{ color: C.sub }}>{Icon.help}</span>) : null;
    return (
      <th key={c.key} scope="col" className={c.hideOnMobile ? "ax-table-hide-mobile" : ""}
        aria-sort={c.sortable ? (sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none") : undefined}
        style={{
          textAlign: c.align || "left", padding: "var(--ax-space-3) var(--ax-space-6)", height: 44, boxSizing: "border-box",
          background: C.head, borderBottom: `1px solid ${C.line}`, width: c.width, whiteSpace: "nowrap",
          fontSize: "var(--ax-text-xs)", lineHeight: "18px", fontWeight: 600, color: C.headText,
        }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--ax-space-1)" }}>
          {c.sortable ? (
            <button type="button" className="ax-table-sort"
              onClick={() => onSortChange && onSortChange({ key: c.key, direction: sorted === "asc" ? "desc" : "asc" })}>
              {label}
            </button>
          ) : label}
          {help}
        </span>
      </th>
    );
  };

  let body;
  if (state === "loading" || state === "error" || state === "empty" || rows.length === 0) {
    const inner = state === "loading" ? (
      <div role="status" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--ax-space-3)" }}>
        {Spinner ? <Spinner size={24} /> : null}
        <span style={{ fontSize: "var(--ax-text-sm)", fontWeight: 600, color: C.text }}>{loadingText}</span>
      </div>
    ) : state === "error" ? (
      <div role="alert" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--ax-space-4)", maxWidth: 360, margin: "0 auto", textAlign: "center" }}>
        <span aria-hidden="true" style={{ width: 48, height: 48, borderRadius: 9999, background: "#FEE4E2", color: "var(--ax-red-500)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{Icon.alert}</span>
        <span style={{ display: "flex", flexDirection: "column", gap: "var(--ax-space-1)" }}>
          <span style={{ fontSize: "var(--ax-text-md)", fontWeight: 600, color: C.text }}>{errorTitle}</span>
          <span style={{ fontSize: "var(--ax-text-sm)", lineHeight: "20px", color: C.sub }}>{errorText}</span>
        </span>
        {onRetry && Button ? <Button size="sm" leadingIcon={Icon.retry} onClick={onRetry}>{retryLabel}</Button> : null}
      </div>
    ) : (empty || <span style={{ fontSize: "var(--ax-text-sm)", color: C.sub }}>No results.</span>);
    body = (
      <tr><td colSpan={colCount} style={{ padding: "var(--ax-space-10) var(--ax-space-8) var(--ax-space-12)", textAlign: "center", background: "var(--ax-white)" }}>{inner}</td></tr>
    );
  } else {
    body = rows.map((row, ri) => {
      const k = keyOf(row, ri);
      const ok = canSelect(row);
      const isSel = sel.has(k);
      const muted = selectable && !ok;
      const bg = isSel ? C.selected : dividers === "alternating" && ri % 2 === 1 ? C.alt : "var(--ax-white)";
      const reasonId = muted && unavailableReason ? `ax-tr-${String(k).replace(/\W/g, "")}-why` : undefined;
      return (
        <tr key={k} className={onRowClick ? "ax-table-row--click" : ""} aria-selected={selectable ? isSel : undefined}
          onClick={onRowClick ? () => onRowClick(row) : undefined}>
          {selectable ? (
            <td style={{ width: 20, padding: "0 0 0 var(--ax-space-6)", borderBottom: ri === rows.length - 1 ? "none" : `1px solid ${C.line}`, background: bg }}
              onClick={(e) => e.stopPropagation()}>
              {(() => {
                const box = check({ checked: isSel, disabled: !ok, onChange: () => toggleRow(k), "aria-label": `Select ${nameOf(row)}`, "aria-describedby": reasonId });
                return muted && unavailableReason && Tooltip ? <Tooltip label={unavailableReason}>{box}</Tooltip> : box;
              })()}
              {reasonId ? <span id={reasonId} className="ax-table-sr">{unavailableReason}</span> : null}
            </td>
          ) : null}
          {columns.map((c) => (
            <td key={c.key} className={c.hideOnMobile ? "ax-table-hide-mobile" : ""} style={{
              textAlign: c.align || "left", padding: cellPad, height: rowMin, boxSizing: "border-box",
              fontSize: "var(--ax-text-sm)", lineHeight: "20px", color: muted ? C.sub : C.text, verticalAlign: "middle",
              borderBottom: ri === rows.length - 1 ? "none" : `1px solid ${C.line}`, background: bg, whiteSpace: c.wrap ? "normal" : "nowrap",
            }}>
              {c.render ? c.render(row[c.key], row) : row[c.key]}
            </td>
          ))}
        </tr>
      );
    });
  }

  const hasHeader = title || description || headerActions || (menuItems && menuItems.length);
  return (
    <div className={`ax-table-wrap ${className}`} aria-busy={state === "loading" || undefined} style={{
      background: "var(--ax-white)", borderRadius: "var(--ax-radius-xl)", overflow: "hidden", fontFamily: "var(--ax-font-base)",
      border: bordered ? `1px solid ${C.cardLine}` : "none", boxShadow: bordered ? "var(--ax-shadow-xs)" : "none", ...style,
    }}>
      {hasHeader ? (
        <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--ax-space-4)", padding: "var(--ax-space-5) var(--ax-space-6)", borderBottom: `1px solid ${C.cardLine}` }}>
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-2)", flexWrap: "wrap" }}>
              {title ? <h2 style={{ margin: 0, fontFamily: "var(--ax-font-heading)", fontSize: "var(--ax-text-lg)", lineHeight: "28px", fontWeight: 600, color: C.text }}>{title}</h2> : null}
              {titleBadge || null}
            </div>
            {description ? <p style={{ margin: 0, fontSize: "var(--ax-text-sm)", lineHeight: "20px", color: "var(--ax-text-secondary)" }}>{description}</p> : null}
          </div>
          {headerActions ? <div style={{ display: "flex", gap: "var(--ax-space-3)", flexShrink: 0 }}>{headerActions}</div> : null}
          {menuItems && menuItems.length && Dropdown ? <Dropdown type="icon" label={`${tableName || "Table"} options`} items={menuItems} /> : null}
        </div>
      ) : null}
      {toolbar ? <div style={{ padding: "var(--ax-space-3) var(--ax-space-6)", borderBottom: `1px solid ${C.cardLine}` }}>{toolbar}</div> : null}
      <div className="ax-table-scroll" role="region" aria-label={tableName ? `${tableName} table` : "Table"} tabIndex={0} style={{ overflowX: "auto" }}>
        <table className="ax-table" style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
          {tableName ? <caption className="ax-table-sr">{tableName}</caption> : null}
          <thead>
            <tr>
              {selectable ? (
                <th scope="col" style={{ width: 20, padding: "0 0 0 var(--ax-space-6)", background: C.head, borderBottom: `1px solid ${C.line}`, height: 44 }}>
                  {check({ checked: allOn, indeterminate: someOn, onChange: toggleAll, disabled: !selectableKeys.length || state !== "default", "aria-label": "Select all rows" })}
                </th>
              ) : null}
              {columns.map(headerCell)}
            </tr>
          </thead>
          <tbody>{body}</tbody>
        </table>
      </div>
      {footer || null}
    </div>
  );
}
