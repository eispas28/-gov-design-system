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

Types: `components/Navbar/Navbar.d.ts`. Source: `components/src/components/navigation/Navbar.jsx`.
