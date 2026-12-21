ButtonGroup — segmented control of connected buttons (Buttons.fig "_Button group base").

**You provide:** `items`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `items` (required) | `ButtonGroupItem[]` |  |
| `value` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `size` | `"sm" \| "md" \| "lg"` | @default "md" (40px) |

```jsx
<div className="row">
  <ButtonGroup items={[{label:"List",icon:I("list-ul")},{label:"Grid",icon:I("grid")}]} value={v} onChange={setV} />
  <ButtonGroup size="sm" items={[{label:"Day"},{label:"Week"},{label:"Month"}]} value="Week" />
</div>
```


## Accessibility

**Built in**

- `<button>` per item with `aria-pressed` for the selected one.
- Icon-only items take their `label` as `aria-label`.

**You provide**

- A `label` for every item, including icon-only ones.

**Keyboard**

- Tab to each item; Enter or Space selects.

Family guidelines and related components: `components/Button/README.md`.
Types: `components/ButtonGroup/ButtonGroup.d.ts`. Source: `components/src/components/buttons/ButtonGroup.jsx`.
