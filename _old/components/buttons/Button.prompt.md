Action buttons for ApostilleXpress — teal primary plus secondary, outline, tertiary, link and danger variants in three sizes.

```jsx
<Button variant="primary" size="md">Submit order</Button>
<Button variant="secondary" leadingIcon={<i className="bi bi-download" />}>Export</Button>
<Button variant="outline">Save draft</Button>
<Button variant="danger">Cancel order</Button>
<IconButton icon={<i className="bi bi-three-dots" />} label="More" />
<ButtonGroup items={[{label:"List"},{label:"Grid"}]} value="List" onChange={fn} />
```

Variants: `primary` (sea-depths teal), `secondary` (white + border), `outline`, `tertiary` (ghost), `link`, `danger`. Sizes `sm | md | lg`. Use `iconOnly` or `<IconButton>` for square icon buttons; `fullWidth` to stretch.
