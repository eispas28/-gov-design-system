Alert — inline contextual message matching the Figma Alert component set (Design System 2.0, node 3896:7102): Light/Dark × Primary/Secondary × Info/Warning/Error/Success × Desktop/Mobile, plus four layouts (stacked, inline, compact, banner).

**You provide:** nothing required; every prop is optional. Content is never defaulted — pass the heading, description, action and link destination you need.

| Prop | Type | Notes |
| --- | --- | --- |
| `theme` | `"light" \| "dark"` | Default `"light"`. |
| `hierarchy` | `"primary" \| "secondary"` | Primary = soft tint; Secondary = neutral surface, colored icon. |
| `variant` | `"info" \| "warning" \| "error" \| "success"` | Info is blue. |
| `kind` | `"info" \| "success" \| "warning" \| "danger" \| "brand"` | Legacy alias: `danger` → Error, `brand` → Info. |
| `layout` | `"stacked" \| "inline"` | Default `"stacked"`: buttons under the text. `"inline"`: buttons beside the text on desktop, under it on mobile. |
| `compact` | `boolean` | One row: title, description and link run together; smaller padding. |
| `banner` | `boolean` | Full-width page banner: square corners, bottom border only, no shadow. |
| `bannerMaxWidth` | `number \| string` | With `banner`: keeps the content in line with the page column, for example `1200`. |
| `footer` | `React.ReactNode` | Lighter strip along the bottom for supporting details such as dates, deadlines or references. Use `ax-alert__footer-item` for an icon + text pair and `ax-alert__footer-sep` for a divider. |
| `breakpoint` | `"desktop" \| "mobile" \| "auto"` | Default `"auto"`: Mobile metrics below 576px. |
| `title` | `React.ReactNode` | Heading (h5 desktop, h6 mobile). |
| `description` | `React.ReactNode` | Any content: text, bold lead-in, inline links (underlined, same color as the text), paragraphs and lists. |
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

## Usage notes: keep alerts flexible

An alert is one component that adapts to the message. Don't make a new alert for each screen; combine its options instead. Every part turns on or off on its own, every layout works in every color, and every combination works in light and dark, desktop and mobile.

**1. Pick the color by meaning**

| Color | Use for | Example |
| --- | --- | --- |
| Info (blue) | Neutral news the user should know | Scheduled maintenance |
| Success (green) | Something finished as expected | Changes saved |
| Warning (yellow) | Something needs attention soon | Session expiring |
| Error (red) | Something failed or blocks the user | Payment failed |

Error and warning are announced right away (`role="alert"`); the others are announced politely (`role="status"`).

**2. Pick the emphasis**

- `hierarchy="primary"` (tinted) for messages that should stand out.
- `hierarchy="secondary"` (white or dark surface, colored icon) for calmer messages, or when several alerts show at once.
- `theme="dark"` on dark surfaces.

**3. Pick the layout by where the alert sits**

| Layout | Props | Use when |
| --- | --- | --- |
| Stacked (default) | none | The message has a heading, a longer description or extra content. |
| Buttons beside the text | `layout="inline"` | Short message with one or two buttons; saves height on wide screens. Buttons move under the text on mobile. |
| Compact one line | `compact` | Short message inside a card, form or table; title, description and link on one row. |
| Full-width page banner | `banner` (+ `bannerMaxWidth`) | Site-wide or page-wide messages at the top of the page, edge to edge. Pair with `layout="inline"` for a button on the right. |

**4. Add only the parts the message needs**

- **Heading** (`title`): say what happened in a few words. Leave it out for one-line notices and use a bold lead-in instead.
- **Description**: any content, including inline links, paragraphs and lists.
- **Extra content** (`children`): extra details, lists or links.
- **Link action** (`actionLabel` + `actionHref` or `onAction`): when the user may want to go somewhere, but doesn't have to decide.
- **Buttons** (`primaryAction`, `secondaryAction`): when the user needs to decide. One button is primary (or secondary); two buttons are secondary + tertiary.
- **Footer** (`footer`): supporting details that aren't the main message, such as when a file will be deleted or a reference number. Keep it to one line on desktop; it wraps on mobile.
- **Close** (`onDismiss`): when the user can dismiss the message. Leave it off for errors that must be fixed.
- **Icon** (`showInfoIcon`, `icon`): on by default; replace it only with a design system icon.

**5. Keep it readable**

- One alert per message. Don't stack more than two alerts in one place; combine related messages into one alert with a list.
- Keep the heading short and the description to one or two sentences. Put longer details behind a link.
- Never rely on color alone: the heading or bold lead-in should say what happened.
- Use `breakpoint="auto"` (the default) so the alert switches to mobile spacing below 576px.

```jsx
<div className="col" style={{maxWidth:720}}>
  <Alert variant="success" layout="inline" title="Your e-Apostille is ready" description="Download it and store it securely." primaryAction={{label:"Download Apostille"}} />
  <Alert variant="info" compact title="Scheduled maintenance" description="Some features may be unavailable tonight." actionLabel="View schedule" onDismiss={()=>{}} />
  <Alert variant="success" layout="inline" title="Your e-Apostille is ready" description={<><strong>Adobe Digital Signature Verification Notice:</strong> This document is encrypted and digitally signed. <a href="#">Download Adobe Reader</a></>} primaryAction={{label:"Download Apostille"}} footer={<><strong>File will be deleted:</strong><span className="ax-alert__footer-item"><strong>48 hours</strong> after all the recipients have downloaded</span><span className="ax-alert__footer-sep" aria-hidden="true" /><span className="ax-alert__footer-item"><strong>60 days</strong> from issue date</span></>} />
  <Alert variant="warning" banner layout="inline" title="Session expiring soon" description="Save your work before your session ends." primaryAction={{label:"Stay signed in"}} onDismiss={()=>{}} />
</div>
```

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
- In the footer, mark divider spans `aria-hidden`; the footer is read after the message.

**Keyboard**

- Tab reaches the action, the secondary and primary buttons, and the close button. Enter or Space activates them.

Family guidelines and related components: `components/Badge/README.md`.
Types: `components/Alert/Alert.d.ts`. Source: `components/src/components/feedback/Alert.jsx`.
