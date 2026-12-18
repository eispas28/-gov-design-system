ProgressBar — determinate progress (0–100).

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `value` | `number` |  |
| `height` | `number` |  |
| `color` | `string` |  |
| `showLabel` | `boolean` |  |

```jsx
<div className="col" style={{maxWidth:420}}><ProgressBar value={35} /><ProgressBar value={72} showLabel /></div>
```

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Spinner/Spinner.d.ts`. Source: `components/src/components/feedback/Spinner.jsx`.
