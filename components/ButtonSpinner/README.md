ButtonSpinner — the Buttons.fig "Button loading icon": a 20px (sm) or 24px (md) spinner drawn in currentColor.

**You provide:** nothing required; every prop is optional.

```jsx
<div className="row" style={{color:"var(--ax-sea-depths)",gap:24}}><ButtonSpinner size={20} /><ButtonSpinner size={24} /></div>
```


## Accessibility

**Built in**

- Decorative spinner inside a loading Button, which sets `aria-busy`.

**You provide**

- Nothing extra when used through `Button loading`.

**Keyboard**

- Not focusable.

Family guidelines and related components: `components/Button/README.md`.
Types: `components/None/None.d.ts`. Source: `components/src/components/buttons/Button.jsx`.
