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


## Accessibility

**Built in**

- The label is tied to the field (`htmlFor` / `id`, generated if you don't pass one).
- Hint or error is linked with `aria-describedby`; errors set `aria-invalid` and are announced (`role="alert"`).
- Required fields get `aria-required`; the red asterisk is `aria-hidden`.
- Error text `#B02A37` (6.50:1); hint text 4.5:1+.

**You provide**

- A `label` for every field and one child field per FormField.
- Say what's required in the label or hint, not only with the asterisk.

**Keyboard**

- Tab moves to the field.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/FormField/FormField.d.ts`. Source: `components/src/components/forms/FormField.jsx`.
