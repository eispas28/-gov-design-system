Checkbox — teal when checked; supports indeterminate.

**You provide:** nothing required; every prop is optional.
Also accepts the native attributes of `Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">`.

| Prop | Type | Notes |
| --- | --- | --- |
| `checked` | `boolean` |  |
| `indeterminate` | `boolean` |  |
| `label` | `React.ReactNode` |  |
| `size` | `"sm" \| "md"` |  |

```jsx
<div className="col"><Checkbox label="Select All Recipients" checked={a} onChange={()=>setA(!a)} /><Checkbox label="Some selected" indeterminate /><Checkbox label="Disabled" disabled /></div>
```

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Checkbox/Checkbox.d.ts`. Source: `components/src/components/forms/Checkbox.jsx`.
