SearchBox — search field with a live results dropdown.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `value` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `onSelect` | `(result: SearchResult) => void` |  |
| `results` | `SearchResult[]` |  |
| `placeholder` | `string` |  |
| `loading` | `boolean` |  |
| `width` | `number` |  |

```jsx
<SearchBox value={q} onChange={setQ} results={q?[{label:"#307-600",meta:"Birth certificate",icon:I("file-earmark")},{label:"#307-601",meta:"Diploma",icon:I("file-earmark")}]:[]} placeholder="Search orders" />
```


## Accessibility

**Built in**

- Native input; the clear button is named "Clear"; icons are `aria-hidden`.

**You provide**

- `aria-label` ("Search orders") when there is no visible label.

**Keyboard**

- Tab to the field and the clear button.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/SearchBox/SearchBox.d.ts`. Source: `components/src/components/forms/SearchBox.jsx`.
