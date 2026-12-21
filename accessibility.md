# Accessibility

Every ApostilleXpress component is built to meet **WCAG 2.2 level AA**. This page lists the rules the system follows and what you must add when you use a component. Each component page has its own **Accessibility** section with the roles, attributes and keyboard behavior it provides.

## How it was checked

- **Automated:** every component and foundation preview was scanned with axe-core 4.10.2 against WCAG 2.0, 2.1 and 2.2 A/AA rules. Result: no violations (December 21, 2026).
- **Keyboard:** every preview was tabbed through with a real keyboard. Every focusable control shows a visible focus indicator.
- **Contrast:** text, borders, icons and focus rings were measured against the backgrounds they sit on.

Automated checks don't catch everything. Test new screens with a keyboard and a screen reader (VoiceOver or NVDA) before release.

## Color and contrast

| What | Token | Value | Contrast |
| --- | --- | --- | --- |
| Body text | `--ax-text-primary` | #212529 | 15.4:1 on white |
| Secondary and tertiary text | `--ax-text-secondary`, `--ax-text-tertiary` | #495057 | 8.18:1 on white, 7.76:1 on #F8F9FA |
| Placeholder | `--ax-text-placeholder` | #6C757D | 4.69:1 on white (fields are white) |
| Error text | `--ax-text-error` | #B02A37 | 6.50:1 on white |
| Field border | `--ax-border-input` | #8D949B | 3.07:1 on white |
| Secondary button border | `--ax-border-button` | #848B92 | 3.45:1 on white |
| Invalid field border | `--ax-border-error` | #DC3545 | 4.53:1 on white |
| Close (X) icons | `--ax-icon-close` | #848B92 | 3.45:1 on white |

- Text needs **4.5:1** (3:1 at 24px, or 18.66px bold). Borders, icons and focus rings need **3:1** against what's next to them.
- Never use color alone to carry meaning: pair it with text, an icon with text, or a pattern.
- Disabled controls are exempt, but keep them readable.

## Focus

- Show focus only for keyboard users (`:focus-visible`).
- **Fields and other controls:** 2px white gap + 2px `#2A9AA1` teal ring (`--ax-focus-ring`, ax-teal-400): 3.37:1 on white, 3.20:1 on #F8F9FA, 3.01:1 on #F2F2F2. Buttons use the darker teal `#087990`.
- **Primary, secondary, tertiary and link buttons, and utility buttons:** 2px white gap + 2px `#087990` ring: 5.06:1 on white.
- **Invalid fields:** the same ring in `#D92D20` (`--ax-ring-error`).
- Never remove an outline without replacing it.

## Names, labels and attributes

- **Form fields:** every field needs a visible label. Wrap fields in `FormField`: it ties the label, hint and error to the field (`id`, `aria-describedby`, `aria-invalid`, `aria-required`). Use `aria-label` only when there is no room for a visible label (a search box with a visible search icon).
- **Icon-only buttons:** pass `label` (IconButton, UtilityButton, CloseButton) or `aria-label` (Button `iconOnly`). The label says the action: "Download receipt", not "Download icon".
- **Several similar buttons:** make labels unique: "Remove Paid filter", "Close filters".
- **Images:** give `alt` text that says what the image means. Use `alt=""` for decorative images. Logos use the product name.
- **Decorative icons** are `aria-hidden="true"` inside components. Don't add text alternatives to them.
- **Links vs buttons:** use a link (`href`) to go somewhere, a button to do something.
- **Status messages:** Alert and Toast use `role="alert"` for errors and warnings and `role="status"` for success and info. Don't add another live region around them.
- **Dialogs:** Modal and Drawer need a `title`. They move focus inside, keep Tab inside, close on Escape and return focus to the opener.
- **Menus:** Dropdown triggers get `aria-haspopup` and `aria-expanded` automatically. Icon and avatar triggers need a `label`.
- **Tabs:** connect each tab to its panel in your page with `aria-controls` and `role="tabpanel"`.

## Keyboard

| Component | Keys |
| --- | --- |
| Buttons, links, close buttons | Tab to reach; Enter (and Space for buttons) to activate |
| Dropdown | Enter, Space or ArrowDown opens; arrows, Home, End move; Escape closes and returns focus |
| Tabs | Arrow keys, Home and End move between tabs and select |
| Radio groups and radio cards | Tab into the group; arrow keys move and select; Space selects |
| Checkbox, Switch | Space toggles |
| Modal, Drawer | Tab and Shift+Tab stay inside; Escape closes |
| Accordion | Enter or Space opens or closes a section |
| File upload | Tab to the drop zone; Enter or Space opens the file picker |
| Clickable list rows and notifications | Tab to the row; Enter or Space activates |

## Target size

Interactive targets are at least **24×24px** (WCAG 2.5.8). Carousel dots keep their small look inside a 24×24 hit area. Prefer 40–44px targets on touch screens.

## Content

- Write headings and labels that make sense out of context.
- Don't auto-dismiss errors. If a toast disappears on its own, keep it for at least 5 seconds and pause it on hover and focus.
- Don't put essential information only in a tooltip.
- Respect reduced motion: avoid auto-advancing carousels and large animations.
