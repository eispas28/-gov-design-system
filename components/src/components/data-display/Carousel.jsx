import React from "react";

/**
 * Carousel — slide deck with prev/next and dot indicators.
 * `slides` is an array of nodes. Set `auto` for autoplay (ms).
 */
export function Carousel({ slides = [], height = 280, auto = 0, dark = false, className = "", style = {} }) {
  const [i, setI] = React.useState(0);
  const n = slides.length;
  const go = (d) => setI((p) => (p + d + n) % n);
  React.useEffect(() => {
    if (!auto || n <= 1) return;
    const t = setInterval(() => setI((p) => (p + 1) % n), auto);
    return () => clearInterval(t);
  }, [auto, n]);
  const navBtn = (dir) => (
    <button onClick={() => go(dir === "prev" ? -1 : 1)} aria-label={dir} style={{
      position: "absolute", top: "50%", transform: "translateY(-50%)", [dir === "prev" ? "left" : "right"]: 12,
      width: "2.25rem", height: "2.25rem", borderRadius: "50%", border: "none", cursor: "pointer",
      background: "rgba(255,255,255,0.9)", color: "var(--ax-text-primary)", boxShadow: "var(--ax-shadow-md)",
      display: "inline-flex", alignItems: "center", justifyContent: "center", zIndex: 2,
    }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: dir === "prev" ? "rotate(180deg)" : "none" }}><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
  return (
    <div className={`ax-carousel ${className}`} style={{ position: "relative", borderRadius: "var(--ax-radius-xl)", overflow: "hidden", height, ...style }}>
      <div style={{ display: "flex", height: "100%", transform: `translateX(-${i * 100}%)`, transition: "transform .4s ease" }}>
        {slides.map((s, idx) => <div key={idx} style={{ flex: "0 0 100%", height: "100%" }}>{s}</div>)}
      </div>
      {n > 1 ? navBtn("prev") : null}
      {n > 1 ? navBtn("next") : null}
      {n > 1 ? (
        <div style={{ position: "absolute", bottom: "0.375rem", left: 0, right: 0, display: "flex", justifyContent: "center", gap: 0, zIndex: 2 }}>
          {slides.map((_, idx) => (
            /* 24×24 hit area (WCAG 2.5.8) around the same 8px dot */
            <button key={idx} type="button" className="ax-carousel-dot" onClick={() => setI(idx)} aria-label={`Go to slide ${idx + 1}`} aria-current={idx === i ? "true" : undefined} style={{
              minWidth: "1.5rem", height: "1.5rem", padding: "0 0.21875rem", border: "none", background: "transparent", cursor: "pointer",
              display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--ax-radius-full)",
            }}>
              <span aria-hidden="true" style={{
                display: "block", width: idx === i ? "1.375rem" : "0.5rem", height: "0.5rem", borderRadius: "var(--ax-radius-full)",
                background: idx === i ? "var(--ax-sea-depths)" : (dark ? "rgba(255,255,255,.6)" : "var(--ax-gray-300)"),
                transition: "width .25s ease, background .25s ease",
              }} />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
