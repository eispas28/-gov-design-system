Breadcrumb — page hierarchy; last item is current.

**You provide:** `items`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `items` (required) | `BreadcrumbItem[]` |  |
| `separator` | `React.ReactNode` |  |

```jsx
<Breadcrumb items={[{label:"Order Management",href:"#"},{label:"Orders",href:"#"},{label:"#307-600"}]} />
```

Family guidelines and related components: `components/Tabs/README.md`.
Types: `components/Breadcrumb/Breadcrumb.d.ts`. Source: `components/src/components/navigation/Breadcrumb.jsx`.
