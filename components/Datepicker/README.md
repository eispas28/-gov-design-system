Datepicker — calendar input. Controlled via value (Date|null) + onChange.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `value` | `Date \| null` |  |
| `onChange` | `(date: Date) => void` |  |
| `placeholder` | `string` |  |

```jsx
<div style={{maxWidth:280}}><Datepicker value={d} onChange={setD} /></div>
```


## Accessibility

**Built in**

- The trigger is a `<button>` with `aria-haspopup="dialog"` and `aria-expanded`.
- Focus state: on keyboard focus and while the calendar is open, the trigger gets the field focus look, a `#2A9AA1` teal border with the 2px white gap and 2px `#2A9AA1` ring. Month buttons and days show the same teal ring on keyboard focus.
- The selected day has `aria-pressed="true"`.
- Month navigation buttons are named "Previous month" and "Next month".

**You provide**

- Wrap in FormField so the date field has a label.
- Also accept typed dates for users who can't use the calendar.

**Keyboard**

- Tab to the field and the month buttons; Enter activates.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Datepicker/Datepicker.d.ts`. Source: `components/src/components/forms/Datepicker.jsx`.
