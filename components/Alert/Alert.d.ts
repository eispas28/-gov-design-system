import * as React from "react";

/**
 * Alert — inline contextual message matching the Figma Alert component set
 * (Theme × Hierarchy × Variant × Breakpoint = 32 combinations). Each section toggles independently.
 */
export interface AlertButtonAction {
  label: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface AlertProps {
  /** @default "light" */
  theme?: "light" | "dark";
  /** Primary = tinted background; Secondary = neutral background with a colored icon. @default "primary" */
  hierarchy?: "primary" | "secondary";
  /** @default "info" */
  variant?: "info" | "warning" | "error" | "success";
  /** Legacy alias for `variant`. danger → error; brand → info. */
  kind?: "info" | "success" | "warning" | "danger" | "brand";
  /** "auto" uses Mobile metrics below 576px. @default "auto" */
  breakpoint?: "desktop" | "mobile" | "auto";
  /** Heading text. */
  title?: React.ReactNode;
  /** Description; accepts inline formatting (bold lead-in, inline links). */
  description?: React.ReactNode;
  /** Additional content slot (extra paragraphs, lists, links). When `description` and `showAdditionalContent` are both omitted, children are treated as the description (legacy usage). */
  children?: React.ReactNode;
  /** Action label; rendered with the link-button style. */
  actionLabel?: React.ReactNode;
  /** Renders the action as a link to this URL. No default destination. */
  actionHref?: string;
  onAction?: (e: React.MouseEvent) => void;
  /** Main button under the text (DS Button, sm): primary when alone, secondary when secondaryAction is also set. */
  primaryAction?: AlertButtonAction;
  /** Other button (DS Button, sm), shown first: secondary when alone, tertiary when primaryAction is also set. */
  secondaryAction?: AlertButtonAction;
  /** Override the alert-circle icon. */
  icon?: React.ReactNode;
  onDismiss?: () => void;
  /** Accessible label for the close button. @default "Dismiss" */
  dismissLabel?: string;
  /** @default true when `title` is set */
  showHeading?: boolean;
  /** @default true */
  showInfoIcon?: boolean;
  /** @default true when a description is set */
  showDescription?: boolean;
  /** @default true when `actionLabel` is set */
  showAction?: boolean;
  /** @default true when `onDismiss` is set */
  showCloseButton?: boolean;
  /** @default true when the slot has content */
  showAdditionalContent?: boolean;
  /** "stacked" (default): buttons under the text. "inline": buttons beside the text on desktop, under it on mobile. */
  layout?: "stacked" | "inline";
  /** One row: title, description and link run together, with smaller padding. */
  compact?: boolean;
  /** Full-width page banner: square corners, bottom border only, no shadow. */
  banner?: boolean;
  /** With `banner`: keeps the content in line with the page column, e.g. 1200. */
  bannerMaxWidth?: number | string;
  /** Lighter strip along the bottom for supporting details (dates, deadlines, references). */
  footer?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Alert(props: AlertProps): JSX.Element;
