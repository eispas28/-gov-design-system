import * as React from "react";

/**
 * IconButton — square icon-only button (tertiary by default).
 */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** The icon node to render. */
  icon: React.ReactNode;
  /** Accessible label (also used as title tooltip). */
  label: string;
  variant?: "primary" | "secondary" | "tertiary";
  size?: "sm" | "md" | "lg";
}

export declare function IconButton(props: IconButtonProps): JSX.Element;
