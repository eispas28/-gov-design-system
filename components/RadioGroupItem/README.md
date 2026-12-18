RadioGroupItem — selectable card row: radio/checkbox/icon/card/payment/avatar.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `type` | `"radio" \| "checkbox" \| "icon" \| "card" \| "payment" \| "avatar"` |  |
| `size` | `"sm" \| "md"` |  |
| `selected` | `boolean` |  |
| `disabled` | `boolean` |  |
| `focused` | `boolean` | Renders the 4px focus ring (static state for specimens). |
| `title` | `React.ReactNode` |  |
| `subtext` | `React.ReactNode` | Inline secondary text next to the title, e.g. "$10/month". |
| `supportingText` | `React.ReactNode` |  |
| `icon` | `React.ReactNode` | Glyph inside the featured-icon square (type "icon" / "card"). |
| `avatarSrc` | `string` | Image URL for type "avatar". |
| `paymentIcon` | `React.ReactNode` | Short brand label inside the card chip for type "payment", e.g. "VISA". |
| `badge` | `React.ReactNode` | Badge node shown at the right of the card body (type "card"). |
| `price` | `React.ReactNode` |  |
| `period` | `React.ReactNode` |  |
| `actions` | `React.ReactNode` | Action links row (type "payment"). |
| `name` | `string` |  |
| `value` | `string` |  |
| `onSelect` | `(value?: string) => void` |  |

```jsx
<div className="col" style={{maxWidth:420}}>
  <RadioGroupItem type="radio" title="Standard" subtext="3–5 days" supportingText="Processed in order received." selected value="std" />
  <RadioGroupItem type="icon" icon={I("lightning-charge")} title="Expedited" subtext="1–2 days" supportingText="Additional fee applies." value="exp" />
</div>
```

Family guidelines and related components: `components/Input/README.md`.
Types: `components/RadioGroupItem/RadioGroupItem.d.ts`. Source: `components/src/components/forms/RadioGroupItem.jsx`.
