import * as React from "react";

/** ListGroup — bordered vertical list; compose with ListItem. */
export interface ListGroupProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function ListGroup(props: ListGroupProps): JSX.Element;

/** ListItem — a row with optional leading media, title/subtitle, trailing. */
export interface ListItemProps {
  leading?: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  trailing?: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function ListItem(props: ListItemProps): JSX.Element;
