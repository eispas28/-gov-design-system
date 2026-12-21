Navbar — horizontal top navigation (logo / links / actions).

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `brand` | `React.ReactNode` |  |
| `links` | `NavLink[]` |  |
| `actions` | `React.ReactNode` |  |

```jsx
<Navbar brand={<Logo height={24} basePath="../../assets/logos" />} links={[{label:"Orders",active:true},{label:"Reports"},{label:"Settings"}]} actions={<Button size="sm">Create New Order</Button>} />
```


## Accessibility

**Built in**

- `<nav>` landmark with links.

**You provide**

- `aria-label` when the page has more than one nav ("Main").

**Keyboard**

- Tab through the links and actions.

Types: `components/Navbar/Navbar.d.ts`. Source: `components/src/components/navigation/Navbar.jsx`.
