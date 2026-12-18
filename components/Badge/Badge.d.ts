import * as React from "react";

export type BadgeColor = "gray" | "brand" | "success" | "warning" | "danger" | "info" | "grayBlue" | "blue" | "indigo" | "purple" | "pink" | "orange";

/**
 * Badge — status / count label. Great for order status chips.
 */
export interface BadgeProps {
  children?: React.ReactNode;
  color?: BadgeColor;
  size?: "sm" | "md" | "lg";
  /** Fully rounded pill shape. @default true. false = 6px "Badge color" shape. */
  pill?: boolean;
  /** Show a leading 6px status dot. */
  dot?: boolean;
  /** Solid fill instead of subtle tint. */
  solid?: boolean;
  /** White fill, #D5D7DA outline, shadow-xs, 6px radius (kit "Badge modern"). */
  modern?: boolean;
  /** 12px icon before / after the label. */
  iconLeading?: React.ReactNode;
  iconTrailing?: React.ReactNode;
  /** Square icon-only badge (replaces label). */
  iconOnly?: React.ReactNode;
  /** Shows a close (x) button. */
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Badge(props: BadgeProps): JSX.Element;

/** BadgeGroup — badge + message in one pill (kit "Badge group": Leading | Trailing). */
export interface BadgeGroupProps {
  /** Text of the inner badge. */
  badge?: React.ReactNode;
  /** Message text. */
  children?: React.ReactNode;
  color?: BadgeColor;
  position?: "leading" | "trailing";
  /** White fill with neutral outline. */
  modern?: boolean;
  /** Trailing arrow-right icon. @default true */
  arrow?: boolean;
  size?: "sm" | "md";
  className?: string;
  style?: React.CSSProperties;
}
export declare function BadgeGroup(props: BadgeGroupProps): JSX.Element;

/** Tag — removable chip (filters, selections). */
export interface TagProps {
  children?: React.ReactNode;
  color?: BadgeColor;
  onRemove?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Tag(props: TagProps): JSX.Element;
