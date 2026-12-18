import * as React from "react";

/** Spinner — indeterminate loading indicator. */
export interface SpinnerProps {
  size?: number;
  thickness?: number;
  color?: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Spinner(props: SpinnerProps): JSX.Element;

/** ProgressBar — determinate progress (0–100). */
export interface ProgressBarProps {
  value?: number;
  height?: number;
  color?: string;
  showLabel?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
