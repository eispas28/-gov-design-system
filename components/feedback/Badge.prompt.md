Feedback & status components for ApostilleXpress: order-status badges, inline alerts, the order-flow Stepper, toasts, tooltips and loaders. Alerts/toasts use Bootstrap Icons.

```jsx
<Badge color="success" dot>Apostilled</Badge>
<Badge color="warning" pill>In review</Badge>
<Tag color="brand" onRemove={fn}>Birth certificate</Tag>
<Alert kind="warning" title="Action required" onDismiss={fn}>Upload a clearer scan of page 2.</Alert>
<Stepper current={1} steps={[{label:"Details"},{label:"Documents"},{label:"Payment"},{label:"Review"}]} />
<Toast kind="success" title="Order submitted" onClose={fn}>We emailed your receipt.</Toast>
<Tooltip label="Hague Apostille Convention"><i className="bi bi-info-circle" /></Tooltip>
<Spinner label="Processing…" /> <ProgressBar value={64} showLabel />
```

Badge colors: gray, brand, success, warning, danger, info. Order-status convention: Draft=gray, Submitted=info, In review=warning, Apostilled=success, Rejected=danger.
