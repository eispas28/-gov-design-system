import React from "react";

/**
 * Table — lightweight data table. Pass `columns` ([{key,header,width,align,render}])
 * and `rows` (array of objects). Header is gray-50; rows hover. For order lists.
 */
export function Table({ columns = [], rows = [], rowKey = "id", onRowClick, className = "", style = {} }) {
  return (
    <div className={`ax-table-wrap ${className}`} style={{ border: "1px solid var(--ax-border-subtle)", borderRadius: "var(--ax-radius-xl)", overflow: "hidden", background: "var(--ax-surface-card)", ...style }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--ax-font-base)" }}>
        <thead>
          <tr style={{ background: "var(--ax-gray-50)" }}>
            {columns.map((c) => (
              <th key={c.key} style={{
                textAlign: c.align || "left", padding: "0.625rem var(--ax-space-4)",
                fontSize: "var(--ax-text-xs)", fontWeight: "var(--ax-fw-semibold)", color: "var(--ax-text-tertiary)",
                textTransform: "uppercase", letterSpacing: "var(--ax-tracking-wide)",
                borderBottom: "1px solid var(--ax-border-subtle)", width: c.width, whiteSpace: "nowrap",
              }}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={row[rowKey] ?? ri} className="ax-row--hover" onClick={onRowClick ? () => onRowClick(row) : undefined}
              style={{ cursor: onRowClick ? "pointer" : "default", borderBottom: ri === rows.length - 1 ? "none" : "0.0625rem solid var(--ax-border-subtle)" }}>
              {columns.map((c) => (
                <td key={c.key} style={{ textAlign: c.align || "left", padding: "var(--ax-space-3) var(--ax-space-4)", fontSize: "var(--ax-text-sm)", color: "var(--ax-text-primary)", verticalAlign: "middle" }}>
                  {c.render ? c.render(row[c.key], row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
