ButtonGroup — segmented control of connected buttons (Buttons.fig "_Button group base").

**You provide:** `items`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `items` (required) | `ButtonGroupItem[]` |  |
| `value` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `size` | `"sm" \| "md" \| "lg"` | @default "md" (40px) |

**Item options:** `label`, `value`, `icon`, `iconOnly`, `dot`, `dotColor`, `disabled`, `badge`, `badgeLabel`.
`badge` adds a count after the label, in the Tabs badge style (#FAFAFA, #E9EAEB ring, #414651 text, 9.9:1).

```jsx
<div className="row">
  <ButtonGroup items={[{label:"List",icon:I("list-ul")},{label:"Grid",icon:I("grid")}]} value={v} onChange={setV} />
  <ButtonGroup size="sm" items={[{label:"Day"},{label:"Week"},{label:"Month"}]} value="Week" />
  <ButtonGroup items={[{label:"All",badge:48},{label:"Pending",badge:12,badgeLabel:"12 pending"},{label:"Issued",badge:36}]} value="All" />
</div>
```


## Accessibility

**Built in**

- `<button>` per item with `aria-pressed` for the selected one.
- The selected segment has a 2px `#087990` bar along its bottom (5.06:1), so it isn't shown by the light fill alone. The `#D5D7DA` border and dividers are decorative; each segment has a text label.
- Icon-only items take their `label` as `aria-label` (with the count when there is a badge).
- Badge numbers are read with the label, e.g. "Pending 12". Use `badgeLabel` to say what the number means.

**You provide**

- A `label` for every item, including icon-only ones.

**Keyboard**

- Tab to each item; Enter or Space selects.

Family guidelines and related components: `components/Button/README.md`.
Types: `components/ButtonGroup/ButtonGroup.d.ts`. Source: `components/src/components/buttons/ButtonGroup.jsx`.
