import * as React from "react";

export interface SideNavSubItem {
  id?: string;
  label: string;
  href?: string;
  active?: boolean;
  /** Notification count shown as a pill. */
  badge?: string | number;
}

export interface SideNavItem {
  id?: string;
  label: string;
  /** Built-in portal glyph name ("dashboard", "order-management"), a Bootstrap Icons name (e.g. "folder2"), or a React node. */
  icon?: string | React.ReactNode;
  href?: string;
  active?: boolean;
  badge?: string | number;
  /** Subsections; presence renders a chevron and makes the item expandable. */
  children?: SideNavSubItem[];
}

export interface SideNavGroup {
  /** Uppercase caption above the group (hidden when collapsed). */
  label?: string;
  items: SideNavItem[];
}

export interface SideNavProps {
  groups?: SideNavGroup[];
  /** Collapsed = 80px icon strip; expanded = 257px rail. */
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: (item: SideNavItem | SideNavSubItem, e: React.MouseEvent) => void;
  /** Wordmark shown when expanded. */
  logo?: string;
  /** Mark shown when collapsed. */
  logoMark?: string;
  authority?: string;
  country?: string;
  flag?: string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

export declare function SideNav(props: SideNavProps): JSX.Element;
