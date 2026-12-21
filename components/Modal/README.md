Modal — centered dialog over a midnight-blue scrim. Controlled via `open`; pass buttons in `footer`.

```jsx
const [open, setOpen] = React.useState(false);
<Button onClick={() => setOpen(true)}>Cancel order</Button>
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Cancel this order?"
  footer={<>
    <Button variant="secondary" onClick={() => setOpen(false)}>Keep order</Button>
    <Button variant="danger" onClick={confirm}>Cancel order</Button>
  </>}
>
  This will stop processing of order #AX-10293. This action can't be undone.
</Modal>
```

## Accessibility

**Built in**

- `role="dialog"` with `aria-modal="true"`, named by its title.
- Focus moves into the dialog, Tab stays inside, Escape closes it, and focus returns to the opener.
- Close button is named "Close".

**You provide**

- A `title`; put the main action button last.

**Keyboard**

- Tab and Shift+Tab cycle inside; Escape closes.
