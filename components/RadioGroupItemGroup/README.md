RadioGroupItemGroup — a list of RadioGroupItem rows with one selected value.

**You provide:** `options`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `options` (required) | `RadioGroupItemProps[]` |  |
| `value` | `string` |  |
| `onChange` | `(value?: string) => void` |  |
| `type` | `RadioGroupItemProps["type"]` |  |
| `size` | `RadioGroupItemProps["size"]` |  |
| `gap` | `number` |  |

```jsx
<div style={{maxWidth:420}}><RadioGroupItemGroup type="radio" value={v} onChange={setV} options={[
  {title:"Mail",supportingText:"Returned by USPS.",value:"mail"},
  {title:"Pickup",supportingText:"Collect at the Secretary of State office.",value:"pickup"}]} /></div>
```


## Accessibility

**Built in**

- `role="radiogroup"`; only the selected (or first) item is in the Tab order.

**You provide**

- `aria-label` or a visible group label.

**Keyboard**

- Tab into the group; arrow keys move and select.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/RadioGroupItem/RadioGroupItem.d.ts`. Source: `components/src/components/forms/RadioGroupItem.jsx`.
