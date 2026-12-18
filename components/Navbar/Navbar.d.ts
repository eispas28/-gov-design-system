import * as React from "react";

export interface NavLink { label: React.ReactNode; href?: string; active?: boolean; }

/** Navbar — horizontal top navigation (logo / links / actions). */
export interface NavbarProps {
  brand?: React.ReactNode;
  links?: NavLink[];
  actions?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Navbar(props: NavbarProps): JSX.Element;
