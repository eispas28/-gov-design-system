TableTrend — a change value with an up or down arrow. The direction is also written for screen readers.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `value` | `React.ReactNode` | For example `"12%"`. |
| `direction` | `"up" \| "down"` | Default `"up"`. Up is green (`--ax-success-700`), down is red (`--ax-danger-700`). |
| `label` | `React.ReactNode` | Optional text after the value, for example "vs last month". |

```jsx
<div style={{display:"flex",gap:24}}><TableTrend value="12%" label="vs last month" /><TableTrend value="4%" direction="down" label="vs last month" /></div>
```


## Accessibility

**Built in**

- Adds hidden text "increase" or "decrease", so the direction doesn't rely on color or the arrow.
- Arrows are `aria-hidden`.

**You provide**

- A `label` when the comparison period isn't clear from the column.

Family guidelines and related components: `components/Table/README.md`.
Source: `components/src/components/data-display/Table.jsx`.
