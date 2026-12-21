Textarea — multi-line text field, styled like Input; wrap with FormField for label/hint/error.

**You provide:** nothing required; every prop is optional.
Also accepts the native attributes of `React.TextareaHTMLAttributes<HTMLTextAreaElement>`.

| Prop | Type | Notes |
| --- | --- | --- |
| `invalid` | `boolean` |  |

```jsx
<div style={{maxWidth:420}}><Textarea placeholder="Notes for the authority" defaultValue="Please process an apostille for the attached birth certificate." /></div>
```


## Accessibility

**Built in**

- Native `<textarea>`; `invalid` sets `aria-invalid`.

**You provide**

- A label (FormField or `aria-label`).

**Keyboard**

- Tab to focus; type.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Input/Input.d.ts`. Source: `components/src/components/forms/Input.jsx`.
