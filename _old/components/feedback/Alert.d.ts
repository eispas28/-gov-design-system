import * as React from "react";

/** Alert — inline contextual message (info/success/warning/danger/brand). */
export interface AlertProps {
  kind?: "info" | "success" | "warning" | "danger" | "brand";
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** Override the default Bootstrap-Icon glyph. */
  icon?: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Alert(props: AlertProps): JSX.Element;
