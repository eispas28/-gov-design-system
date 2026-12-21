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

Look: matches ButtonGroup. Cells are 40px tall, joined, with a 1px `#D5D7DA` border and dividers and 8px outer corners. Page numbers and arrows are 14px semibold `#414651` (9.9:1); hover fills `#F8F9FA`. The current page has a `#E9ECEF` fill and **bold** `#212529` text. Disabled arrows are `ax-gray-400`. The "Items per page" select uses the input border `#8D949B`.

```jsx
<Pagination page={page} total={20} onChange={setPage}
  totalItems={85} pageSize={size} onPageSizeChange={setSize} />
```


## Accessibility

**Built in**

- `<nav aria-label="Pagination">`; the current page has `aria-current="page"`.
- The current page is shown by bold text as well as the grey fill (the fill alone is 1.19:1), so it isn't colour-only. The light border is decorative; every button has a number or a name.
- Focus shows the teal ring (`#2A9AA1`).
- First/previous/next/last buttons have names; the page-size select has a label.

**You provide**

- Nothing extra.

**Keyboard**

- Tab through the buttons and the select.

Family guidelines and related components: `components/Tabs/README.md`.
Types: `components/Pagination/Pagination.d.ts`. Source: `components/src/components/navigation/Pagination.jsx`.
