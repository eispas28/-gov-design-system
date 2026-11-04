# UI Kit — ApostilleXpress Competent Authority Portal

Interactive recreation of the Competent Authority portal that government authorities (e.g. a Secretary of State office) use to review and issue apostilles via ApostilleXpress.

## Screens / flow
`index.html` is a click-through:
1. **Order Management** (`OrderList.jsx`) — stat tiles, status tabs, search, and a table of incoming orders. Click a row…
2. **Order Details** (`OrderDetail.jsx`) — the order record with the signature teal-accent section cards (Document / Customer / Notes / Recipients / Attached documents). "Process Order"…
3. fires a success **Toast** and returns to the list.

## Files
- `index.html` — app shell + routing + toast
- `PortalTopBar.jsx` — agency masthead (seal, authority name, user)
- `PortalSidebar.jsx` — left nav with sections, counts, and the "Competent Authority · United States" footer
- `InfoCard.jsx` — `InfoCard` (teal left-accent section card), `KVRow`, `EditPill`
- `OrderList.jsx` — dashboard + order table
- `OrderDetail.jsx` — the order record screen

## Composition
Chrome (sidebar/topbar/cards) is kit-specific; everything inside reuses design-system primitives via `window.ApostilleXpressDesignSystem_141fbe` — Button, Badge, Table, Tabs, Input, Checkbox, Avatar, Breadcrumb, IconButton, Toast, Pagination. Icons are Bootstrap Icons (CDN).

## Source
Recreated from the "Design System 2.0" Figma — pages `Process-an-Order` and `CA - Create an Order`. The order list/dashboard is composed in the same visual language (the Figma file ships the detail screens, not a list view).
