import * as React from "react";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "link" | "link-gray" | "danger" | "outline";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonState = "default" | "hover" | "focused" | "disabled" | "loading";

/**
 * ApostilleXpress Button — Buttons.fig "Buttons/Button" (Primary · Secondary · Tertiary · Link color · Link gray)
 * and "Buttons/Button danger" (set `destructive`). sm 36 / md 40 / lg 44; radius 6 (danger 8).
 * `variant="danger"` is shorthand for destructive primary. `outline` is a legacy hierarchy kept for existing screens.
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Hierarchy. "link" = Figma "Link color". @default "primary" */
  variant?: ButtonVariant;
  /** Use the "Button danger" palette (red) for this hierarchy. */
  destructive?: boolean;
  /** @default "md" */
  size?: ButtonSize;
  /** Square icon-only button (sm 36 / md 40 / lg 44). Pass the icon as leadingIcon or children. */
  iconOnly?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  /** Show the loading spinner in place of the leading icon. */
  loading?: boolean;
  /** Force a visual state (docs/specimens). Normally derived from hover/focus/disabled/loading. */
  state?: ButtonState;
  fullWidth?: boolean;
  disabled?: boolean;
}

export declare function Button(props: ButtonProps): JSX.Element;

/** "Buttons/Button loading icon" — 20 (sm) or 24 (md) spinner in currentColor. */
export declare function ButtonSpinner(props: { size?: 20 | 24 }): JSX.Element;
