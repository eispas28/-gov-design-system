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


## Accessibility

**Built in**

- Dots are `<button>`s named "Go to slide N" with `aria-current` on the active slide.
- Each dot has a 24×24 hit area (WCAG 2.5.8).

**You provide**

- Alt text for slide images.
- Don't auto-advance slides without a pause control.

**Keyboard**

- Tab to the dots; Enter or Space picks a slide.

Types: `components/Carousel/Carousel.d.ts`. Source: `components/src/components/data-display/Carousel.jsx`.
