# ApostilleXpress Design System

A design system for **ApostilleXpress** — a document-legalization (apostille) platform used by U.S. Competent Authorities (e.g. Secretary of State offices) to receive, review, and issue apostilles and e-Apostilles, and by customers/agents to create orders.

The look is **clean government-services SaaS**: a Bootstrap-5 structural foundation, Untitled-UI-style soft elevation, **Roboto** type, a **teal "sea-depths"** brand, and restrained **patriotic accents** (freedom blue, patriot red) that signal trust without leaning on flags.

## Sources
- **Figma:** "Design System 2.0 Design System.fig" (attached). Key pages: `Colors`, `Typography`, `Spacing`, `Radius`, `Shadow`, component pages (`Buttons`, `Inputs`, `Badge`, `Alerts`, `Table`, `Progress-steps`, …), and product flows `Process-an-Order`, `CA - Create an Order`, `Competent-Authority-Portal`.
- **Uploads:** Roboto + Roboto Condensed/SemiCondensed font files; AX logo set (monogram, ApostilleXpress wordmark, @Gov lockup) as SVG.
- Token values were extracted from Figma Variables (1,674 variables across 21 collections); the full raw export is kept at `tokens-raw/fig-tokens.css` for reference. The curated public token API lives in `tokens.json` (compiled to `tokens.css`).

## Products represented
- **Competent Authority Portal** — authorities review order details and issue apostilles (the UI kit recreates this).
- **Create-an-Order flow** — customers/agents submit documents, recipients, mailing and payment.
- **ORX** — back-office platform between Utah County's ordering site and ApostilleXpress. Creates, delivers and verifies digital marriage certificates and prepares apostille requests. Internal only — customers never log into ORX, so ORX branding never appears in customer-facing screens.
- Supporting surfaces: document templates, email templates, profile.

---

## CONTENT FUNDAMENTALS

**Voice:** plain, official, and reassuring — the tone of a trustworthy government service desk, not a startup. Clear over clever.

- **Person:** Address the user as **you**; the authority/product speaks as **we** ("We emailed your receipt"). Applicant/customer data is shown in third person.
- **Casing:** **Title Case** for page titles, card section headers, and buttons that name a record action ("Order Details", "Add Recipient", "Process Order"). **Sentence case** for helper text, descriptions, table cells, and toasts.
- **Labels:** noun phrases for fields ("Destination Country", "Document Type", "Phone Number"); verb-first for actions ("Create New Order", "Process Order", "Add Recipient", "Delete (2)").
- **Status language:** a fixed vocabulary — *Draft, Submitted, In Process / In Review, Flagged, Issued / Apostilled, Rejected, Revoked, Cancelled.* Use these exact words; pair each with its status color (below).
- **Numbers & IDs:** orders are `#307-600` style; phones `(312) 867-5309`; addresses on one line; document counts spelled in headers ("Attached Documents: 2").
- **Microcopy:** short and literal — "ending with 9849", "Uploaded 20 min ago", "Select All Recipients". No marketing fluff inside the portal.
- **Emoji:** not used in product UI (one exception: the country flag glyph beside "United States" in the authority footer). Don't decorate with emoji.
- **Punctuation:** use real em dashes (—), curly quotes (’ ”), and "—" as the empty-value placeholder in records.

Example copy: *"Please process an apostille for the attached birth certificate. This document is required to acquire Spanish citizenship."* — direct, specific, courteous.

---

## VISUAL FOUNDATIONS

**Color.** Brand primary is **sea-depths teal `#0D5257`** with a lighter **aqua `#00B6BD`**; the logo is a top-to-bottom gradient between them (`#00B0BE → #0D5257`). Teal is used for primary actions, active nav, links, and the signature card accent. Neutrals are a Bootstrap-aligned gray ramp on **body text `#212529`**. Status colors: success `#1F945C`, warning `#EFA22F`, danger `#E33B32`, info/freedom-blue `#0074C2`. Patriot accents (freedom blue, integrity blue, patriot red, midnight blue) appear sparingly — stat-tile icons, illustrations, dark scrims — never as large fills.

