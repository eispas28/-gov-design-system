Form controls for ApostilleXpress order flows — inputs, textarea, select, checkbox, radio, switch. Wrap any control in `<FormField>` for label + hint/error. Checked states use sea-depths teal.

```jsx
<FormField label="Document type" required hint="Choose the document being apostilled">
  <Select><option>Birth certificate</option><option>Diploma</option></Select>
</FormField>
<FormField label="Full name"><Input placeholder="Jane Doe" /></FormField>
<Input leadingIcon={<i className="bi bi-search" />} placeholder="Search orders" />
<Checkbox label="Expedited processing" checked={x} onChange={fn} />
<RadioGroup name="dest" value={v} options={["USA","Hague country"]} onChange={fn} />
<Switch label="Email updates" checked={on} onChange={fn} />
```

Sizes `sm | md | lg`. Pass `invalid` for error styling (pair with FormField `error`).

## Accessibility

**Built in**

- Native `<input>` / `<textarea>`; `invalid` sets `aria-invalid`.
- Border `#8D949B` (3.07:1), placeholder `#6C757D` (4.69:1), teal focus ring `#2A9AA1` (3.37:1).

**You provide**

- A label: wrap in FormField, or pass `aria-label` when there is no visible label.
- Don't use the placeholder as the only label.

**Keyboard**

- Tab to focus; type.
