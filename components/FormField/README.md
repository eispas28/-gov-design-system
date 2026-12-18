FormField — label + hint/error wrapper for a control.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` |  |
| `hint` | `string` |  |
| `error` | `string` |  |
| `required` | `boolean` |  |
| `htmlFor` | `string` |  |
| `children` | `React.ReactNode` |  |

```jsx
<div className="col" style={{maxWidth:360}}>
  <FormField label="Phone Number" required hint="We’ll text order updates."><Input placeholder="(312) 867-5309" /></FormField>
  <FormField label="Email" error="Enter a valid email address."><Input invalid defaultValue="jane@" /></FormField>
</div>
```

Family guidelines and related components: `components/Input/README.md`.
Types: `components/FormField/FormField.d.ts`. Source: `components/src/components/forms/FormField.jsx`.
