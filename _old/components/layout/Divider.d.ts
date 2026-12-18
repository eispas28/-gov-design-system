import * as React from "react";

/** Divider — horizontal/vertical rule, optionally with a centered label. */
export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  label?: React.ReactNode;
  spacing?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Divider(props: DividerProps): JSX.Element;
