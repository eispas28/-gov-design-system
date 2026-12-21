Action buttons for ApostilleXpress — teal primary plus secondary, outline, tertiary, link and danger variants in three sizes.

```jsx
<Button variant="primary" size="md">Submit order</Button>
<Button variant="secondary" leadingIcon={<i className="bi bi-download" />}>Export</Button>
<Button variant="outline">Save draft</Button>
<Button variant="danger">Cancel order</Button>
<IconButton icon={<i className="bi bi-three-dots" />} label="More" />
<ButtonGroup items={[{label:"Edit",onClick:edit},{label:"Duplicate",onClick:dup}]} />
```

Variants (Buttons.fig): `primary` (sea-depths teal), `secondary` (white, `#848B92` border), `tertiary` (ghost), `link`, `link-gray`; add `destructive` for the red set. States: default, hover, focused (2px white gap + 2px `#087990` ring), disabled, loading. Legacy, kept for existing screens and not in Buttons.fig: `outline` and the solid `danger` variant; use `secondary` and `destructive` for new work. Sizes `sm | md | lg`. Use `iconOnly` or `<IconButton>` for square icon buttons; `fullWidth` to stretch.

This card is the single place for buttons: the preview shows every hierarchy × state, sizes, icon-only, the danger set, legacy variants, and the related UtilityButton, CloseButton, ButtonGroup and Dropdown.

## Accessibility

**Built in**

- Native `<button>`; disabled buttons use `disabled`.
- Loading sets `aria-busy="true"`; icons are `aria-hidden`.
- Keyboard focus shows a 2px white gap + 2px `#087990` ring (5.06:1).

**You provide**

- `aria-label` on icon-only buttons (`iconOnly`).
- Labels that say the action ("Download receipt", not "Click here").

**Keyboard**

- Tab to focus; Enter or Space activates.
