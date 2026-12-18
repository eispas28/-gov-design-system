import * as React from "react";

export interface TableColumn {
  key: string;
  header: React.ReactNode;
  width?: string | number;
  align?: "left" | "center" | "right";
  /** Custom cell renderer: (value, row) => node. */
  render?: (value: any, row: any) => React.ReactNode;
}

/**
 * Table — data table for order / document lists.
 */
export interface TableProps {
  columns: TableColumn[];
  rows: any[];
  rowKey?: string;
  onRowClick?: (row: any) => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Table(props: TableProps): JSX.Element;
