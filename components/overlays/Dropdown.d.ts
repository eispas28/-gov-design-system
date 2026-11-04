import * as React from "react";

export interface DropdownItem {
  label?: React.ReactNode;
  /** 16px leading icon. */
  icon?: React.ReactNode;
  /** Keyboard hint shown as a small key chip, e.g. "⌘S". */
  shortcut?: string;
  onClick?: () => void;
  danger?: boolean;
  disabled?: boolean;
  /** Checkbox list item (kit Checkbox=True). Menu stays open on click. */
  checkbox?: boolean;
  checked?: boolean;
  divider?: boolean;
  /** Small section label inside the list. */
  header?: string;
}

/**
 * Dropdown — Buttons.fig "Dropdown" (Type Button | Icon | Avatar × Open), "_Dropdown list item", "_Dropdown list header".
 * Panel: 248 wide, radius 8, 8px below trigger. Items: 16px icon, 14/20 semibold, 6px rounded hover, optional shortcut chip.
 */
export interface DropdownProps {
  /** Built-in trigger: secondary button with chevron, 3-dot utility icon, or 40px avatar. @default "button" */
  type?: "button" | "icon" | "avatar";
  /** Custom trigger element (overrides `type`). */
  trigger?: React.ReactNode;
  /** Button trigger text / aria-label for icon & avatar triggers. @default "Account" */
  label?: string;
  /** Leading icon for the button trigger. */
  icon?: React.ReactNode;
  /** Avatar image URL or node for the avatar trigger. */
  avatar?: React.ReactNode | string;
  /** Text list header (kit Type=Header). */
  header?: string;
  /** Custom header content, e.g. an avatar label group (kit Type=Avatar group). */
  headerContent?: React.ReactNode;
  items: DropdownItem[];
  /** Panel alignment. Defaults: left for button trigger, right for icon/avatar. */
  align?: "left" | "right";
  /** @default 248 */
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Dropdown(props: DropdownProps): JSX.Element;
