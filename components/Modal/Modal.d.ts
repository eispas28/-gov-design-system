import * as React from "react";

/** Modal — centered dialog over a scrim. Controlled via `open`. */
export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Modal(props: ModalProps): JSX.Element | null;
