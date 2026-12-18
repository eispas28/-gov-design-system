import * as React from "react";

export interface SearchResult {
  label: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
}

/** SearchBox — search field with a live results dropdown. */
export interface SearchBoxProps {
  value?: string;
  onChange?: (value: string) => void;
  onSelect?: (result: SearchResult) => void;
  results?: SearchResult[];
  placeholder?: string;
  loading?: boolean;
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function SearchBox(props: SearchBoxProps): JSX.Element;
