Overlay & menu components: Dropdown (click menu), Drawer / Offcanvas (side panel), Modal (centered dialog).

```jsx
<Dropdown trigger={<Button variant="secondary">Actions</Button>}
  items={[
    { header: "Order" },
    { label: "View details", icon: <i className="bi bi-eye" /> },
    { divider: true },
    { label: "Cancel order", icon: <i className="bi bi-x-circle" />, danger: true },
  ]} />

<Drawer open={open} onClose={close} title="Filter orders"
  footer={<Button onClick={apply}>Apply</Button>}>…</Drawer>
```

Dropdown items support `header`, `divider`, `icon`, `danger`, `shortcut`. Drawer slides from `side="right"` (default) or `"left"`. See Modal for centered dialogs.
