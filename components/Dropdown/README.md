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

## Accessibility

**Built in**

- Trigger has `aria-haspopup="menu"` and `aria-expanded` (built-in and custom triggers).
- Menu is `role="menu"` named by the trigger label; items are `role="menuitem"` (or `menuitemcheckbox` with `aria-checked`).
- Visible focus on the trigger and on each item.

**You provide**

- A `label` for icon and avatar triggers.
- Item labels that make sense alone; mark destructive items with `danger` and clear text.

**Keyboard**

- Enter, Space or ArrowDown opens and focuses the first item; ArrowUp the last.
- ArrowUp/ArrowDown, Home and End move between items; Enter activates.
- Escape closes and returns focus to the trigger; Tab closes.
