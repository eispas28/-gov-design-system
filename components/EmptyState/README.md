EmptyState — placeholder for empty lists / no results.

**You provide:** `title`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `icon` | `React.ReactNode` |  |
| `title` (required) | `React.ReactNode` |  |
| `description` | `React.ReactNode` |  |
| `action` | `React.ReactNode` |  |

```jsx
<EmptyState icon={I("inbox")} title="No orders yet" description="Orders you create will appear here." action={<Button leadingIcon={I("plus-lg")}>Create New Order</Button>} />
```


## Accessibility

**Built in**

- Heading, text and an optional action button.

**You provide**

- A heading level that fits the page; a clear action label.

**Keyboard**

- Tab reaches the action.

Types: `components/EmptyState/EmptyState.d.ts`. Source: `components/src/components/data-display/EmptyState.jsx`.
