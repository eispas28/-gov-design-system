import * as React from "react";

/** RadioGroupItem — selectable card row: radio/checkbox/icon/card/payment/avatar. */
export interface RadioGroupItemProps {
  type?: "radio" | "checkbox" | "icon" | "card" | "payment" | "avatar";
  size?: "sm" | "md";
  selected?: boolean;
  disabled?: boolean;
  /** Renders the 4px focus ring (static state for specimens). */
  focused?: boolean;
  title?: React.ReactNode;
  /** Inline secondary text next to the title, e.g. "$10/month". */
  subtext?: React.ReactNode;
  supportingText?: React.ReactNode;
  /** Glyph inside the featured-icon square (type "icon" / "card"). */
  icon?: React.ReactNode;
  /** Image URL for type "avatar". */
  avatarSrc?: string;
  /** Short brand label inside the card chip for type "payment", e.g. "VISA". */
  paymentIcon?: React.ReactNode;
  /** Badge node shown at the right of the card body (type "card"). */
  badge?: React.ReactNode;
  price?: React.ReactNode;
  period?: React.ReactNode;
  /** Action links row (type "payment"). */
  actions?: React.ReactNode;
  name?: string;
  value?: string;
  onSelect?: (value?: string) => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function RadioGroupItem(props: RadioGroupItemProps): JSX.Element;

export interface RadioGroupItemGroupProps {
  options: RadioGroupItemProps[];
  value?: string;
  onChange?: (value?: string) => void;
  type?: RadioGroupItemProps["type"];
  size?: RadioGroupItemProps["size"];
  gap?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function RadioGroupItemGroup(props: RadioGroupItemGroupProps): JSX.Element;
