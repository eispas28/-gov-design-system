import * as React from "react";

/** NumberStepper — minus button, a number field you can type in, plus button (e.g. number of copies). */
export interface NumberStepperProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** @default 0 */
  min?: number;
  /** @default Infinity */
  max?: number;
  /** @default 1 */
  step?: number;
  /** What the number counts, used in the field and button names ("Increase number of copies"). @default "quantity" */
  label?: string;
  /** @default "md" (40px) */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function NumberStepper(props: NumberStepperProps): JSX.Element;
