Spinner — indeterminate loading indicator.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `size` | `number` |  |
| `thickness` | `number` |  |
| `color` | `string` |  |
| `label` | `string` |  |

```jsx
<div className="row" style={{gap:24}}><Spinner size={16} /><Spinner /><Spinner size={36} thickness={4} label="Loading orders…" /></div>
```


## Accessibility

**Built in**

- `role="status"` with an `aria-label`.

**You provide**

- A label that says what is loading ("Loading orders").

**Keyboard**

- Not focusable.

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Spinner/Spinner.d.ts`. Source: `components/src/components/feedback/Spinner.jsx`.
