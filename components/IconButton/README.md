IconButton — square icon-only button (tertiary by default).

**You provide:** `icon`, `label`. Everything else is optional.
Also accepts the native attributes of `React.ButtonHTMLAttributes<HTMLButtonElement>`.

| Prop | Type | Notes |
| --- | --- | --- |
| `icon` (required) | `React.ReactNode` | The icon node to render. |
| `label` (required) | `string` | Accessible label (also used as title tooltip). |
| `variant` | `"primary" \| "secondary" \| "tertiary"` |  |
| `size` | `"sm" \| "md" \| "lg"` |  |

```jsx
<div className="row">
  <IconButton icon={I("three-dots")} label="More" />
  <IconButton icon={I("pencil")} label="Edit" variant="secondary" />
  <IconButton icon={I("plus-lg")} label="Add" variant="primary" />
  <IconButton icon={I("trash")} label="Delete" size="sm" variant="secondary" />
</div>
```


## Accessibility

**Built in**

- `<button>` with `aria-label`; the icon is `aria-hidden`.

**You provide**

- A `label` (it becomes the accessible name).

**Keyboard**

- Tab to focus; Enter or Space activates.

Family guidelines and related components: `components/Button/README.md`.
Types: `components/IconButton/IconButton.d.ts`. Source: `components/src/components/buttons/IconButton.jsx`.
