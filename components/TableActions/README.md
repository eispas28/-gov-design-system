TableActions — row icon buttons (UtilityButton tertiary, size sm) at the end of a Table row.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `actions` | `Array<{ icon, label, onClick?, disabled? }>` | Each `label` becomes the button's accessible name. |

```jsx
<TableActions actions={[{ icon: <i className="bi bi-trash" aria-hidden="true" />, label: "Delete Olivia Rhye" }, { icon: <i className="bi bi-pencil" aria-hidden="true" />, label: "Edit Olivia Rhye" }]} />
```


## Accessibility

**Built in**

- Real buttons with an accessible name from `label`, the standard teal focus ring, Tab and Enter or Space.

**You provide**

- A `label` that names the row, for example "Delete Olivia Rhye", not just "Delete".

Family guidelines and related components: `components/Table/README.md`.
Source: `components/src/components/data-display/Table.jsx`.
