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
 * ButtonGroup — a row of connected action buttons (like Primer's ButtonGroup). Not a selectable control:
 * there is no selected state. To pick one option, use Tabs type="button-border".
 */
export interface ButtonGroupProps {
  items: ButtonGroupItem[];
  /** Called with the item's value (or label) on click. Kept for older code; prefer `item.onClick`. */
  onChange?: (value: string) => void;
  /** @default "md" (40px) */
  size?: "sm" | "md" | "lg";
  /** role="toolbar": one Tab stop, ArrowLeft/ArrowRight/Home/End move between buttons. Give it a `label`. */
  toolbar?: boolean;
  /** Accessible name for the group, e.g. "Order actions". */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

export declare function ButtonGroup(props: ButtonGroupProps): JSX.Element;
