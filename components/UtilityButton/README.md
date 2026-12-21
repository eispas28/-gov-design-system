UtilityButton — Buttons.fig "Buttons/Button utility". Compact icon-only control. xs = 28px (16px icon) · sm = 32px (20px icon). Padding 6, radius 6.

**You provide:** `icon`. Everything else is optional.
Also accepts the native attributes of `React.ButtonHTMLAttributes<HTMLButtonElement>`.

| Prop | Type | Notes |
| --- | --- | --- |
| `icon` (required) | `React.ReactNode` |  |
| `label` | `string` | Accessible label (also used as tooltip title). |
| `size` | `"xs" \| "sm"` | @default "sm" |
| `hierarchy` | `"secondary" \| "tertiary"` | @default "secondary" |
| `state` | `"default" \| "hover" \| "focused" \| "disabled"` | Force a visual state (docs/specimens). |
| `disabled` | `boolean` |  |

```jsx
<div className="row">
  <UtilityButton icon={I("copy")} label="Copy" />
  <UtilityButton icon={I("copy")} label="Copy" state="hover" />
  <UtilityButton icon={I("copy")} label="Copy" state="focused" />
  <UtilityButton icon={I("copy")} label="Copy" disabled />
  <UtilityButton icon={I("pencil")} label="Edit" hierarchy="tertiary" />
  <UtilityButton icon={I("copy")} label="Copy" size="xs" />
</div>
```


## Accessibility

**Built in**

- `<button>` with `aria-label`; icon is `aria-hidden`.

**You provide**

- A `label`.

**Keyboard**

- Tab to focus; Enter or Space activates.

Family guidelines and related components: `components/Button/README.md`.
Types: `components/UtilityButton/UtilityButton.d.ts`. Source: `components/src/components/buttons/UtilityButton.jsx`.
