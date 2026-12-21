ApostilleXpress brand logos. Three lockups — `mark` (AX monogram in a rounded square), `wordmark` (ApostilleXpress), `gov` (@Gov flag lockup) — each in four tones (color, dark, white, light). Color tone uses the teal gradient (#00B0BE → #0D5257).

```jsx
<Logo kind="wordmark" tone="color" height={28} basePath="../../assets/logos" />
<Logo kind="mark" tone="color" height={40} />
<Logo kind="wordmark" tone="white" /> {/* on dark/teal backgrounds */}
```

Set `basePath` to point at the `assets/logos` folder relative to your page. Clear space: keep at least the height of the "A" around the wordmark. Never recolor or stretch the marks — use the supplied tones.

## Accessibility

**Built in**

- `<img>` with `alt` ("ApostilleXpress").

**You provide**

- Wrap in a link to home with the same name if it navigates.

**Keyboard**

- Not focusable unless linked.
