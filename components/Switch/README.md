Switch — on/off toggle, teal track when on.

**You provide:** nothing required; every prop is optional.
Also accepts the native attributes of `Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">`.

| Prop | Type | Notes |
| --- | --- | --- |
| `checked` | `boolean` |  |
| `label` | `React.ReactNode` |  |
| `size` | `"sm" \| "md"` |  |

```jsx
<div className="col"><Switch label="Email notifications" checked={on} onChange={()=>setOn(!on)} /><Switch label="Small" size="sm" /><Switch label="Disabled" disabled /></div>
```


## Accessibility

**Built in**

- Native checkbox with `role="switch"` inside a label.

**You provide**

- A label that says what turns on ("Email notifications").

**Keyboard**

- Tab to focus; Space toggles.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Switch/Switch.d.ts`. Source: `components/src/components/forms/Switch.jsx`.
