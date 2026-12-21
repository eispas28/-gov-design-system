RadioGroup — a set of Radio options sharing one name, laid out in a row or column.

**You provide:** `name`, `options`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `name` (required) | `string` |  |
| `value` | `string` |  |
| `options` (required) | `(RadioOption \| string)[]` |  |
| `onChange` | `(value: string) => void` |  |
| `direction` | `"row" \| "column"` |  |

```jsx
<RadioGroup name="delivery" direction="row" value={v} onChange={setV} options={[{label:"Mail",value:"mail"},{label:"Pickup",value:"pickup"},{label:"e-Apostille",value:"e"}]} />
```


## Accessibility

**Built in**

- Same as Radio.

**You provide**

- A group label.

**Keyboard**

- Tab into the group; arrow keys move and select.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/Radio/Radio.d.ts`. Source: `components/src/components/forms/Radio.jsx`.