**Type.** **Roboto** everywhere (variable font, weights 300/400/500/600/700). **Roboto Condensed** for the agency masthead and dense table/eyebrow labels. Heading scale is Bootstrap's (h1 40 → h6 16); display 40–80; body 16, secondary text 14, captions 12. Headings are Semibold; body Regular; labels Medium; uppercase eyebrows use Medium + `0.04em` tracking.

**Backgrounds.** Flat and calm: page `#F8F9FA`, surfaces white. **No decorative gradients** behind content (the only gradient is the 6px teal accent stripe on order-detail cards and within the logo). No photographic hero imagery in the portal; imagery, when present, is document/credential-oriented and neutral. Dark scrims use midnight-blue at ~55% with a slight blur.

**Cards.** White, `1px` `#E9ECEF` border, **12px** radius (lg/xl), soft **shadow-xs**. The order-detail "section card" adds a **vertical teal→aqua gradient bar on the left edge** + a header row (title + Edit pill) + divider — this left-accent card is an intentional brand signature here (used because it appears in the product, not as a generic trope).

**Elevation.** Soft, low-contrast `rgba(10,13,18,*)` shadows (Untitled-UI lineage): `xs` on cards/inputs/buttons, `md` on dropdowns, `lg` on toasts, `2xl` on modals. Avoid hard or colored drop shadows.

**Radius.** xs 4 · sm 6 · **md 8 (default control radius)** · lg 10 · xl 12 · 2xl 16 · full pill. Buttons, inputs and selects are 8px; cards 10–12; badges/pills full or 6.

**Borders.** Hairline `1px` in gray-200/300; inputs gray-300, strengthen to gray-400 on hover. Dividers are gray-200. Focus on every control is a **2px white gap + 2px `#2A9AA1` teal ring** (`--ax-focus-ring`, ax-teal-400): 3.37:1 on white, 3.20:1 on `#F8F9FA` and 3.01:1 on `#F2F2F2`, meeting the WCAG 3:1 focus-indicator rule. A focused field's border turns `#2A9AA1` too (`--ax-focus-control`). Buttons (primary, secondary, tertiary, link) keep the Buttons.fig ring: 2px white gap + 2px `#087990` (ax-cyan-700, 5.06:1 on white, 4.52:1 on `#F2F2F2`), layered on the button's own inner and xs shadows; destructive buttons use a red ring. Invalid fields: `#DC3545` border at rest and on focus (`--ax-border-error`, 4.53:1 on white), the focus ring in `#D92D20` (`--ax-ring-error`, ax-red-500), and error text in `#B02A37` (`--ax-text-error`, 6.50:1 on white).

**Spacing & layout.** 4px base scale (2→128). Portal is a fixed left sidebar (248px) + sticky agency top bar (72px) + scrolling content (max ~1180px). Card padding 16–20px; field gap 6px; section gap 18–24px. Tables are full-width inside a rounded bordered wrapper.

**Buttons.** Radius 8. Sizes — sm `8×12 / 14px`, md `10×14 / 14px`, lg `10×16 / 16px`. Primary = solid sea-depths; secondary = white + border + shadow-xs; outline = teal border/text; tertiary = ghost; link; danger = solid red. Hover darkens fill (teal-700 / danger-700) or tints ghost; **active nudges down 0.5px**; focus shows the teal ring.

**Interaction & motion.** Subtle and quick — `120–150ms ease` on background/border/color; switch knob and progress slide `.15s`; spinner `.7s` linear. No bounce, no large parallax, no infinite decorative loops. Hover states = darker fill or light gray tint; pressed = slight translate, not scale.

**Transparency / blur.** Reserved for the modal scrim (midnight-blue 55% + 2px blur) and subtle overlays. Content surfaces are opaque.

---

## ICONOGRAPHY

