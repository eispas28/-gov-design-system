import * as React from "react";

/** FeaturedIcon — colored icon container (empty states, tiles, alerts). */
export interface FeaturedIconProps {
  icon: React.ReactNode;
  color?: "brand" | "gray" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md" | "lg" | "xl";
  /** "light" soft fill, "outline", or "solid". */
  styleVariant?: "light" | "outline" | "solid";
  square?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function FeaturedIcon(props: FeaturedIconProps): JSX.Element;
