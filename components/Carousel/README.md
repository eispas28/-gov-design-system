Carousel — slide deck with prev/next and dot indicators.

**You provide:** `slides`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `slides` (required) | `React.ReactNode[]` |  |
| `height` | `number` |  |
| `auto` | `number` | Autoplay interval in ms (0 = off). |
| `dark` | `boolean` |  |

```jsx
<div style={{maxWidth:520}}><Carousel height={200} slides={[
  <div className="slide">Step 1 · Upload documents</div>,
  <div className="slide">Step 2 · Add recipients</div>,
  <div className="slide">Step 3 · Pay and submit</div>]} /></div>
```

Types: `components/Carousel/Carousel.d.ts`. Source: `components/src/components/data-display/Carousel.jsx`.
