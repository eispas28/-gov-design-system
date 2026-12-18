import * as React from "react";

export interface AccordionItem { title: React.ReactNode; content: React.ReactNode; }

/** Accordion — stacked expandable panels. */
export interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: number[];
  multiple?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Accordion(props: AccordionProps): JSX.Element;
