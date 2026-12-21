import * as React from "react";

export interface ButtonGroupItem {
  label?: string;
  value?: string;
  /** Icon=Leading segment (or Icon=Only with iconOnly). */
  icon?: React.ReactNode;
  /** Icon=Only segment — render the icon alone (label becomes the tooltip / aria-label). */
  iconOnly?: boolean;
  /** Icon=Dot segment — 8px status dot before the label. */
  dot?: boolean;
  /** Dot colour. @default "rgb(23,178,106)" */
  dotColor?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  /** Count badge after the label, e.g. 12. */
  badge?: number | string;
  /** What the count means for screen readers, e.g. "12 new orders". Default: the number. */
  badgeLabel?: string;
}

/**
 * ButtonGroup — connected buttons. Without `value`: action buttons (no selected state).
 * With `value` + `onChange`: pick one option that stays active (grey fill, bold text), e.g. order-status filters.
 */
export interface ButtonGroupProps {
  items: ButtonGroupItem[];
  /** Turns on select mode: value (or label) of the active item. */
  value?: string;
  /** Select mode: called with the new value. Actions mode: called on click (prefer `item.onClick`). */
  onChange?: (value: string) => void;
  /** @default "md" (40px) */
  size?: "sm" | "md" | "lg";
  /** Select mode: stretch to the container width. */
  fullWidth?: boolean;
  /** Actions mode: role="toolbar" — one Tab stop, ArrowLeft/ArrowRight/Home/End move between buttons. Give it a `label`. */
  toolbar?: boolean;
  /** Accessible name for the group, e.g. "Order actions". */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

export declare function ButtonGroup(props: ButtonGroupProps): JSX.Element;
