SideNav — the Competent Authority Portal's primary left navigation rail. Two forms: expanded (257px, logo wordmark + labels) and collapsed (80px, logo mark + icons only). Groups are separated by rules and may carry an uppercase caption. Items support an icon, a notification badge, and an expandable list of subsections.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `groups` | `SideNavGroup[]` |  |
| `collapsed` | `boolean` | Collapsed = 80px icon strip; expanded = 257px rail. |
| `onToggleCollapse` | `() => void` |  |
| `onNavigate` | `(item: SideNavItem \| SideNavSubItem, e: React.MouseEvent) => void` |  |
| `logo` | `string` | Wordmark shown when expanded. |
| `logoMark` | `string` | Mark shown when collapsed. |
| `authority` | `string` |  |
| `country` | `string` |  |
| `flag` | `string` |  |
| `height` | `number \| string` |  |

```jsx
<div className="row" style={{alignItems:"stretch",gap:24}}>
<SideNav height={520} groups={[{items:[{label:"Dashboard",icon:"dashboard"},{label:"Order Management",icon:"order-management",active:true,badge:3,children:[{label:"Orders",active:true},{label:"Drafts"}]}]},{label:"Account",items:[{label:"Settings",icon:"gear"}]}]} />
<SideNav height={520} collapsed groups={[{items:[{label:"Dashboard",icon:"dashboard"},{label:"Order Management",icon:"order-management",active:true}]}]} />
</div>
```


## Accessibility

**Built in**

- `<nav aria-label="Portal navigation">`; the current item has `aria-current`; icons are decorative.

**You provide**

- Short item labels; keep the order consistent across pages.

**Keyboard**

- Tab through the items.

Types: `components/SideNav/SideNav.d.ts`. Source: `components/src/components/navigation/SideNav.jsx`.
