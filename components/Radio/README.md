Radio — single radio; group via matching name.

**You provide:** nothing required; every prop is optional.
Also accepts the native attributes of `React.InputHTMLAttributes<HTMLInputElement>`.

| Prop | Type | Notes |
| --- | --- | --- |
| `checked` | `boolean` |  |
| `label` | `React.ReactNode` |  |

```jsx
<div className="col"><Radio name="r" label="Mail" checked={v==="mail"} onChange={()=>setV("mail")} /><Radio name="r" label="Pickup" checked={v==="pick"} onChange={()=>setV("pick")} /><Radio name="r" label="Disabled" disabled /></div>
```


## Accessibility

**Built in**

- Native radio inputs inside labels, in a `role="radiogroup"`.

**You provide**

- A label for each option and a group label (FormField or `aria-label`).

**Keyboard**

- Tab into the group; arrow keys move and select.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Radio/Radio.d.ts`. Source: `components/src/components/forms/Radio.jsx`.
