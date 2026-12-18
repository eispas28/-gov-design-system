import * as React from "react";

/** Radio — single radio; group via matching name. */
export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  label?: React.ReactNode;
}
export declare function Radio(props: RadioProps): JSX.Element;

export interface RadioOption { label: string; value: string; }
export interface RadioGroupProps {
  name: string;
  value?: string;
  options: (RadioOption | string)[];
  onChange?: (value: string) => void;
  direction?: "row" | "column";
  className?: string;
  style?: React.CSSProperties;
}
export declare function RadioGroup(props: RadioGroupProps): JSX.Element;
