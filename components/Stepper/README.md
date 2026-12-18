Stepper — horizontal order-flow progress (completed/current/upcoming).

**You provide:** `steps`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `steps` (required) | `Step[]` |  |
| `current` | `number` | 0-based index of the active step. |
| `type` | `"number" \| "dot"` |  |

```jsx
<div className="col" style={{gap:28}}>
  <Stepper current={1} steps={[{label:"Documents"},{label:"Recipients"},{label:"Mailing"},{label:"Payment"}]} />
  <Stepper type="dot" current={2} steps={[{label:"Submitted"},{label:"In Review"},{label:"Issued"}]} />
</div>
```

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Stepper/Stepper.d.ts`. Source: `components/src/components/feedback/Stepper.jsx`.
