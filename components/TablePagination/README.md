TablePagination — simple Previous / Next footer for a Table, with "Page X of Y". For numbered pages use `Pagination`.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `page` | `number` | Current page, default 1. |
| `total` | `number` | Total pages, default 1. |
| `onChange` | `(page) => void` | Called with the new page. |

```jsx
<TablePagination page={2} total={10} />
```


## Accessibility

**Built in**

- `nav` named "Table pagination"; "Page X of Y" is announced as it changes.
- Previous is disabled on the first page and Next on the last.

**You provide**

- `onChange` that loads the new page and keeps focus on the button pressed.

Family guidelines and related components: `components/Table/README.md`.
Source: `components/src/components/data-display/Table.jsx`.
