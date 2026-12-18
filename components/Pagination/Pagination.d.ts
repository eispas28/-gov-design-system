import * as React from "react";

/** Pagination — joined page group with first/prev/next/last, ellipsis, optional "Total N items" and "Items per page". */
export interface PaginationProps {
  /** Current page, 1-based. */
  page: number;
  /** Number of pages. If omitted, computed from totalItems / pageSize. */
  total?: number;
  onChange?: (page: number) => void;
  /** Item count shown as "Total N items" on the left. */
  totalItems?: number;
  /** Selected "Items per page" value. Default 10. */
  pageSize?: number;
  /** Options in the "Items per page" select. Default [10, 20, 50, 100]. */
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
  /** Show "Total N items". Default: on when totalItems is given. */
  showTotal?: boolean;
  /** Show "Items per page". Default: on when onPageSizeChange is given. */
  showPageSize?: boolean;
  /** Show first/last page buttons. Default true. */
  showFirstLast?: boolean;
  /** Page numbers shown on each side of the current page. Default 2. */
  siblings?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Pagination(props: PaginationProps): JSX.Element;
