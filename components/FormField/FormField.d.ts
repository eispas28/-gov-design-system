import * as React from "react";

/** FormField — label + hint/error wrapper for a control. */
export interface FormFieldProps {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  htmlFor?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function FormField(props: FormFieldProps): JSX.Element;
