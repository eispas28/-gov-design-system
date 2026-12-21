Toast — transient notification card (place in a fixed stack container).

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `kind` | `"info" \| "success" \| "warning" \| "danger"` |  |
| `title` | `React.ReactNode` |  |
| `children` | `React.ReactNode` |  |
| `action` | `React.ReactNode` |  |
| `onClose` | `() => void` |  |

```jsx
<div className="col" style={{maxWidth:400}}>
  <Toast kind="success" title="Order submitted" onClose={()=>{}}>We emailed your receipt.</Toast>
  <Toast kind="danger" title="Upload failed" action={<Button size="sm" variant="link">Retry</Button>} onClose={()=>{}}>Diploma.pdf exceeds 25MB.</Toast>
</div>
```


## Accessibility

**Built in**

- `role="alert"` for error and warning, `role="status"` for success and info.
- Featured icons are decorative (`aria-hidden`); the close button is the CloseButton ("Close").

**You provide**

- A title that states the result; don't auto-dismiss errors.
- If toasts disappear on their own, keep them up long enough to read (at least 5 seconds) and pause on hover.

**Keyboard**

- Tab to the action and the close button.

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Toast/Toast.d.ts`. Source: `components/src/components/feedback/Toast.jsx`.
