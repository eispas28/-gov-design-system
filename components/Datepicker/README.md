Datepicker — calendar input. Controlled via value (Date|null) + onChange.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `value` | `Date \| null` |  |
| `onChange` | `(date: Date) => void` |  |
| `placeholder` | `string` |  |

```jsx
<div style={{maxWidth:280}}><Datepicker value={d} onChange={setD} /></div>
```

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Datepicker/Datepicker.d.ts`. Source: `components/src/components/forms/Datepicker.jsx`.
