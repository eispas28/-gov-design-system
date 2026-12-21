import React from "react";

/**
 * Breadcrumb — page hierarchy, from Figma "Breadcrumbs" (Design System 2.0, node 1802:8995).
 * type: "text" | "line" (text between two #E9EAEB lines) | "button" (each item on a #E9ECEF chip)
 * divider: "chevron" (16px) | "slash" (20px), both #A4A7AE and aria-hidden (decorative).
 * Items: Roboto 14 semibold #495057 (8.18:1); hover #343A40 + underline; current page #064B50
 * (text / line) or #343A40 (button). Optional home icon (#6C757D 4.69:1, teal #087990 when current).
 * Button chips: #E9ECEF, hover #F3F3F3, padding 4/8, radius 6. Focus: 2px white + 2px #087990 ring.
 * Gaps: text 8px (6px on mobile), button 4px (2px on mobile).
 * `maxItems` collapses the middle into a "…" button that expands the trail.
 * Every link has at least a 24px-tall target (WCAG 2.5.8).
 */
const ICON = {
  home: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ display: "block" }}>
      <path transform="translate(2.5 1.889)" d="M 0 6.915172081937581 C 0 6.436542353966862 0 6.1972277134989255 0.061689457742497365 5.9768379951673865 C 0.11633456492961614 5.7816146870593625 0.2061380701192574 5.5979988622170715 0.3266891796470743 5.435009113360612 C 0.4627806366661775 5.251008205252328 0.6516843703466624 5.104083026077054 1.0294917880370917 4.8102328167381225 L 6.681413280576887 0.41429408738253465 C 6.974184087264292 0.18658347807791717 7.120569689290157 0.07272816411238252 7.2822114488100045 0.028962530785487585 C 7.424836432128649 -0.009654176928495857 7.575164521545667 -0.009654176928495857 7.717789504864312 0.028962530785487585 C 7.879431264384159 0.07272816411238252 8.025817238939078 0.18658362708953216 8.318588467826077 0.41429455925264874 L 13.970509463660468 4.810233611466736 C 14.348316285304412 5.104083348935554 14.537220391513948 5.251008205252328 14.673311848533052 5.435009113360612 C 14.793862958060869 5.5979988622170715 14.88366582995112 5.7816146870593625 14.938310937138239 5.9768379951673865 C 15.000000394880736 6.1972277134989255 15.000000953674316 6.436542453307939 15.000000953674316 6.915172081937581 L 15.000000953674316 12.944282159544526 C 15.000000953674316 13.87770293600476 15.000000879168507 14.344413224893799 14.818345058335884 14.700932802107019 C 14.658556096899044 15.014536264314714 14.403589265375986 15.269504674276627 14.089985789615943 15.4292936288082 C 13.733466196995757 15.610949441790579 13.2667551925503 15.610949516296387 12.333334276411279 15.610949516296387 L 2.666666677263038 15.610949516296387 C 1.7332458604650975 15.610949516296387 1.2665354520661272 15.610949441790579 0.9100158594459408 15.4292936288082 C 0.596412383685897 15.269504674276627 0.3414447822694626 15.014536264314714 0.18165582083262186 14.700932802107019 C 0 14.344413224893799 0 13.877703134686913 0 12.944282159544526 L 0 6.915172081937581 Z M 4.166666931576199 12.27761532035656 L 10.833334022098118 12.27761532035656" stroke="currentColor" strokeWidth="1.667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  chevron: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ display: "block" }}>
      <path d="M6 12l4-4-4-4" stroke="#A4A7AE" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  slash: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ display: "block" }}>
      <path d="M5.833 18.333L14.167 1.667" stroke="#A4A7AE" strokeWidth="1.667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function Breadcrumb({
  items = [], type = "text", divider = "chevron", home = false, homeHref = "/", homeLabel = "Home",
  maxItems, separator, label = "Breadcrumb", className = "", style = {},
}) {
  const [expanded, setExpanded] = React.useState(false);
  const isButton = type === "button";
  const sep = separator || ICON[divider] || ICON.chevron;

  // Build the trail: optional home, then items; collapse the middle when asked.
  let trail = items.map((it, i) => ({ ...it, key: `i${i}`, current: i === items.length - 1 }));
  if (home) trail = [{ key: "home", label: homeLabel, href: homeHref, home: true, current: items.length === 0 }, ...trail];
  if (maxItems && !expanded && trail.length > maxItems && maxItems >= 2) {
    // Figma pattern: Home › first › … › current
    const keepStart = Math.min(home ? 2 : 1, maxItems - 1);
    const keepEnd = Math.max(1, maxItems - keepStart);
    trail = [...trail.slice(0, keepStart), { key: "more", more: true, hidden: trail.length - keepStart - keepEnd }, ...trail.slice(trail.length - keepEnd)];
  }

  return (
    <nav aria-label={label} className={`ax-breadcrumb ax-breadcrumb--${type} ${className}`} style={{
      fontFamily: "var(--ax-font-base)",
      ...(type === "line" ? { borderTop: "1px solid #E9EAEB", borderBottom: "1px solid #E9EAEB", padding: "8px 0" } : null),
      ...style,
    }}>
      <ol className="ax-breadcrumb-list" style={{
        display: "flex", alignItems: "center", flexWrap: "wrap", listStyle: "none", margin: 0,
        padding: type === "line" ? "0 0 0 8px" : 0,
      }}>
        {trail.map((it, i) => (
          <li key={it.key} className="ax-breadcrumb-li" style={{ display: "inline-flex", alignItems: "center" }}>
            {i > 0 ? <span className="ax-breadcrumb-sep" aria-hidden="true" style={{ display: "inline-flex" }}>{sep}</span> : null}
            {it.more ? (
              <button type="button" className="ax-breadcrumb-item" aria-label={`Show ${it.hidden} more breadcrumb${it.hidden === 1 ? "" : "s"}`}
                onClick={() => setExpanded(true)} data-button={isButton || undefined}>…</button>
            ) : it.current ? (
              <span className="ax-breadcrumb-item ax-breadcrumb-item--current" aria-current="page" data-button={isButton || undefined}>
                {it.home ? <>{ICON.home}<span className="ax-breadcrumb-sr">{it.label}</span></> : it.label}
              </span>
            ) : (
              <a className="ax-breadcrumb-item" href={it.href || "#"} onClick={it.onClick} data-button={isButton || undefined}
                aria-label={it.home ? it.label : undefined}>
                {it.home ? ICON.home : it.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
