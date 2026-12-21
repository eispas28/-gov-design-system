ButtonGroup — connected buttons (Buttons.fig "_Button group base") in two modes:

- **Actions** (no `value`): each button does something once, such as Edit / Duplicate / Delete, like [Primer's ButtonGroup](https://primer.style/product/components/button-group/). No selected state.
- **Select** (`value` + `onChange`): one option stays active, such as the order-status filter above a table (All / Pending / Issued). The active item has a light grey fill (`#E9ECEF`) and bold dark text.

**You provide:** `items`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `items` (required) | `ButtonGroupItem[]` |  |
| `value` | `string` | Turns on select mode: value (or label) of the active item. |
| `onChange` | `(value: string) => void` | Select mode: new value. Actions mode: called on click (prefer `item.onClick`). |
| `fullWidth` | `boolean` | Select mode: items share the container width. |
| `toolbar` | `boolean` | Actions mode: `role="toolbar"`, one Tab stop, arrow keys between buttons. |
| `label` | `string` | Accessible name for the group, e.g. "Order actions". |
| `size` | `"sm" \| "md" \| "lg"` | @default "md" (40px) |

**Item options:** `label`, `value`, `onClick`, `icon`, `iconOnly`, `dot`, `dotColor`, `disabled`, `badge`, `badgeLabel`.
`badge` adds a count after the label, in the Tabs badge style (#FAFAFA, #E9EAEB ring, #414651 text, 9.9:1).

```jsx
<ButtonGroup label="Order actions" items={[
  {label:"Edit", icon:I("pencil"), onClick:edit},
  {label:"Duplicate", icon:I("copy"), onClick:dup},
  {label:"Comments", badge:12, badgeLabel:"12 comments", onClick:openComments}]} />
<ButtonGroup toolbar label="Pages" items={[{label:"Back",icon:I("arrow-left"),iconOnly:true},{label:"Next",icon:I("arrow-right"),iconOnly:true}]} />

// Select mode: order-status filter
<ButtonGroup label="Filter orders by status" value={status} onChange={setStatus} items={[
  {value:"all", label:"All", badge:48},
  {value:"pending", label:"Pending", badge:12, badgeLabel:"12 orders"},
  {value:"issued", label:"Issued", badge:36}]} />
```

Select-mode colours: active `#212529` bold text on `#E9ECEF` (13.0:1); inactive `#414651` (9.9:1).


## Accessibility

**Built in**

- Actions: a `<button>` per item inside `role="group"` (or `role="toolbar"` with `toolbar`), named by `label`. No selected state.
- Select: `role="radiogroup"` named by `label`; each item is `role="radio"` with `aria-checked`. The active item is shown by a light grey fill **and** bold text, so it isn't colour-only (WCAG 1.4.1). The grey fill alone is 1.19:1 against white; the bold weight is the main cue.
- The `#D5D7DA` border and dividers are decorative; each button has a text label or `aria-label`.
- Focus shows a blue ring inside the button.
- Icon-only items take their `label` as `aria-label` (with the count when there is a badge).
- Badge numbers are read with the label, e.g. "Pending 12". Use `badgeLabel` to say what the number means.

**You provide**

- A `label` for every item, including icon-only ones, and a group `label` when using `toolbar`.
- `value` and `onChange` when one option should stay active, and update the content below when it changes.

**Keyboard**

- Actions: Tab to each button; Enter or Space activates. With `toolbar`: Tab reaches the group once; ArrowLeft/ArrowRight, Home and End move between buttons.
- Select: Tab reaches the active item; ArrowLeft/ArrowRight (or Up/Down) move and select; Home and End jump to the first and last; disabled items are skipped.

Family guidelines and related components: `components/Button/README.md`.
Types: `components/ButtonGroup/ButtonGroup.d.ts`. Source: `components/src/components/buttons/ButtonGroup.jsx`.
