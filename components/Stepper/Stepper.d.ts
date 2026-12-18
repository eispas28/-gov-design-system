import * as React from "react";

export interface Step { label: string; description?: string; }

/** Stepper — horizontal order-flow progress (completed/current/upcoming). */
export interface StepperProps {
  steps: Step[];
  /** 0-based index of the active step. */
  current?: number;
  type?: "number" | "dot";
  className?: string;
  style?: React.CSSProperties;
}
export declare function Stepper(props: StepperProps): JSX.Element;
