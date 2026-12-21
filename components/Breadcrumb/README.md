Breadcrumb — page hierarchy; last item is current.

**You provide:** `items`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `items` (required) | `BreadcrumbItem[]` |  |
| `separator` | `React.ReactNode` |  |

```jsx
<Breadcrumb items={[{label:"Order Management",href:"#"},{label:"Orders",href:"#"},{label:"#307-600"}]} />
```


## Accessibility

**Built in**

- `<nav aria-label="Breadcrumb">` with links; the current page has `aria-current="page"`.
- Separators are `aria-hidden`.

**You provide**

- `href` for every item except the current page.

**Keyboard**

- Tab through the links.

Family guidelines and related components: `components/Tabs/README.md`.
Types: `components/Breadcrumb/Breadcrumb.d.ts`. Source: `components/src/components/navigation/Breadcrumb.jsx`.
