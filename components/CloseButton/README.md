CloseButton — Buttons.fig "Buttons/Button close X". sm 36 / md 40 / lg 44, radius 8. Use `darkBackground` on teal or midnight surfaces (white icon, 20% white hover).

**You provide:** nothing required; every prop is optional.
Also accepts the native attributes of `React.ButtonHTMLAttributes<HTMLButtonElement>`.

| Prop | Type | Notes |
| --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | @default "sm" |
| `darkBackground` | `boolean` |  |
| `state` | `"default" \| "hover" \| "focused"` | Force a visual state (docs/specimens). |
| `label` | `string` | Accessible label. @default "Close" |

```jsx
<div className="row">
  <CloseButton size="sm" /><CloseButton size="md" /><CloseButton size="lg" /><CloseButton state="hover" /><CloseButton state="focused" />
  <span style={{display:"inline-flex",gap:8,padding:8,background:"var(--ax-sea-depths)",borderRadius:8}}><CloseButton darkBackground /><CloseButton darkBackground state="hover" /></span>
</div>
```

Family guidelines and related components: `components/Button/README.md`.
Types: `components/CloseButton/CloseButton.d.ts`. Source: `components/src/components/buttons/CloseButton.jsx`.
