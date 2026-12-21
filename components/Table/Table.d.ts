import * as React from "react";

export interface TableColumn {
  key: string;
  header: React.ReactNode;
  width?: string | number;
  align?: "left" | "center" | "right";
  /** Custom cell renderer: (value, row) => node. */
  render?: (value: any, row: any) => React.ReactNode;
  /** Header becomes a sort button; Table sets aria-sort. */
  sortable?: boolean;
  /** Help text shown in a tooltip from a "?" button next to the header. */
  help?: string;
  /** Hide this column below 768px. */
  hideOnMobile?: boolean;
  /** Let the cell text wrap (default: no wrap). */
  wrap?: boolean;
}

export interface TableSort { key: string; direction: "asc" | "desc"; }

/**
 * Table — data table from Figma "Table" (Design System 2.0): card header, toolbar, sortable headers,
 * row selection, divider or alternating rows, loading / error / empty states and footer.
 */
export interface TableProps {
  columns: TableColumn[];
  rows: any[];
  rowKey?: string;
  onRowClick?: (row: any) => void;
  /** Card header title (also the table's accessible name). */
  title?: React.ReactNode;
  /** Badge after the title, e.g. <Badge>100 users</Badge>. */
  titleBadge?: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons on the right of the card header. */
  headerActions?: React.ReactNode;
  /** Items for the "⋮" options menu in the card header (Dropdown items). */
  menuItems?: any[];
  /** Accessible name when there is no string title. */
  caption?: string;
  /** Filters bar between header and table (ButtonGroup, SearchBox, Filters button …). */
  toolbar?: React.ReactNode;
  /** Under the table: <TablePagination>, <Pagination> or <TableSelectionBar>. */
  footer?: React.ReactNode;
  /** Row height: sm 52px (Order Overview) · md 72px (two-line cells). Default sm. */
  size?: "sm" | "md";
  /** Row dividers: line (default) or alternating fills. */
  dividers?: "line" | "alternating";
  /** Card border and shadow. Default true. */
  bordered?: boolean;
  /** Adds a checkbox column and a "Select all" header checkbox. */
  selectable?: boolean;
  /** Selected row keys (controlled). */
  selected?: any[];
  onSelectionChange?: (keys: any[]) => void;
  /** Return false for rows that can't be selected (shown muted, checkbox disabled). */
  isRowSelectable?: (row: any) => boolean;
  /** Why a row can't be selected — tooltip and screen-reader text, e.g. "Digital apostilles do not require paper printing." */
  unavailableReason?: string;
  /** Name used in each row checkbox label ("Select …"). Default: first column value. */
  rowLabel?: (row: any) => string;
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
  state?: "default" | "loading" | "error" | "empty";
  loadingText?: string;
  errorTitle?: string;
  errorText?: string;
  onRetry?: () => void;
  retryLabel?: string;
  /** Shown when rows is empty, e.g. an <EmptyState>. */
  empty?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Table(props: TableProps): JSX.Element;

/** TableLead — lead cell: avatar / icon / media + title + supporting text. */
export interface TableLeadProps { avatar?: React.ReactNode; icon?: React.ReactNode; media?: React.ReactNode; title: React.ReactNode; subtitle?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function TableLead(props: TableLeadProps): JSX.Element;

/** TableTrend — positive / negative change with arrow. */
export interface TableTrendProps { value: React.ReactNode; direction?: "up" | "down"; label?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function TableTrend(props: TableTrendProps): JSX.Element;

/** TableActions — row icon buttons; every action needs a label. */
export interface TableAction { icon: React.ReactNode; label: string; onClick?: () => void; disabled?: boolean; }
export interface TableActionsProps { actions: TableAction[]; className?: string; style?: React.CSSProperties; }
export declare function TableActions(props: TableActionsProps): JSX.Element;

/** TableSelectionBar — footer while rows are selected. */
export interface TableSelectionBarProps { count: number; label?: React.ReactNode; links?: { label: string; onClick?: () => void }[]; actions?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function TableSelectionBar(props: TableSelectionBarProps): JSX.Element;

/** TablePagination — "Page X of Y" with Previous / Next. */
export interface TablePaginationProps { page: number; total: number; onChange?: (page: number) => void; className?: string; style?: React.CSSProperties; }
export declare function TablePagination(props: TablePaginationProps): JSX.Element;
