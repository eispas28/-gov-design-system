import * as React from "react";

/** Switch — on/off toggle, teal track when on. */
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  checked?: boolean;
  label?: React.ReactNode;
  size?: "sm" | "md";
}
export declare function Switch(props: SwitchProps): JSX.Element;
