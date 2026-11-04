---
name: apostillexpress-design
description: Use this skill to generate well-branded interfaces and assets for ApostilleXpress (an apostille / document-legalization platform and Competent Authority portal), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference
- **Brand:** sea-depths teal `#0D5257` + aqua `#00B6BD` (logo gradient `#00B0BE → #0D5257`); patriot accents (freedom blue `#0074C2`, patriot red `#F36F6F`) used sparingly. Body text `#212529`, page `#F8F9FA`.
- **Type:** Roboto (300/400/500/600/700); Roboto Condensed for mastheads/labels. Bootstrap heading scale (h1 40 → h6 16), body 16.
- **Shape:** 8px control radius, 12px cards, soft `rgba(10,13,18,*)` shadows, 4px teal focus ring.
- **Icons:** Bootstrap Icons via CDN (`<i class="bi bi-…">`).
- **Tone:** plain, official, reassuring. "You" to the user, "we" as the service. Title Case headings/actions, sentence case body. Fixed order-status vocabulary.

## Files
- `styles.css` — link this; pulls in all tokens + fonts.
- `tokens/` — color/type/spacing/shadow CSS custom properties (`--ax-*`).
- `components/` — React primitives (load `_ds_bundle.js`, read via `window.ApostilleXpressDesignSystem_141fbe`).
- `ui_kits/competent-authority-portal/` — full interactive portal recreation to copy from.
- `assets/logos/` — AX monogram, ApostilleXpress wordmark, @Gov lockup (color/dark/white/light).
- `readme.md` — full content + visual + iconography guidance.

When in doubt, mirror the Competent Authority Portal UI kit: agency top bar, teal-active sidebar, white cards with the teal left-accent stripe, status badges, and a solid-teal primary action.
