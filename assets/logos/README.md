ApostilleXpress brand logos — use these files as they are; do not redraw. Three ApostilleXpress lockups, each in four tones: `ax-mark-*` (AX monogram in a rounded square), `ax-wordmark-*` (ApostilleXpress), `ax-gov-*` (@Gov flag lockup).

| Tone | Ink | Use on |
| --- | --- | --- |
| `-color` | teal gradient `#00B0BE → #0D5257` | white and light grounds (`ax-surface-card`, `ax-surface-page`) — the default |
| `-dark` | gray gradient `#666666 → #333333` | light grounds, when a one-color (gray) logo is needed |
| `-light` | light gray gradient `#E5E5E5 → #B8B8B8` | dark grounds, as a softer alternative to white |
| `-white` | solid `#ffffff` | teal and dark grounds (`ax-sea-depths`, `ax-surface-inverse`) |

These are pictures (`<img>`), so they cannot take `currentColor`: pick the file by tone. In React use `<Logo kind="wordmark" tone="color" />` (see `components/Logo/README.md`); `SideNav` uses `ax-gov-color.svg` expanded and `ax-mark-color.svg` collapsed.

**ORX** (internal back-office platform; never in customer-facing screens): `orx-mark-color` / `orx-mark-color-tm` / `orx-mark-white-tm` (block mark) and `orx-wordmark-color` / `orx-wordmark-color-tm` / `orx-wordmark-white-tm`. Use the ™ versions on first/primary placement; white versions only on teal or midnight backgrounds. Specimens: the ORX logo lockups card (`components/OrxBrand/preview.html`).
