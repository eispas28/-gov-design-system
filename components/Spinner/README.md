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

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Spinner/Spinner.d.ts`. Source: `components/src/components/feedback/Spinner.jsx`.
