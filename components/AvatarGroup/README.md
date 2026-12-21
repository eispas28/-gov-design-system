AvatarGroup — overlapping stack with +N overflow.

**You provide:** `avatars`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `avatars` (required) | `AvatarProps[]` |  |
| `max` | `number` |  |
| `size` | `AvatarSize` |  |

```jsx
<AvatarGroup max={4} avatars={[{name:"Jane Doe"},{name:"Marco Ruiz"},{name:"Olivia Rhye"},{name:"Sam Lee"},{name:"Ana Park"},{name:"Tom Wu"}]} />
```


## Accessibility

**Built in**

- Each avatar is an `<img>` with `alt`.

**You provide**

- Names for each avatar (`alt`); state the overflow count in text if it matters ("+3 more").

**Keyboard**

- Not focusable.

Family guidelines and related components: `components/Card/README.md`.
Types: `components/Avatar/Avatar.d.ts`. Source: `components/src/components/data-display/Avatar.jsx`.
