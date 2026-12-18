import * as React from "react";

/** Datepicker — calendar input. Controlled via value (Date|null) + onChange. */
export interface DatepickerProps {
  value?: Date | null;
  onChange?: (date: Date) => void;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Datepicker(props: DatepickerProps): JSX.Element;
