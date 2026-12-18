import * as React from "react";

/** PaymentMethod — saved card row (brand chip + masked number). */
export interface PaymentMethodProps {
  brand?: "visa" | "mastercard" | "amex" | "discover";
  last4?: string;
  label?: React.ReactNode;
  selected?: boolean;
  onSelect?: () => void;
  action?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function PaymentMethod(props: PaymentMethodProps): JSX.Element;
