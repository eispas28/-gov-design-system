Skeleton — shimmering loading placeholder.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `variant` | `"text" \| "rect" \| "circle"` |  |
| `width` | `number \| string` |  |
| `height` | `number \| string` |  |
| `radius` | `number \| string` |  |

```jsx
<div className="row" style={{alignItems:"flex-start"}}>
  <Skeleton variant="circle" width={40} height={40} />
  <div className="col" style={{gap:8,flex:1,maxWidth:320}}><Skeleton width="60%" /><Skeleton width="90%" /><Skeleton variant="rect" height={48} /></div>
</div>
```


## Accessibility

**Built in**

- Decorative: `aria-hidden`.

**You provide**

- Announce loading elsewhere (a Spinner or `aria-busy` on the region).

**Keyboard**

- Not focusable.

Types: `components/Skeleton/Skeleton.d.ts`. Source: `components/src/components/data-display/Skeleton.jsx`.
