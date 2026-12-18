import * as React from "react";

/** Drawer (Offcanvas) — side panel sliding over a scrim. Controlled via `open`. */
export interface DrawerProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  side?: "left" | "right";
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Drawer(props: DrawerProps): JSX.Element | null;
