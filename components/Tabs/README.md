Tabs — horizontal tab bar in the six Figma types (underline, button brand, button gray, button white, button minimal, button border), sm and md, optional full width. Breadcrumb and Pagination have their own cards.

```jsx
<Tabs variant="underline" value={tab} onChange={setTab}
  tabs={[{label:"Overview"},{label:"Documents",badge:3},{label:"History"}]} />
<Tabs variant="pill" value={tab} onChange={setTab} tabs={[{label:"All"},{label:"Mine"}]} />

<Breadcrumb items={[{label:"Orders",href:"#"},{label:"AX-10293",href:"#"},{label:"Documents"}]} />

<Pagination page={3} total={12} onChange={setPage} />
```

## Accessibility

**Built in**

- `role="tablist"` / `role="tab"` with `aria-selected`; only the selected tab is in the Tab order.
- Icon-only tabs take their label as `aria-label`; visible focus ring.
- Selected tab is shown by more than color: underline bar `#087990` (5.06:1) or, for button styles, a `#E9ECEF` fill with **bold** text (like ButtonGroup), so it is not colour-only. Text is `#495057` (8.18:1); when selected it turns bold, teal `#064B50` on the underline style and `#212529` on button styles.

**You provide**

- Link each tab to its panel (`aria-controls` / `role="tabpanel"`) in your page.

**Keyboard**

- Tab into the tab list; ArrowLeft/ArrowRight, Home and End move and select.
