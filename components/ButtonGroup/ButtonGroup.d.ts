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
  /** Count badge after the label, e.g. 12. */
  badge?: number | string;
  /** What the count means for screen readers, e.g. "12 new orders". Default: the number. */
  badgeLabel?: string;
}

/**
 * ButtonGroup — segmented control of connected buttons (Buttons.fig "_Button group base").
 */
export interface ButtonGroupProps {
  items: ButtonGroupItem[];
  value?: string;
  onChange?: (value: string) => void;
  /** @default "md" (40px) */
  size?: "sm" | "md" | "lg";
  className?: string;
  style?: React.CSSProperties;
}

export declare function ButtonGroup(props: ButtonGroupProps): JSX.Element;
