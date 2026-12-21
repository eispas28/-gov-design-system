ListItem — a row with optional leading media, title/subtitle, trailing.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `leading` | `React.ReactNode` |  |
| `title` | `React.ReactNode` |  |
| `subtitle` | `React.ReactNode` |  |
| `trailing` | `React.ReactNode` |  |
| `onClick` | `() => void` |  |
| `active` | `boolean` |  |

```jsx
<div style={{maxWidth:460}}><ListGroup><ListItem leading={I("geo-alt")} title="Destination Country" subtitle="Spain" trailing={I("chevron-right")} /></ListGroup></div>
```


## Accessibility

**Built in**

- With `onClick`: `role="button"`, focusable, Enter/Space activate, `aria-current` on the active item, visible focus.

**You provide**

- A title that identifies the row.

**Keyboard**

- Tab to a clickable row; Enter or Space activates.

Types: `components/ListGroup/ListGroup.d.ts`. Source: `components/src/components/data-display/ListGroup.jsx`.
