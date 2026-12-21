import * as React from "react";

export interface BreadcrumbItem { label: string; href?: string; onClick?: (e: React.MouseEvent) => void; }

/** Breadcrumb — page hierarchy; the last item is the current page. Figma "Breadcrumbs". */
export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** "text" (default), "line" (between two light lines) or "button" (grey chips). */
  type?: "text" | "line" | "button";
  /** "chevron" (default) or "slash". */
  divider?: "chevron" | "slash";
  /** Show a home icon link first. */
  home?: boolean;
  /** @default "/" */
  homeHref?: string;
  /** Accessible name of the home link. @default "Home" */
  homeLabel?: string;
  /** Collapse the middle into a "…" button when there are more items than this (counts the home link). */
  maxItems?: number;
  /** Custom divider (overrides `divider`). */
  separator?: React.ReactNode;
  /** Accessible name of the nav. @default "Breadcrumb" */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
