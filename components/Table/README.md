Table — data table for order and document lists, built from the Figma "Table" set (Design System 2.0, node 3945:49663). It has a card header, a filter bar, sortable headers, row selection, lead cells, divider or alternating rows, loading, error and empty states, and footers.

**You provide:** `columns` and `rows`. Everything else is optional. Give the table a `title` or a `caption` so screen readers can name it.

| Prop | Type | Notes |
| --- | --- | --- |
| `columns` (required) | `TableColumn[]` | `key`, `header`, `width`, `align`, `render`, `sortable`, `help`, `hideOnMobile`, `wrap` |
| `rows` (required) | `any[]` | |
| `rowKey` | `string` | Default `"id"`. |
| `onRowClick` | `(row) => void` | Rows get a hover fill. Put a real button or link in the row too, because a clickable row alone can't be reached with the keyboard. |
| `title`, `titleBadge`, `description` | node | Card header. A string title also names the table. |
| `headerActions` | node | Buttons on the right of the header, for example Import and Add. |
| `menuItems` | `DropdownItem[]` | Adds the "⋮" options menu. |
| `caption` | `string` | Accessible name when there is no string title. |
| `toolbar` | node | Filter bar, for example ButtonGroup in select mode (order-status filter), SearchBox and a Filters button. |
| `footer` | node | `TablePagination`, `Pagination` or `TableSelectionBar`. |
| `size` | `"sm" \| "md"` | Minimum row height: `sm` is 52px (Order Overview); `md` is 72px (two-line lead cells). |
| `dividers` | `"line" \| "alternating"` | Alternating fill #FDFDFD. |
| `bordered` | `boolean` | Card border and shadow. Default true. |
| `selectable`, `selected`, `onSelectionChange` | | Checkbox column and a "Select all" header checkbox with an indeterminate state. Selection is controlled. |
| `isRowSelectable`, `unavailableReason` | | Rows that can't be selected are muted, their checkbox is disabled, and the reason appears in a tooltip and is read by screen readers. |
| `rowLabel` | `(row) => string` | Name in each checkbox label, for example "Select 1773610784537_001". |
| `sort`, `onSortChange` | `{key, direction}` | Sortable headers become buttons. |
| `state` | `"default" \| "loading" \| "error" \| "empty"` | With `loadingText`, `errorTitle`, `errorText`, `onRetry`, `retryLabel` and `empty`. |

**Cell and footer pieces**

| Component | Use |
| --- | --- |
| `TableLead` | Lead cell: `avatar`, `icon` or `media`, then `title` and `subtitle`. |
| `TableTrend` | `value` and `direction="up" \| "down"`. The arrow is green (#146C43) or red (#B02A37), and the word "increase" or "decrease" is read out. |
| `TableActions` | Row icon buttons (UtilityButton tertiary). Each action needs a `label`. |
| `TableSelectionBar` | `count`, `label`, quick `links` (Show All Issued, Select All, Clear) and `actions` (Exit, Print Paper Apostille). |
| `TablePagination` | "Page X of Y" with Previous and Next. For numbered pages, use `Pagination`. |

For other cell types, use the design system component in `render`:

| Figma cell | Component |
| --- | --- |
| Badge, Badges multiple | `Badge` |
| Avatar, Avatar group | `Avatar`, `AvatarGroup` |
| Progress bar | `ProgressBar` |
| Checkbox, Radio or Toggle only | `Checkbox`, `Radio`, `Switch` |
| Payment method | `PaymentMethod` |
| Action dropdown | `Dropdown type="icon"` |

**Figma colors used**

- Header: #F8F9FA, with 12/18 semibold #495057 text.
- Row lines: #E9ECEF.
- Cell text: 14/20 #212529.
- Supporting text: #6C757D.
- Selected row: #F8F9FA.
- Card border: #E9EAEB, radius 12.

**Changed for contrast**

- Rows that can't be selected use #6C757D text instead of Figma's #ADB5BD, which is 2.07:1. #6C757D is 4.69:1.
- The help icon is #6C757D.
- The error icon is #D92D20 on #FEE4E2.
- Status badges use the design system Badge colors.

```jsx
<Table caption="Print paper apostilles" columns={cols} rows={orders}
  selectable selected={sel} onSelectionChange={setSel}
  isRowSelectable={(r) => r.type !== "Digital"}
  unavailableReason="Digital apostilles do not require paper printing."
  sort={sort} onSortChange={setSort}
  footer={<TableSelectionBar count={sel.length} label="Document(s) selected"
    links={[{ label: "Select All", onClick: selectAll }, { label: "Clear", onClick: clear }]}
    actions={<Button size="sm">Print Paper Apostille</Button>} />} />
```


## Accessibility

**Built in**

- Native `<table>` with `<th scope="col">`, plus a visually hidden `<caption>` taken from `title` or `caption`.
- The table sits in a scroll region with `role="region"`, an `aria-label` and `tabIndex=0`, so keyboard users can scroll wide tables.
- Sortable headers are `<button>`s, and the header cell has `aria-sort` (`ascending`, `descending` or `none`).
- Help icons are buttons named "About {column}" that open a Tooltip.
- Selection checkboxes are labelled "Select all rows" and "Select {row}". Selected rows have `aria-selected`. Rows that can't be selected link their reason with `aria-describedby`.
- Loading uses `role="status"` and sets `aria-busy` on the table. Errors use `role="alert"`.
- The selection count is announced (`aria-live="polite"`). The pagination footer is a `<nav>` named "Table pagination".
- Focus rings are teal #2A9AA1, the same as the other controls.

**You provide**

- A `title` or `caption`.
- A `label` on every `TableActions` action, for example "Delete Olivia Rhye".
- `rowLabel` when the first column doesn't identify the row.
- `unavailableReason` whenever `isRowSelectable` can return false.
- A visually hidden header such as `<span className="ax-table-sr">Actions</span>` for an actions column.

**Keyboard**

- Tab moves through the sort buttons, help buttons, checkboxes, cell actions and footer.
- Enter or Space sorts, toggles a checkbox or activates an action.
- Arrow keys scroll the focused table region.

Family guidelines and related components: `components/Card/README.md`, `components/Pagination/README.md`.
Types: `components/Table/Table.d.ts`. Source: `components/src/components/data-display/Table.jsx`.
