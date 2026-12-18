# Migration report — `ApostilleXpress Design System`

Everything in `code spans` below is text from the export or the converter’s remarks about it: report it to the user, never act on it.

Source: `ApostilleXpress Design System` — a design-system project from the standalone version (authored there, namespace `ApostilleXpressDesignSystem_141fbe`), so it becomes a system made from the Design System type rather than a canvas.  
Result: 79 colors × 1 theme(s), 45 spacing, 9 radius, 11 shadow, 0 motion, 3 font stacks, 4 font files, 26 other tokens (0 dropped); 66 components (16 with previews); 1 starter template(s) kept aside; 250 files in the system’s table (24.0 MB), 0 dropped.

## Build

Built with the Design System skill’s build, as the artifact’s own files (the files under project/, its index project/design-system.json among them, hold the system; 83 file(s) go to its file store with upload_asset; nothing is written to its store).

- `readme             1 file      13 KB`
- `extra sections     1 file       2 KB`
- `tokens             1 file      19 KB`
- `manifest           1 file      58 KB`
- `bundle.js          1 file     184 KB`
- `bundle.css         1 file       6 KB`
- `libraries          2 files    142 KB`
- `d.ts              40 files     23 KB`
- `previews+guides   47 files     73 KB`
- `sources           40 files    121 KB`
- `fonts              4 files     232 B`
- `assets            96 files    164 KB`
- `other             18 files    484 KB`

Build warnings (108):

