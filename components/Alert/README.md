Alert — inline contextual message matching the Figma Alert component set (Design System 2.0, node 3896:7102): Light/Dark × Primary/Secondary × Info/Warning/Error/Success × Desktop/Mobile.

**You provide:** nothing required; every prop is optional. Content is never defaulted — pass the heading, description, action and link destination you need.

| Prop | Type | Notes |
| --- | --- | --- |
| `theme` | `"light" \| "dark"` | Default `"light"`. |
| `hierarchy` | `"primary" \| "secondary"` | Primary = soft tint; Secondary = neutral surface, colored icon. |
| `variant` | `"info" \| "warning" \| "error" \| "success"` | Info is blue. |
| `kind` | `"info" \| "success" \| "warning" \| "danger" \| "brand"` | Legacy alias: `danger` → Error, `brand` → Info. |
| `breakpoint` | `"desktop" \| "mobile" \| "auto"` | Default `"auto"`: Mobile metrics below 576px. |
| `title` | `React.ReactNode` | Heading (h5 desktop, h6 mobile). |
| `description` | `React.ReactNode` | Accepts inline formatting: bold lead-in, inline links (underlined, same color as the text). |
| `children` | `React.ReactNode` | Additional content slot: extra paragraphs, lists, links. Legacy: when `description` and `showAdditionalContent` are omitted, children are the description. |
| `actionLabel` / `actionHref` / `onAction` | | Separate action in the link-button style. With `actionHref` it renders as a link. |
| `primaryAction` / `secondaryAction` | `{ label, onClick, icon?, disabled? }` | Buttons under the text: both, either one, or none. They are design system `Button`s (size sm). With **both**, `primaryAction` is a **secondary** button and `secondaryAction` a **tertiary** button shown before it, so two buttons stay light inside the alert. With **one**, `primaryAction` is a primary button and `secondaryAction` a secondary button. Use these instead of `actionLabel` when the alert needs a decision, for example "Dismiss" and "View schedule". |
| `icon` | `React.ReactNode` | Override the alert-circle icon. |
| `onDismiss` / `dismissLabel` | | Close button; label defaults to "Dismiss". |
| `showHeading`, `showInfoIcon`, `showDescription`, `showAction`, `showCloseButton`, `showAdditionalContent` | `boolean` | Independent toggles. Each defaults to whether its content is provided (`showInfoIcon` defaults to true). |

## Tokens

| | Background | Border | Text and icon |
| --- | --- | --- | --- |
| Light Primary | 100 shade at 48% over `--ax-white` | 200 shade | 700 (blue) / 800 shade |
| Light Secondary | `--ax-white` | `--ax-gray-300` | Text `--ax-gray-900`; icon as Light Primary |
| Dark Primary | 800 shade at 32% over `--ax-gray-900` | 800 shade | 300 shade |
| Dark Secondary | `--ax-gray-900` | `--ax-gray-800` | Text `--ax-gray-100`; icon as Dark Primary |

Line heights (4px grid): heading 30px desktop / 24px mobile; description and additional content 1.5 (24px). The icon slot takes the first line's height (heading line height when a heading shows, otherwise 24px), so the icon centers on the first line in every combination.

Action: `--ax-gray-700` (light) or `--ax-gray-100` (dark), Roboto semibold 14px. Close X: `--ax-icon-close` (light), white (dark). Shadow: `--ax-shadow-xs`. All text passes WCAG AA (lowest 6.06:1, Dark Primary Error); the light X passes 3:1 on every tint (lowest 3.01:1).

## Inline notice

Turn off the heading and action, keep the description, and put the bold lead-in, message and inline link in one paragraph. For a separate action, use `actionLabel`. Use the slot for extra paragraphs, lists or links.

```jsx
<div className="col" style={{maxWidth:720}}>
  <Alert variant="info" title="Scheduled maintenance" description="Some features may be temporarily unavailable during maintenance. Check the schedule to plan ahead." actionLabel="View schedule" onDismiss={()=>{}} />
  <Alert theme="dark" hierarchy="secondary" variant="warning" title="Session expiring soon" description="Save your work before your session ends, or stay signed in to keep working." actionLabel="Stay signed in" onDismiss={()=>{}} />
  <Alert variant="error" showHeading={false} showAction={false} description={<><strong>Changes couldn't be saved:</strong> Your changes haven't been saved. Try again.</>} />
  <Alert variant="success" title="Changes saved" description="Your changes are saved and ready to review." showAdditionalContent>
    <ul><li>Extra details go in the slot.</li></ul>
  </Alert>
</div>
```


## Accessibility

**Built in**

- `role="alert"` for error and warning, `role="status"` for info and success.
- Icons are `aria-hidden`; the close button is named by `dismissLabel` (default "Dismiss").
- All text is at least 4.5:1 in every theme and hierarchy; links in the description are underlined.

**You provide**

- A real `actionHref` when the action navigates; otherwise use `onAction`.
- Button labels that make sense on their own, such as "Try again" rather than "OK". Buttons get the standard teal focus ring.
- Don't rely on color alone: keep the heading or a bold lead-in that says what happened.

**Keyboard**

- Tab reaches the action, the secondary and primary buttons, and the close button. Enter or Space activates them.

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Alert/Alert.d.ts`. Source: `components/src/components/feedback/Alert.jsx`.
