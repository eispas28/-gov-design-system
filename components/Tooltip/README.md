Tooltip — dark hover/focus label around any child.

**You provide:** `label`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` |  |
| `children` | `React.ReactNode` |  |

```jsx
<div className="row" style={{paddingTop:30,gap:24}}>
  <Tooltip label="Hover or focus to show"><Button variant="secondary">Hover me</Button></Tooltip>
  <Tooltip label="Bottom" placement="bottom"><Button variant="tertiary" leadingIcon={I("info-circle")}>Help</Button></Tooltip>
</div>
```

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Tooltip/Tooltip.d.ts`. Source: `components/src/components/feedback/Tooltip.jsx`.
