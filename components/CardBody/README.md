CardBody — the padded content area of a Card.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `children` | `React.ReactNode` |  |
| `padding` | `string` |  |

```jsx
<div style={{maxWidth:460}}><Card><CardBody>Please process an apostille for the attached birth certificate.</CardBody></Card></div>
```


## Accessibility

**Built in**

- Plain container.

**You provide**

- Semantic content (headings, lists, paragraphs).

**Keyboard**

- Not focusable.

Family guidelines and related components: `components/Card/README.md`.
Types: `components/Card/Card.d.ts`. Source: `components/src/components/data-display/Card.jsx`.
