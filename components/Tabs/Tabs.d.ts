import * as React from "react";

export interface TabItem {
  label: string;
  value?: string;
  icon?: React.ReactNode;
  /** Render the icon alone (kit's Icon=Only tab button). */
  iconOnly?: boolean;
  badge?: React.ReactNode;
}

/**
 * Tabs — horizontal tab bar from the Tabs Figma kit
 * ("Horizontal tabs": Type × Size × Full width).
 */
export interface TabsProps {
  tabs: TabItem[];
  value?: string;
  onChange?: (value: string) => void;
  /** Kit Type axis. */
  type?: "underline" | "button-brand" | "button-gray" | "button-white" | "button-minimal" | "button-border";
  /** Legacy alias: "pill" maps to "button-border". */
  variant?: "underline" | "pill";
  size?: "sm" | "md";
  fullWidth?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Tabs(props: TabsProps): JSX.Element;
