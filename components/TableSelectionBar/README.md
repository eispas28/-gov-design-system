TableSelectionBar — the footer shown while Table rows are selected: the count, quick links and actions.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `count` | `number` | Number of selected rows. |
| `label` | `React.ReactNode` | Default "selected". |
| `links` | `Array<{ label, onClick }>` | Quick text links, separated by dividers. |
| `actions` | `React.ReactNode` | Buttons on the right, for example Delete. |

```jsx
<TableSelectionBar count={3} links={[{ label: "Select all 40" }, { label: "Clear selection" }]} actions={<Button size="sm" variant="secondary">Delete</Button>} />
```


## Accessibility

**Built in**

- `role="region"` named "Selection"; the count is announced as it changes (`aria-live="polite"`).
- Links are buttons with the teal focus ring.

**You provide**

- Action labels that say what happens to the selected rows.

Family guidelines and related components: `components/Table/README.md`.
Source: `components/src/components/data-display/Table.jsx`.
