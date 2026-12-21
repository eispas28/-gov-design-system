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

- Month navigation buttons are named "Previous month" and "Next month".

**You provide**

- Wrap in FormField so the date field has a label.
- Also accept typed dates for users who can't use the calendar.

**Keyboard**

- Tab to the field and the month buttons; Enter activates.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Datepicker/Datepicker.d.ts`. Source: `components/src/components/forms/Datepicker.jsx`.