The system uses **[Bootstrap Icons](https://icons.getbootstrap.com/)** — confirmed by the Figma icon inventory (glyphs named `GeoAlt`, `CaretDownFill`, `FilePdf`, `ThreeDots`, `ExclamationCircleFill`, `XCircleFill`, `CheckCircleFill`, `Envelope`, `Telephone`, `Gear`, `Flag`, `Globe`, `Star`, `Trash`…). They are line/solid icons at a 16px optical size, two-tone only for status (`*-fill` variants).

- **Loaded from CDN:** `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css`, used as `<i class="bi bi-search" />`. ⚠️ **Substitution flag:** the original glyphs were not exported from Figma as a local font/sprite, so cards and UI kits link the public Bootstrap Icons font instead. If you need offline/self-hosted icons, drop the Bootstrap Icons web-font files into `assets/icons/` and swap the link.
- **Usage:** info/help → `info-circle` / `info-circle-fill`; success → `check-circle-fill`; warning → `exclamation-triangle-fill`; error → `x-circle-fill`; documents → `file-earmark-pdf-fill`; nav uses outline glyphs (`grid-1x2`, `clipboard-check`, `gear`, `person`, `plus-square`).
- **Status dots** in badges are CSS, not icons. **Country flags** use the unicode flag emoji (the only emoji used). Don't hand-draw icons as inline SVG — use the Bootstrap Icons font.

Brand logos live in `assets/logos/` (do not redraw): `ax-mark-*` (monogram), `ax-wordmark-*` (ApostilleXpress), `ax-gov-*` (@Gov lockup), each in `color / dark / white / light`. ORX logos: `orx-mark-color` / `orx-mark-color-tm` / `orx-mark-white-tm` (block mark) and `orx-wordmark-color` / `orx-wordmark-color-tm` / `orx-wordmark-white-tm`. Use the ™ versions on first/primary placement; white versions only on teal or midnight backgrounds.

---

## INDEX (manifest)

**Foundations / global CSS**
- `tokens.css` — compiled from `tokens.json` (colors, type, spacing, radius, shadows, @font-face). Link it first.
- `components/bundle.css` — base styles and hover/focus/active states for `.ax-*` classes. Link it after `tokens.css`.
- `tokens-raw/fig-tokens.css` — full raw Figma-variable export (reference only).

**Components** (`components/bundle.js`, sources in `components/src/components/`, namespace `window.ApostilleXpressDesignSystem_141fbe`)

Naming note — **every component name below is confirmed intentional and is not to be renamed.** Figma kits are attached to this project one at a time and each covers only a slice of the system, so a coverage check run against any single kit will report most names as "not in the kit" — that is expected, not a defect. Names follow ApostilleXpress product vocabulary, not kit layer names. Known kit mappings, where one exists: `Radio group item` → `RadioGroupItem`, `Featured icon` → `FeaturedIcon`, `Payment method icon` → `PaymentMethod`, `checkbox-input` → `Checkbox`, `radio-input` → `Radio`, `Side Menu` / `.Side menu section` / `.Side menu dropdown` / `Stack` / `Item / Subsection variants` / `Notification Counter` → `SideNav` (one component absorbs the whole side-menu family: themes, icon strip, captions, counters, subsections), `Avatar` and `Badge` as named.

Complete component index (all 53 exports, all confirmed): Accordion, Alert, Avatar, AvatarGroup, Badge, Breadcrumb, Button, ButtonGroup, ButtonSpinner, Card, CardBody, CardFooter, CardHeader, Carousel, Checkbox, CloseButton, Datepicker, Divider, Drawer, Dropdown, EmptyState, FeaturedIcon, FileUpload, FormField, IconButton, Input, ListGroup, ListItem, Logo, Modal, Navbar, NotificationItem, Pagination, PaymentMethod, ProgressBar, Radio, RadioGroup, RadioGroupItem, RadioGroupItemGroup, SearchBox, Select, SideNav, Skeleton, Spinner, Stepper, Switch, Table, Tabs, Tag, Textarea, Toast, Tooltip, UtilityButton.

- `buttons/` — Button (+ ButtonSpinner), IconButton, UtilityButton, CloseButton, ButtonGroup. Source: Buttons.fig — `Buttons/Button` & `Buttons/Button danger` → Button (`variant` + `destructive`), `Buttons/Button utility` → UtilityButton, `Buttons/Button close X` → CloseButton, `Buttons/Button loading icon` → ButtonSpinner, `_Button group base` → ButtonGroup segments, `Dropdown` / `_Dropdown list item` / `_Dropdown list header` → overlays/Dropdown.
- `forms/` — Input, Textarea, Select, FormField, Checkbox, Radio, RadioGroup, RadioGroupItem, RadioGroupItemGroup, Switch, FileUpload, Datepicker, SearchBox
- `feedback/` — Badge, Tag, Alert, Stepper, Toast, Tooltip, Spinner, ProgressBar, NotificationItem
- `data-display/` — Card (+Header/Body/Footer), Avatar, AvatarGroup, Table, Accordion, ListGroup/ListItem, Skeleton, EmptyState, Carousel
- `navigation/` — Tabs, Breadcrumb, Pagination, Navbar, SideNav (Competent Authority Portal rail; kit family `Side Menu` / `.Side menu section`)
- `overlays/` — Modal, Dropdown, Drawer (Offcanvas)
- `layout/` — Divider, FeaturedIcon
- `commerce/` — PaymentMethod
- `brand/` — Logo

**UI kit** (`ui_kits/`)
- `competent-authority-portal/` — interactive Order Management → Order Details → Process flow (live at `components/Index/preview.html`).

**Templates** (`templates/`, copy or follow as starting points)
- `customer-auth/` — Login, registration (Individual / Agent / Organization), Google sign-in & MFA; split-screen, mobile responsive.

**Guideline cards** (`guidelines/`) — Colors, Type, Spacing, Radius, Elevation specimens (Design System tab).

**Assets** — `fonts/` (font files), `assets/logos/`, `assets/flags/`.

**Skill** — `assets/notes/SKILL.from-standalone.md` (Agent-Skills compatible).


## Starters

In the standalone version, this design system came with 1 starter template(s). Each is a small project of its own, not a part of the design system the page shows; its files are kept in this artifact as they were, under its folder, for a later migration of its own.

- **Customer Auth** — Login, registration (Individual / Agent / Organization), Google sign-in & MFA — split-screen, mobile responsive. (4 files, entry `templates/customer-auth/CustomerAuth.dc.html`)

## Component cards

Every bundle export has its own card: `components/<Comp>/README.md` (summary, required props, props table, example) and `components/<Comp>/preview.html` (live preview). Full types: `components/index.d.ts`. The family pages (Buttons, Forms, Feedback, Data display, Lists, Menus, Navigation, Layout, Payment, Brand, ORX brand) remain as showcase previews.


---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.ApostilleXpressDesignSystem_141fbe` (54 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs `components/lib/react.production.min.js` (`window.React`), `components/lib/react-dom.production.min.js` (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` (for the editor’s props panel) onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="ApostilleXpressDesignSystem_141fbe.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens and fonts — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers, and fonts as “Fonts” below says.

Fonts: `tokens.css` loads each font from its file, by path.

- **Design canvas:** copy `fonts/Roboto-Variable.ttf`, `fonts/Roboto-Italic-Variable.ttf`, `fonts/RobotoCondensed-Medium.ttf` and `fonts/RobotoCondensed-SemiBold.ttf` to the same paths under the canvas’s `project/ds/<folder>/` (`<folder>` is the folder you install this system under; `fonts/Roboto-Variable.ttf` lands on `project/ds/<folder>/fonts/Roboto-Variable.ttf`), in the same call that installs this system; the copy of `tokens.css` that each artboard links loads them from there. If the install’s reply leaves a font out, bring that font in as for any other page.
- **Slides deck:** for each family you use in the deck (`faces` holds at most the number of typefaces Slides’ `deck-files.md` gives), install its file with the system and name the path it lands on as that family’s `src` in `project/deck.json` `faces`, under the key in the Slides column. A deck takes a font as a file only under the rule in Slides’ `fonts.md` (no space or leading underscore in its path, for two): any other font, or one kept by id, is uploaded as `fonts.md` says.
- **Any other page:** one file per family is enough (below: the upright face nearest regular weight; bold and italic synthesize). Fetch it as the fetch column says (Artifact tool `read`, that id or path as `path`), upload it as an asset (`publish`, `file_path`, `asset:true`) and declare it with an `@font-face { font-family: "<family>"; src: url(<uploaded>) }` rule.

| family | file | fetch | CSS | Slides `faces` key |
| --- | --- | --- | --- | --- |
| Roboto | `fonts/Roboto-Variable.ttf` (weight 100 900) | `read` the file with `project/` in front | `var(--font-ax-font-base)` | `roboto` |
| Roboto Condensed | `fonts/RobotoCondensed-Medium.ttf` (weight 500) | `read` the file with `project/` in front | `var(--font-ax-font-condensed)` | `roboto-condensed` |

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`; stored assets and their paths: `api/assets/<Group>.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json`, `components/index.d.ts` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` and `assets/<Group>/README.md` are the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: surface, text, fill, border, palette, type, spacing, radius, shadow, other, font-size. (17.5k)

**Icons and assets**

- `api/assets/Uploads.md` — 81 files, by asset id. (8.6k)
- `api/assets/Other.md` — 1 file, by asset id. (0.7k)
- `api/assets/flags.md` — 1 file, by asset id. (0.9k)
- `api/assets/logos.md` — 18 files, by asset id. (3.5k)

**Components** (`api/components/<Comp>.md`, 71; 17 of them showcase pages)

- **Brand**: `Logo` — ApostilleXpress brand logos · `Brand` (showcase page) — AX monogram, ApostilleXpress wordmark, @Gov lockup · color/dark/white · `OrxBrand` (showcase page) — ORX logo lockups — the ORX block mark and wordmark in color, color ™ and white ™, shown on light and dark grounds
- **Buttons**: `ButtonSpinner` — ButtonSpinner — the Buttons.fig "Button loading icon": a 20px (sm) or 24px (md) spinner drawn in currentColor · `Button` — Action buttons for ApostilleXpress — teal primary plus secondary, outline, tertiary, link and danger variants in three sizes · `ButtonGroup` — ButtonGroup — segmented control of connected buttons (Buttons.fig "_Button group base") · `CloseButton` — CloseButton — Buttons.fig "Buttons/Button close X". sm 36 / md 40 / lg 44, radius 8 · `IconButton` — IconButton — square icon-only button (tertiary by default) · `UtilityButton` — UtilityButton — Buttons.fig "Buttons/Button utility"
- **Commerce**: `PaymentMethod` — Saved payment-method rows for the order checkout — brand chip, masked number, "Credit Card (CC)" subtitle, and a radio affordance when selectable
- **Data display**: `Accordion` — Accordion — stacked expandable panels · `Avatar` — Avatar — circular image with initials fallback + status dot · `AvatarGroup` — AvatarGroup — overlapping stack with +N overflow · `Card` — Data-display surfaces for ApostilleXpress dashboards: Card (with header/body/footer), Avatar / AvatarGroup, and Table for order lists · `CardHeader` — CardHeader — the title row of a Card: title, subtitle and a right-aligned action · `CardBody` — CardBody — the padded content area of a Card · `CardFooter` — CardFooter — the action row at the bottom of a Card · `Carousel` — Carousel — slide deck with prev/next and dot indicators · `EmptyState` — EmptyState — placeholder for empty lists / no results · `ListGroup` — ListGroup — bordered vertical list; compose with ListItem · `ListItem` — ListItem — a row with optional leading media, title/subtitle, trailing · `Skeleton` — Skeleton — shimmering loading placeholder · `Table` — Table — data table for order / document lists
- **Feedback**: `Alert` — Alert — inline contextual message (info/success/warning/danger/brand) · `Badge` — Feedback & status components for ApostilleXpress: order-status badges, inline alerts, the order-flow Stepper, toasts, tooltips and loaders · `BadgeGroup` — BadgeGroup — a badge and a message in one pill (kit "Badge group", leading or trailing) · `Tag` — Tag — removable chip (filters, selections) · `NotificationItem` — NotificationItem — a notification row for a bell/inbox panel · `Spinner` — Spinner — indeterminate loading indicator · `ProgressBar` — ProgressBar — determinate progress (0–100) · `Stepper` — Stepper — horizontal order-flow progress (completed/current/upcoming) · `Toast` — Toast — transient notification card (place in a fixed stack container) · `Tooltip` — Tooltip — dark hover/focus label around any child
- **Forms**: `Checkbox` — Checkbox — teal when checked; supports indeterminate · `Datepicker` — Datepicker — calendar input · `FileUpload` — FileUpload — dashed dropzone + file list with progress · `FormField` — FormField — label + hint/error wrapper for a control · `Input` — Form controls for ApostilleXpress order flows — inputs, textarea, select, checkbox, radio, switch · `Textarea` — Textarea — multi-line text field, styled like Input; wrap with FormField for label/hint/error · `Radio` — Radio — single radio; group via matching name · `RadioGroup` — RadioGroup — a set of Radio options sharing one name, laid out in a row or column · `RadioGroupItem` — RadioGroupItem — selectable card row: radio/checkbox/icon/card/payment/avatar · `RadioGroupItemGroup` — RadioGroupItemGroup — a list of RadioGroupItem rows with one selected value · `SearchBox` — SearchBox — search field with a live results dropdown · `Select` — Select — styled native select with chevron · `Switch` — Switch — on/off toggle, teal track when on
- **Layout**: `Divider` — Layout & decoration primitives: Divider (rule, optionally labelled) and FeaturedIcon (colored icon container) · `FeaturedIcon` — FeaturedIcon — colored icon container (empty states, tiles, alerts)
- **Navigation**: `Breadcrumb` — Breadcrumb — page hierarchy; last item is current · `Navbar` — Navbar — horizontal top navigation (logo / links / actions) · `Pagination` — Pagination — page nav with prev/next + ellipsis · `SideNav` — SideNav — the Competent Authority Portal's primary left navigation rail · `Tabs` — Navigation primitives: Tabs (underline / pill), Breadcrumb, Pagination
- **Overlays**: `Drawer` — Drawer (Offcanvas) — side panel sliding over a scrim · `Dropdown` — Overlay & menu components: Dropdown (click menu), Drawer / Offcanvas (side panel), Modal (centered dialog) · `Modal` — Modal — centered dialog over a midnight-blue scrim
- **Components**: `AdvancedInputs` (showcase page) — File dropzone, datepicker, search-with-results · `Buttons` (showcase page) — Primary, secondary, outline, tertiary, link, danger · 3 sizes · `DataDisplay` (showcase page) — Surfaces, avatars and the order-list table · `Feedback` (showcase page) — Badges, alerts, stepper, toast, tooltip, loaders · `Forms` (showcase page) — Input, textarea, select, checkbox, radio, switch · `Layout` (showcase page) — FeaturedIcon (6 colors · 3 styles) · Divider (rule, labeled, vertical) · `Lists` (showcase page) — List group, accordion, skeleton, empty state, carousel · `Menus` (showcase page) — Dropdown menu, drawer / offcanvas, modal · `Modal2` (showcase page) — Centered dialog with header, body and footer actions · `Navbar2` (showcase page) — App top navbar and notification rows · `Navigation` (showcase page) — Tabs (6 types, sm/md), breadcrumb, pagination · `Payment` (showcase page) — Saved card rows · selectable, with brand chips · `RadioGroupItem2` (showcase page) — Selectable rows & plan cards — radio, checkbox, icon, avatar, payment, card · `Sidenav` (showcase page) — Competent Authority Portal rail — expanded, collapsed, subsections
- **Competent Authority Portal**: `Index` (showcase page) — Order list → order detail → process · interactive

## Accessibility

Every component targets WCAG 2.2 AA. The rules (contrast, focus, labels, keyboard, target size) are in `accessibility.md`, and each component's README has an **Accessibility** section listing what it builds in (roles, `aria-*` attributes, keyboard support) and what you must provide (labels, `alt` text, `aria-label` on icon-only buttons).

**Blazor.** The components are written in React; the tokens, CSS, previews and accessibility rules carry over. `blazor.md` explains how to set up the CSS, maps every component to its Blazor markup and attributes, shows an example `.razor` component and gives a prompt for building the rest.
