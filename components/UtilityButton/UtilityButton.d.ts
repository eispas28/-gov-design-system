import * as React from "react";

/**
 * UtilityButton — Buttons.fig "Buttons/Button utility". Compact icon-only control.
 * xs = 28px (16px icon) · sm = 32px (20px icon). Padding 6, radius 6.
 */
export interface UtilityButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  /** Accessible label (also used as tooltip title). */
  label?: string;
  /** @default "sm" */
  size?: "xs" | "sm";
  /** @default "secondary" */
  hierarchy?: "secondary" | "tertiary";
  /** Force a visual state (docs/specimens). */
  state?: "default" | "hover" | "focused" | "disabled";
  disabled?: boolean;
}

export declare function UtilityButton(props: UtilityButtonProps): JSX.Element;
