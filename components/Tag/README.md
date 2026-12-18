Tag — removable chip (filters, selections).

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `children` | `React.ReactNode` |  |
| `color` | `BadgeColor` |  |
| `onRemove` | `() => void` |  |

```jsx
<div className="row"><Tag color="brand" onRemove={()=>{}}>Spain</Tag><Tag onRemove={()=>{}}>Birth certificate</Tag><Tag color="info">Hague</Tag></div>
```

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Badge/Badge.d.ts`. Source: `components/src/components/feedback/Badge.jsx`.
