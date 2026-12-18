import * as React from "react";

/** Carousel — slide deck with prev/next and dot indicators. */
export interface CarouselProps {
  slides: React.ReactNode[];
  height?: number;
  /** Autoplay interval in ms (0 = off). */
  auto?: number;
  dark?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Carousel(props: CarouselProps): JSX.Element;
