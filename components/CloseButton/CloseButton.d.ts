import * as React from "react";

/**
 * CloseButton — Buttons.fig "Buttons/Button close X". sm 36 / md 40 / lg 44, radius 8.
 * Use `darkBackground` on teal or midnight surfaces (white icon, 20% white hover).
 */
export interface CloseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** @default "sm" */
  size?: "sm" | "md" | "lg";
  darkBackground?: boolean;
  /** Force a visual state (docs/specimens). */
  state?: "default" | "hover" | "focused";
  /** Accessible label. @default "Close" */
  label?: string;
}

export declare function CloseButton(props: CloseButtonProps): JSX.Element;
