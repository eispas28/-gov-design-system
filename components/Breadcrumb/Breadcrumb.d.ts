import * as React from "react";

export interface BreadcrumbItem { label: string; href?: string; }

/** Breadcrumb — page hierarchy; last item is current. */
export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
