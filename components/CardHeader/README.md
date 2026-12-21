CardHeader — the title row of a Card: title, subtitle and a right-aligned action.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `title` | `React.ReactNode` |  |
| `subtitle` | `React.ReactNode` |  |
| `action` | `React.ReactNode` |  |
| `children` | `React.ReactNode` |  |

```jsx
<div style={{maxWidth:460}}><Card><CardHeader title="Recipient Details" subtitle="2 recipients" action={<Button size="sm" variant="secondary">Edit</Button>} /></Card></div>
```


## Accessibility

**Built in**

- Title and subtitle text; the action slot holds your button.

**You provide**

- Use a heading level that fits the page outline.

**Keyboard**

- Tab reaches the action.

Family guidelines and related components: `components/Card/README.md`.
Types: `components/Card/Card.d.ts`. Source: `components/src/components/data-display/Card.jsx`.
