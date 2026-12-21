Accordion — stacked expandable panels.

**You provide:** `items`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `items` (required) | `AccordionItem[]` |  |
| `defaultOpen` | `number[]` |  |
| `multiple` | `boolean` |  |

```jsx
<div style={{maxWidth:520}}><Accordion items={[
  {title:"What is an apostille?",content:"A certificate that authenticates a public document for use in another Hague Convention country."},
  {title:"How long does processing take?",content:"Most orders are processed within 3–5 business days."},
  {title:"Can I cancel an order?",content:"Orders can be cancelled until they are In Process."}]} /></div>
```


## Accessibility

**Built in**

- Each header is a `<button>` with `aria-expanded`.
- Chevron icon is `aria-hidden`.

**You provide**

- Short, unique header text: it is the button's name.

**Keyboard**

- Tab to a header; Enter or Space opens or closes it.

Types: `components/Accordion/Accordion.d.ts`. Source: `components/src/components/data-display/Accordion.jsx`.
