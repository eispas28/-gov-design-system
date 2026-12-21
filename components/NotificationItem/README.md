NotificationItem — a notification row for a bell/inbox panel.

**You provide:** `title`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |
| `body` | `React.ReactNode` |  |
| `time` | `React.ReactNode` |  |
| `type` | `"info" \| "success" \| "warning" \| "order"` |  |
| `avatar` | `React.ReactNode` |  |
| `unread` | `boolean` |  |
| `onClick` | `() => void` |  |

```jsx
<div style={{maxWidth:420,border:"1px solid var(--ax-border-subtle)",borderRadius:"var(--ax-radius-xl)",overflow:"hidden"}}>
  <NotificationItem type="order" unread title="New order #307-600" body="Birth certificate · Spain" time="5 min ago" />
  <NotificationItem type="success" title="Apostille issued" body="Order #307-598" time="1 hr ago" />
</div>
```


## Accessibility

**Built in**

- With `onClick`: `role="button"`, focusable, Enter/Space activate, visible focus.
- Type icon is decorative; unread uses a tint and should also be stated in text.

**You provide**

- Say "Unread" in text or with a badge, not only the tint.

**Keyboard**

- Tab to a clickable item; Enter or Space opens it.

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/NotificationItem/NotificationItem.d.ts`. Source: `components/src/components/feedback/NotificationItem.jsx`.
