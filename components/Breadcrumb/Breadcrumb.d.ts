import * as React from "react";

export interface BreadcrumbItem { label: string; href?: string; onClick?: (e: React.MouseEvent) => void; }

/** Breadcrumb — page hierarchy; the last item is the current page. Figma "Breadcrumbs". */
export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Collapse the middle into a "…" button when there are more items than this . */
  maxItems?: number;
  /** Accessible name of the nav. @default "Breadcrumb" */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
