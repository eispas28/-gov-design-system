Breadcrumb — page hierarchy, from the Figma "Breadcrumbs" set (Design System 2.0). The last item is the current page.

**You provide:** `items` (every item except the last needs an `href`). Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `items` (required) | `BreadcrumbItem[]` | `{ label, href?, onClick? }` — the last item is the current page. |
| `type` | `"text" \| "line" \| "button"` | Text (default), text between two light lines, or grey chips. |
| `divider` | `"chevron" \| "slash"` | Default `chevron`. |
| `home` | `boolean` | Adds a home icon link first (`homeHref`, default `/`; `homeLabel`, default "Home"). |
| `maxItems` | `number` | Collapses the middle into a "…" button that expands the full trail. |
| `separator` | `React.ReactNode` | Custom divider. |
| `label` | `string` | Name of the nav. Default "Breadcrumb". |

```jsx
<Breadcrumb home items={[{label:"Orders",href:"/orders"},{label:"Settings",href:"/orders/settings"},{label:"Team"}]} />
<Breadcrumb type="button" divider="slash" home items={…} />
<Breadcrumb home maxItems={3} items={…} />
```

Look (Figma):

- Items: Roboto 14 semibold `#495057` (8.18:1). Hover: `#343A40` with underline.
- Current page: `#064B50` (text and line types) or `#343A40` (button type); the home icon turns teal `#087990` when it is the current page.
- Home icon: 20px, `#6C757D` (4.69:1).
- Dividers: chevron 16px or slash 20px in `#A4A7AE`. They are decorative and hidden from screen readers.
- Text with line: 1px `#E9EAEB` lines above and below, 8px padding.
- Button chips: `#E9ECEF`, hover `#F3F3F3`, padding 4/8 (4 for the icon), radius 6.
- Gaps: text 8px (6px under 576px), button 4px (2px under 576px).
- Focus: 2px white + 2px `#087990` ring.


## Accessibility

**Built in**

- `<nav aria-label="Breadcrumb">` with an ordered list (`<ol>`).
- The current page is a `<span aria-current="page">`, not a link.
- The home icon link is named by `homeLabel` ("Home"); the icon is `aria-hidden`.
- Dividers are `aria-hidden`.
- The "…" button is named "Show N more breadcrumbs" and reveals the hidden items.
- Every link has a target at least 24px tall (WCAG 2.5.8).

**You provide**

- `href` for every item except the current page.
- Labels that match the page titles they lead to.

**Keyboard**

- Tab through the links (and the "…" button); Enter follows a link or expands the trail.

Family guidelines and related components: `components/Tabs/README.md`.
Types: `components/Breadcrumb/Breadcrumb.d.ts`. Source: `components/src/components/navigation/Breadcrumb.jsx`.
