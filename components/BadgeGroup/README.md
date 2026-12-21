BadgeGroup — a badge and a message in one pill (kit "Badge group", leading or trailing).

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `badge` | `React.ReactNode` | Text of the inner badge. |
| `children` | `React.ReactNode` | Message text. |
| `color` | `BadgeColor` |  |
| `position` | `"leading" \| "trailing"` |  |
| `modern` | `boolean` | White fill with neutral outline. |
| `arrow` | `boolean` | Trailing arrow-right icon. @default true |
| `size` | `"sm" \| "md"` |  |

```jsx
<div className="col">
  <BadgeGroup badge="New feature">Process e-Apostilles in bulk</BadgeGroup>
  <BadgeGroup badge="Update" position="trailing" color="success">Order #307-600 issued</BadgeGroup>
  <BadgeGroup badge="Beta" modern size="sm">Try the new upload flow</BadgeGroup>
</div>
```


## Accessibility

**Built in**

- Text and arrow icon; the icon is `aria-hidden`.

**You provide**

- Wrap in a link or button yourself if it is clickable.

**Keyboard**

- Not focusable unless you wrap it.

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Badge/Badge.d.ts`. Source: `components/src/components/feedback/Badge.jsx`.
