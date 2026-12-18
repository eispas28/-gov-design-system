import * as React from "react";

/** Logo — ApostilleXpress brand asset as an <img>. */
export interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** "mark" = AX monogram, "wordmark" = ApostilleXpress, "gov" = @Gov lockup. */
  kind?: "mark" | "wordmark" | "gov";
  tone?: "color" | "dark" | "white" | "light";
  height?: number;
  /** Path to the assets/logos folder relative to the page. Default "assets/logos". */
  basePath?: string;
  alt?: string;
}
export declare function Logo(props: LogoProps): JSX.Element;
