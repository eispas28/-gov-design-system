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
