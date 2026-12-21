ListGroup — bordered vertical list; compose with ListItem.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `children` | `React.ReactNode` |  |

```jsx
<div style={{maxWidth:460}}><ListGroup>
  <ListItem leading={I("file-earmark-pdf-fill")} title="Birth certificate.pdf" subtitle="Uploaded 20 min ago" trailing={<Badge color="success" dot>Issued</Badge>} />
  <ListItem leading={I("file-earmark-pdf-fill")} title="Diploma.pdf" subtitle="Uploaded 1 hr ago" trailing={<Badge color="warning" dot>In Review</Badge>} active />
</ListGroup></div>
```


## Accessibility

**Built in**

- Container for ListItems.

**You provide**

- Use a real list (`<ul>`) around items if the order matters to the reader.

**Keyboard**

- Clickable items are focusable.

Types: `components/ListGroup/ListGroup.d.ts`. Source: `components/src/components/data-display/ListGroup.jsx`.
