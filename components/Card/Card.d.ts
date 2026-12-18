import * as React from "react";

/**
 * Card — surface container. Compose with CardHeader/CardBody/CardFooter.
 */
export interface CardProps {
  children?: React.ReactNode;
  /** Inner padding when not composing sub-parts. Default "20px". */
  padding?: string;
  hoverable?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Card(props: CardProps): JSX.Element;

export interface CardHeaderProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function CardHeader(props: CardHeaderProps): JSX.Element;

export interface CardBodyProps { children?: React.ReactNode; padding?: string; className?: string; style?: React.CSSProperties; }
export declare function CardBody(props: CardBodyProps): JSX.Element;

export interface CardFooterProps { children?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function CardFooter(props: CardFooterProps): JSX.Element;