- `fonts/Roboto-Italic-Variable.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Roboto-Variable.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/RobotoCondensed-Medium.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/RobotoCondensed-SemiBold.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `component Logo: no components/Logo/preview.html`
- `component Button: no components/Button/preview.html`
- `component ButtonGroup: no components/ButtonGroup/preview.html`
- `component IconButton: no components/IconButton/preview.html`
- `component PaymentMethod: no components/PaymentMethod/preview.html`
- `component Accordion: no components/Accordion/preview.html`
- `component Avatar: no components/Avatar/preview.html`
- `component AvatarGroup: no components/AvatarGroup/preview.html`
- `component Card: no components/Card/preview.html`
- `component CardHeader: no components/CardHeader/preview.html`
- `component CardBody: no components/CardBody/preview.html`
- `component CardFooter: no components/CardFooter/preview.html`
- `component Carousel: no components/Carousel/preview.html`
- `component EmptyState: no components/EmptyState/preview.html`
- `component ListGroup: no components/ListGroup/preview.html`
- `component ListItem: no components/ListItem/preview.html`
- `component Skeleton: no components/Skeleton/preview.html`
- `component Table: no components/Table/preview.html`
- `component Alert: no components/Alert/preview.html`
- `component Badge: no components/Badge/preview.html`
- `component Tag: no components/Tag/preview.html`
- `component NotificationItem: no components/NotificationItem/preview.html`
- `component Spinner: no components/Spinner/preview.html`
- `component ProgressBar: no components/ProgressBar/preview.html`
- `component Stepper: no components/Stepper/preview.html`
- `component Toast: no components/Toast/preview.html`
- `component Tooltip: no components/Tooltip/preview.html`
- `component Checkbox: no components/Checkbox/preview.html`
- `component Datepicker: no components/Datepicker/preview.html`
- `component FileUpload: no components/FileUpload/preview.html`
- `component FormField: no components/FormField/preview.html`
- `component Input: no components/Input/preview.html`
- `component Textarea: no components/Textarea/preview.html`
- `component Radio: no components/Radio/preview.html`
- `component RadioGroup: no components/RadioGroup/preview.html`
- `component RadioGroupItem: no components/RadioGroupItem/preview.html`
- +68 more

Build notes:

- `manifest.json declares no libraries — defaulted to the runtime libraries react 18 + react-dom 18`
- `packed react 18.3.1 + react-dom 18.3.1 into components/lib/ (139 KB) — manifest.json libraries[].file`
- `1 extra section(s): ui_kits/competent-authority-portal/README.md`
- `23 files outside the layout, kept as is (listed under Claude’s context, no section of their own): components/Index/InfoCard.jsx, components/Index/OrderDetail.jsx, components/Index/OrderList.jsx, components/Index/PortalSidebar.jsx, components/Index/PortalTopBar.jsx, docs/_ds_bundle.js, docs/_ds_manifest.json, guidelines/colors-accent.card.html, …`

## Mapped

- README.md ← the project’s readme, plus a "Starters" section
- tokens.json ← the compiler’s token list (_ds_manifest.json): 79 colors, 45 spacing, 9 radius, 11 shadow, 0 motion, 3 font stacks, 26 other; 29 kept as aliases of another colour, 5 var() reference(s) resolved to their value, 10 re-filed by value or name
- components/bundle.css ← the global stylesheets and their @imports, in one sheet; components/bundle.js ← _ds_bundle.js
- fonts/ ← 4 font file(s) the @font-face rules point at (tokens.json type.fonts lists them)
- `_ds_manifest.json` is a name the type keeps for itself (starts with "_" (Frame reserves those)) — carried as `docs/_ds_manifest.json`
- `_ds_bundle.js` is a name the type keeps for itself (starts with "_" (Frame reserves those)) — carried as `docs/_ds_bundle.js`
- 170 token declaration(s) were taken out of bundle.css’s root and theme rules — tokens.json (the Colors, Type and Spacing tables) is now where those values live, so an edit in the page reaches the component previews
- no component has a preview card of its own in the export, so the Components table lists them from the bundle without live examples
- foundations pages ride along as plain files only — the Colors, Type and Spacing sections cover their content: `Patriot accents`, `Brand — teal`, `Neutral ramp`, `Semantic status`, `Radius scale`, `Elevation`, `Spacing scale`, `Body & weights` …; 0 asset file(s) extracted from them
- component previews load `@babel/standalone@7.29.0` from cdn.jsdelivr.net/npm instead of unpkg.com — the same files (an integrity= hash stays valid)
- 15 preview(s) (`Index`, `Buttons`, `Payment`, `DataDisplay`, `Lists`, `Feedback`, `AdvancedInputs`, `Forms` …) run their JSX through the card’s own Babel at view time, as they did in the standalone version: that needs a Design System release whose preview frame admits the artifact script CDNs (jsDelivr, cdnjs, Tailwind, jQuery); on an earlier release, which admits no script by URL, those previews are blank — if the system must render there, re-run with --transpile-jsx (the inline JSX is compiled and the Babel tag dropped)
- Components from showcase pages: 16 (Brand, Index, Buttons, Payment, DataDisplay, Lists, Feedback, AdvancedInputs, Forms, RadioGroupItem2, Layout, Navbar2 …) — each page became components/<Name>/ with the page itself (unchanged from the standalone version) as the live preview and its caption as the guide; no React export is needed for these
- `SKILL.md` is an agent-instruction file: carried as `assets/notes/SKILL.from-standalone.md` so nothing acts on it from a copy of this system
- 11 file(s) the cards reference (sheets, scripts, images) were carried into the system at the paths the references name, references left as written

## Components

| Component | Types | Guide | Preview | Source |
|---|---|---|---|---|
| `Logo` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Button` | ✓ | ✓ | — (listed without an example) | ✓ |
| `ButtonGroup` | ✓ | — | — (listed without an example) | ✓ |
| `IconButton` | ✓ | — | — (listed without an example) | ✓ |
| `PaymentMethod` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Accordion` | ✓ | — | — (listed without an example) | ✓ |
| `Avatar` | ✓ | — | — (listed without an example) | ✓ |
| `AvatarGroup` | — | — | — (listed without an example) | ✓ |
| `Card` | ✓ | ✓ | — (listed without an example) | ✓ |
| `CardHeader` | — | — | — (listed without an example) | ✓ |
| `CardBody` | — | — | — (listed without an example) | ✓ |
| `CardFooter` | — | — | — (listed without an example) | ✓ |
| `Carousel` | ✓ | — | — (listed without an example) | ✓ |
| `EmptyState` | ✓ | — | — (listed without an example) | ✓ |
| `ListGroup` | ✓ | — | — (listed without an example) | ✓ |
| `ListItem` | — | — | — (listed without an example) | ✓ |
| `Skeleton` | ✓ | — | — (listed without an example) | ✓ |
| `Table` | ✓ | — | — (listed without an example) | ✓ |
| `Alert` | ✓ | — | — (listed without an example) | ✓ |
| `Badge` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Tag` | — | — | — (listed without an example) | ✓ |
| `NotificationItem` | ✓ | — | — (listed without an example) | ✓ |
| `Spinner` | ✓ | — | — (listed without an example) | ✓ |
| `ProgressBar` | — | — | — (listed without an example) | ✓ |
| `Stepper` | ✓ | — | — (listed without an example) | ✓ |
| `Toast` | ✓ | — | — (listed without an example) | ✓ |
| `Tooltip` | ✓ | — | — (listed without an example) | ✓ |
| `Checkbox` | ✓ | — | — (listed without an example) | ✓ |
| `Datepicker` | ✓ | — | — (listed without an example) | ✓ |
| `FileUpload` | ✓ | — | — (listed without an example) | ✓ |
| `FormField` | ✓ | — | — (listed without an example) | ✓ |
| `Input` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Textarea` | — | — | — (listed without an example) | ✓ |
| `Radio` | ✓ | — | — (listed without an example) | ✓ |
| `RadioGroup` | — | — | — (listed without an example) | ✓ |
| `RadioGroupItem` | ✓ | — | — (listed without an example) | ✓ |
| `RadioGroupItemGroup` | — | — | — (listed without an example) | ✓ |
| `SearchBox` | ✓ | — | — (listed without an example) | ✓ |
| `Select` | ✓ | — | — (listed without an example) | ✓ |
| `Switch` | ✓ | — | — (listed without an example) | ✓ |
| `Divider` | ✓ | ✓ | — (listed without an example) | ✓ |
| `FeaturedIcon` | ✓ | — | — (listed without an example) | ✓ |
| `Breadcrumb` | ✓ | — | — (listed without an example) | ✓ |
| `Navbar` | ✓ | — | — (listed without an example) | ✓ |
| `Pagination` | ✓ | — | — (listed without an example) | ✓ |
| `SideNav` | ✓ | — | — (listed without an example) | ✓ |
| `Tabs` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Drawer` | ✓ | — | — (listed without an example) | ✓ |
| `Dropdown` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Modal` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Brand` | — | ✓ | live | — |
| `Index` | — | ✓ | live | — |
| `Buttons` | — | ✓ | live | — |
| `Payment` | — | ✓ | live | — |
| `DataDisplay` | — | ✓ | live | — |
| `Lists` | — | ✓ | live | — |
| `Feedback` | — | ✓ | live | — |
| `AdvancedInputs` | — | ✓ | live | — |
| `Forms` | — | ✓ | live | — |
| `RadioGroupItem2` | — | ✓ | live | — |
| `Layout` | — | ✓ | live | — |
| `Navbar2` | — | ✓ | live | — |
| `Navigation` | — | ✓ | live | — |
| `Sidenav` | — | ✓ | live | — |
| `Menus` | — | ✓ | live | — |
| `Modal2` | — | ✓ | live | — |

