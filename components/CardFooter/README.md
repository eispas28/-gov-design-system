CardFooter — the action row at the bottom of a Card.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `children` | `React.ReactNode` |  |

```jsx
<div style={{maxWidth:460}}><Card><CardFooter><Button variant="secondary">Back</Button><Button>Continue</Button></CardFooter></Card></div>
```


## Accessibility

**Built in**

- Plain container for actions.

**You provide**

- Buttons with clear labels.

**Keyboard**

- Tab reaches the buttons inside.

Family guidelines and related components: `components/Card/README.md`.
Types: `components/Card/Card.d.ts`. Source: `components/src/components/data-display/Card.jsx`.
