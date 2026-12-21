Pagination — a joined row of page buttons with first, previous, next and last, an ellipsis for skipped pages, and optional "Total N items" and "Items per page" controls.

**You provide:** `page` and `onChange`, plus either `total` (number of pages) or `totalItems` with `pageSize`. Pass `totalItems` to show "Total N items" on the left; pass `onPageSizeChange` to show "Items per page" on the right (pushed to the far edge, so give the pagination the full width of its container).

| Prop | Type | Notes |
| --- | --- | --- |
| `page` (required) | `number` | Current page, 1-based. |
| `total` | `number` | Number of pages. If omitted, computed from `totalItems / pageSize`. |
| `onChange` | `(page: number) => void` | |
| `totalItems` | `number` | Shown as "Total N items". |
| `pageSize` | `number` | Selected "Items per page" value. Default 10. |
| `pageSizeOptions` | `number[]` | Default `[10, 20, 50, 100]`. |
| `onPageSizeChange` | `(size: number) => void` | |
| `showTotal` / `showPageSize` | `boolean` | Override when each part shows. |
| `showFirstLast` | `boolean` | First/last page buttons. Default true. |
| `siblings` | `number` | Pages shown each side of the current one. Default 2. |

Look: cells are 38px tall with `ax-border-strong` borders, joined with no gaps and `ax-radius-sm` outer corners. Page numbers are 16px regular in `ax-text-tertiary`; the current page sits on `ax-gray-200` in `ax-text-primary`. Arrows are `ax-text-primary`, and `ax-gray-400` when disabled. Hover fills `ax-gray-100`.

```jsx
<Pagination page={page} total={20} onChange={setPage}
  totalItems={85} pageSize={size} onPageSizeChange={setSize} />
```


## Accessibility

**Built in**

- `<nav aria-label="Pagination">`; the current page has `aria-current="page"`.
- First/previous/next/last buttons have names; the page-size select has a label.

**You provide**

- Nothing extra.

**Keyboard**

- Tab through the buttons and the select.

Family guidelines and related components: `components/Tabs/README.md`.
Types: `components/Pagination/Pagination.d.ts`. Source: `components/src/components/navigation/Pagination.jsx`.