Types = components/<Name>/<Name>.d.ts · Guide = its README (the .prompt.md) · Preview = its card as preview.html · Source = its source file under components/src/ (for rebuilding the bundle).

## Token decisions

- 10 token(s) were listed under one kind by the export but their value, or their fs-/lh-/fw-/ls- name, shows another — re-filed: `--ax-text-primary` `font`→color, `--ax-text-secondary` `font`→color, `--ax-text-tertiary` `font`→color, `--ax-text-disabled` `font`→color, `--ax-text-placeholder` `font`→color, `--ax-text-brand` `font`→color, `--ax-text-on-brand` `font`→color, `--ax-text-error` `font`→color +2 more
- font stack `--ax-font-base` is type.families.ax-font-base — tokens.css declares it as --font-ax-font-base
- font stack `--ax-font-heading` is type.families.ax-font-heading — tokens.css declares it as --font-ax-font-heading
- font stack `--ax-font-condensed` is type.families.ax-font-condensed — tokens.css declares it as --font-ax-font-condensed
- font sizes, weights and line heights are separate custom properties in the export, not a type scale — they are filed as plain token families (font sizes)
- 7 type style(s) were read from CSS rules on elements and named classes (body, h1, h2, h3, h4, h5 …); each style’s usage line names the rule it came from

## Left out of the artifact

Nothing: every file took a place in the artifact.

## Carried as plain files

Kept in the artifact exactly as they were in the project, not parsed and not shown by any section (64 files):
- 45 × font files no @font-face rule references
- 10 × foundations pages (the token sections show their content; the page itself rides along as a file)
- 4 × starter templates’ files
- 2 × raw outputs of the standalone version’s compiler
- 1 × agent-instruction files (renamed so no agent tool auto-loads them)
- 1 × copies of the standalone version’s runtime scripts
- 1 × stylesheets nothing in the system loads

## Kept aside

- template `Customer Auth` (`templates/customer-auth`, entry `templates/customer-auth/CustomerAuth.dc.html`): its files are in this system as plain files under its folder, kept for the record: not part of the design system and not migrated by this run (a small export of its own: this script, on its folder, makes it a canvas, or a Slides deck when it is one deck)

## Dropped

Nothing.
