Drawer (Offcanvas) — side panel sliding over a scrim. Controlled via `open`.

**You provide:** `open`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `open` (required) | `boolean` |  |
| `onClose` | `() => void` |  |
| `title` | `React.ReactNode` |  |
| `children` | `React.ReactNode` |  |
| `footer` | `React.ReactNode` |  |
| `side` | `"left" \| "right"` |  |
| `width` | `number` |  |

```jsx
<><Button onClick={()=>setOpen(true)}>Open drawer</Button>
<Drawer open={open} onClose={()=>setOpen(false)} width={340} title="Edit Recipient" footer={<><Button variant="secondary" onClick={()=>setOpen(false)}>Cancel</Button><Button>Save</Button></>}>Recipient fields go here.</Drawer></>
```


## Accessibility

**Built in**

- `role="dialog"` with `aria-modal="true"`, named by its title.
- Focus moves into the drawer, Tab stays inside, Escape closes it, and focus returns to the opener.
- Close button is named "Close".

**You provide**

- A `title`.

**Keyboard**

- Tab and Shift+Tab cycle inside; Escape closes.

Family guidelines and related components: `components/Dropdown/README.md`.
Types: `components/Drawer/Drawer.d.ts`. Source: `components/src/components/overlays/Drawer.jsx`.
