import * as React from "react";

/** Select — styled native select with chevron. */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  size?: "sm" | "md";
  invalid?: boolean;
}
export declare function Select(props: SelectProps): JSX.Element;
