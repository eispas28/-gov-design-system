FeaturedIcon — colored icon container (empty states, tiles, alerts).

**You provide:** `icon`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `icon` (required) | `React.ReactNode` |  |
| `color` | `"brand" \| "gray" \| "success" \| "warning" \| "danger" \| "info"` |  |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` |  |
| `styleVariant` | `"light" \| "outline" \| "solid"` | "light" soft fill, "outline", or "solid". |
| `square` | `boolean` |  |

```jsx
<div className="row">
  <FeaturedIcon icon={I("file-earmark-check")} />
  <FeaturedIcon icon={I("check-circle")} color="success" size="lg" />
  <FeaturedIcon icon={I("exclamation-triangle")} color="warning" styleVariant="outline" />
  <FeaturedIcon icon={I("x-circle")} color="danger" styleVariant="solid" square />
</div>
```

Family guidelines and related components: `components/Divider/README.md`.
Types: `components/FeaturedIcon/FeaturedIcon.d.ts`. Source: `components/src/components/layout/FeaturedIcon.jsx`.
