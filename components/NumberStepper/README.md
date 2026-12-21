NumberStepper — a minus button, a number field you can type in, and a plus button, joined in one box. Use it for small counts such as the number of apostille copies.

**You provide:** `value` + `onChange` (or `defaultValue`), `min` / `max`, and a `label` saying what is counted.

| Prop | Type | Notes |
| --- | --- | --- |
| `value` / `defaultValue` | `number` | Controlled or uncontrolled. |
| `onChange` | `(value: number) => void` | |
| `min` / `max` / `step` | `number` | Defaults 0 / no max / 1. The buttons turn off at the limits; typed values are clamped when the field loses focus. |
| `label` | `string` | Used in the names: "Increase number of copies". Default "quantity". |
| `size` | `"sm" \| "md" \| "lg"` | 36 / 40 / 44px. |
| `disabled`, `invalid` | `boolean` | `invalid` uses the error border and ring. |

```jsx
<FormField label="Number of copies" hint="1 to 10 copies.">
  <NumberStepper label="number of copies" value={copies} onChange={setCopies} min={1} max={10} />
</FormField>
```

Look: outer border and dividers `#8D949B` (the input border, 3.07:1, because it is a field people type in), radius 8, white. Icons `#495057`; disabled buttons `#ADB5BD` on `#F8F9FA`. Focus shows the blue ring around the whole box.


## Accessibility

**Built in**

- The field is a text input with `inputMode="numeric"` and `role="spinbutton"`, with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`.
- The buttons are named "Decrease {label}" and "Increase {label}" and are disabled at the limits.
- `invalid` sets `aria-invalid`; FormField links the hint and error.

**You provide**

- A visible label (wrap in FormField and pass `id`) or a `label` that says what is counted.
- The limits in the hint text ("1 to 10 copies").

**Keyboard**

- Tab goes to the field (the buttons are skipped, the keys do the same job).
- ArrowUp / ArrowDown change by one step; PageUp / PageDown by ten; Home / End jump to the min / max; or type a number.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/NumberStepper/NumberStepper.d.ts`. Source: `components/src/components/forms/NumberStepper.jsx`.
