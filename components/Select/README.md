Select — styled native select with chevron.

**You provide:** nothing required; every prop is optional.
Also accepts the native attributes of `React.SelectHTMLAttributes<HTMLSelectElement>`.

| Prop | Type | Notes |
| --- | --- | --- |
| `size` | `"sm" \| "md"` |  |
| `invalid` | `boolean` |  |

```jsx
<div className="col" style={{maxWidth:320}}>
  <Select defaultValue="bc"><option value="bc">Birth certificate</option><option value="dp">Diploma</option></Select>
  <Select invalid size="sm"><option>Document Type</option></Select>
</div>
```


## Accessibility

**Built in**

- Native `<select>`; `invalid` sets `aria-invalid`; chevron is `aria-hidden`.

**You provide**

- A label: FormField or `aria-label`.

**Keyboard**

- Tab to focus; arrow keys change the value.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Select/Select.d.ts`. Source: `components/src/components/forms/Select.jsx`.
