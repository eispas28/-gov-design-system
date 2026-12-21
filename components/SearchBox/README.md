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

- Native input named by `label` (default "Search"); the clear button is named "Clear search"; icons are `aria-hidden`.
- Keyboard focus draws the blue ring around the whole box (not inside it).

**You provide**

- A specific `label` ("Search orders") when there is no visible label.

**Keyboard**

- Tab to the field and the clear button.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/SearchBox/SearchBox.d.ts`. Source: `components/src/components/forms/SearchBox.jsx`.
