import React from "react";

/**
 * Logo — renders an ApostilleXpress brand asset as an <img>.
 *
 * `kind`: "mark" (AX monogram), "wordmark" (ApostilleXpress), "gov" (@Gov lockup).
 * `tone`: "color" | "dark" | "white" | "light".
 * `basePath`: where the /assets/logos folder lives relative to the page
 *   (default "assets/logos"). Set this to match your file location.
 */
const FILES = {
  "mark-color": "ax-mark-color.svg", "mark-dark": "ax-mark-dark.svg", "mark-white": "ax-mark-white.svg", "mark-light": "ax-mark-light.svg",
  "wordmark-color": "ax-wordmark-color.svg", "wordmark-dark": "ax-wordmark-dark.svg", "wordmark-white": "ax-wordmark-white.svg", "wordmark-light": "ax-wordmark-light.svg",
  "gov-color": "ax-gov-color.svg", "gov-dark": "ax-gov-dark.svg", "gov-white": "ax-gov-white.svg", "gov-light": "ax-gov-light.svg",
};

export function Logo({ kind = "wordmark", tone = "color", height = 28, basePath = "assets/logos", alt, className = "", style = {}, ...props }) {
  const file = FILES[`${kind}-${tone}`] || FILES["wordmark-color"];
  return (
    <img
      className={`ax-logo ${className}`}
      src={`${basePath}/${file}`}
      alt={alt || (kind === "gov" ? "ApostilleXpress @Gov" : "ApostilleXpress")}
      style={{ height, width: "auto", display: "block", ...style }}
      {...props}
    />
  );
}
