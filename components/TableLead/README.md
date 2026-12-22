TableLead — the lead cell of a Table row: an avatar, icon or image, then a title and subtitle.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `avatar` | `React.ReactNode` | An `Avatar`. Use one of `avatar`, `icon` or `media`. |
| `icon` | `React.ReactNode` | Decorative icon (hidden from screen readers). |
| `media` | `React.ReactNode` | Image or thumbnail. |
| `title` | `React.ReactNode` | Semibold 14px. |
| `subtitle` | `React.ReactNode` | 14px, #6C757D. |

```jsx
<TableLead avatar={<Avatar name="Olivia Rhye" size="sm" />} title="Olivia Rhye" subtitle="olivia@example.com" />
```


## Accessibility

**Built in**

- The title and subtitle are plain text, read in order.
- Icons are `aria-hidden`.

**You provide**

- Text that identifies the row, for example the person's name.

Family guidelines and related components: `components/Table/README.md`.
Source: `components/src/components/data-display/Table.jsx`.
