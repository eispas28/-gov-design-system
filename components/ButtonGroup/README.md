ButtonGroup — a row of connected action buttons (Buttons.fig "_Button group base"), like [Primer's ButtonGroup](https://primer.style/product/components/button-group/). It is not a selectable control and has no selected state. To let people pick one option (Day / Week / Month, All / Pending / Issued), use **Tabs** with `type="button-border"`.

**You provide:** `items`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `items` (required) | `ButtonGroupItem[]` |  |
| `onChange` | `(value: string) => void` | Called on click with the item's value. Kept for older code; prefer `item.onClick`. |
| `toolbar` | `boolean` | `role="toolbar"`: one Tab stop, arrow keys between buttons. |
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
```


## Accessibility

**Built in**

- A `<button>` per item inside `role="group"` (or `role="toolbar"` with `toolbar`), named by `label`.
- No selected state, so no state indicator is needed. The `#D5D7DA` border and dividers are decorative; each button has a text label or `aria-label`.
- Focus shows a blue ring inside the button.
- Icon-only items take their `label` as `aria-label` (with the count when there is a badge).
- Badge numbers are read with the label, e.g. "Pending 12". Use `badgeLabel` to say what the number means.

**You provide**

- A `label` for every item, including icon-only ones, and a group `label` when using `toolbar`.
- Use Tabs `button-border`, not ButtonGroup, when one option should stay selected.

**Keyboard**

- Default: Tab to each button; Enter or Space activates.
- With `toolbar`: Tab reaches the group once; ArrowLeft/ArrowRight, Home and End move between buttons.

Family guidelines and related components: `components/Button/README.md`.
Types: `components/ButtonGroup/ButtonGroup.d.ts`. Source: `components/src/components/buttons/ButtonGroup.jsx`.
