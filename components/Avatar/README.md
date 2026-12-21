Avatar — circular image with initials fallback + status dot.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `name` | `string` |  |
| `src` | `string` |  |
| `size` | `AvatarSize \| number` |  |
| `status` | `"online" \| "busy" \| "away" \| "offline"` |  |
| `square` | `boolean` |  |

```jsx
<div className="row">
  <Avatar name="Jane Doe" size="sm" />
  <Avatar name="Jane Doe" status="online" />
  <Avatar name="Marco Ruiz" size="lg" status="away" />
  <Avatar name="Olivia Rhye" size="xl" square />
</div>
```


## Accessibility

**Built in**

- Image avatars render `<img>` with `alt`.

**You provide**

- `alt` with the person's name, or `alt=""` when the name is already shown next to the avatar.

**Keyboard**

- Not focusable.

Family guidelines and related components: `components/Card/README.md`.
Types: `components/Avatar/Avatar.d.ts`. Source: `components/src/components/data-display/Avatar.jsx`.
