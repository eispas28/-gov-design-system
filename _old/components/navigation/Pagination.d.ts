import * as React from "react";

/** Pagination — page nav with prev/next + ellipsis. */
export interface PaginationProps {
  page: number;
  total: number;
  onChange?: (page: number) => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Pagination(props: PaginationProps): JSX.Element;
