import * as React from "react";

/** Checkbox — teal when checked; supports indeterminate. */
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  checked?: boolean;
  indeterminate?: boolean;
  label?: React.ReactNode;
  size?: "sm" | "md";
}
export declare function Checkbox(props: CheckboxProps): JSX.Element;
