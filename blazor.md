# Using the design system in Blazor

The components in this design system are written in React, so the `.jsx` files can't be used directly in a Blazor app. Everything else carries over: the tokens, the CSS, the look of each component, and its accessibility rules. Blazor developers rebuild each component as a `.razor` component that matches the preview and the README.

## What carries over

| Part | File | In Blazor |
| --- | --- | --- |
| Design tokens (colors, spacing, radius, shadows, focus ring) | `tokens.css` | Link it once in `App.razor` / `_Host.cshtml`. Use the CSS variables, for example `var(--ax-focus-ring)`, never the hex values. |
| Component CSS (focus rules, hover states, table and pagination styles) | `components/bundle.css` | Link it after `tokens.css`. The class names (`ax-btn-group`, `ax-page-item`, `ax-table` …) can be reused in your `.razor` markup. |
| Look and behaviour | `components/<Name>/preview.html` + `README.md` | The preview is the visual spec; the README lists sizes, states and colors. |
| Accessibility | `accessibility.md` + each README's **Accessibility** section | Copy the roles, `aria-*` attributes and keyboard behaviour exactly. |
| Fonts | `fonts/` | Roboto and Roboto Condensed. |
| Icons and logos | `assets/` | SVG files. |

```html
<!-- App.razor (or _Host.cshtml) -->
<link rel="stylesheet" href="design-system/tokens.css" />
<link rel="stylesheet" href="design-system/components/bundle.css" />
```

Rules for every component:

- Focus ring for every control: `box-shadow: var(--ax-focus-ring)` (2px white + 2px teal `#2A9AA1`). Buttons use `#087990`.
- Use `:focus-visible` for focus styles so mouse clicks don't show the ring.
- Text 4.5:1, borders and icons that identify a control 3:1, targets at least 24×24px.
- Every control has a visible label or an `aria-label`. Decorative icons get `aria-hidden="true"`.
- Bind keyboard events with `@onkeydown` and call `preventDefault` for arrow keys only (`@onkeydown:preventDefault` bound to a flag).
- Move focus with `ElementReference.FocusAsync()` (menus, dialogs, roving tab index).

## Component mapping

| Design system | Blazor element | Key attributes and keyboard |
| --- | --- | --- |
| Button | `<button type="button">` | Visible text, or `aria-label` when icon-only. Enter / Space. |
| ButtonGroup (select mode) | `<div role="radiogroup" aria-label="…">` with a `<button role="radio" aria-checked>` per item | One Tab stop (`tabindex="0"` on the active item, `-1` on the others). ArrowLeft/Right move and select, Home/End. Active item: `#E9ECEF` fill + bold `#212529`. |
| Tabs | `<div role="tablist">`, `<button role="tab" aria-selected aria-controls>`, `<div role="tabpanel" aria-labelledby>` | Roving tabindex; ArrowLeft/Right, Home/End move and select. |
| Table | `<table>`, `<caption>`, `<th scope="col">` | Sortable header: `<button>` inside `<th aria-sort="ascending/descending/none">`. Wrap in `<div role="region" aria-label tabindex="0">` for horizontal scroll. Row checkboxes: `aria-label="Select {row}"`. |
| Pagination | `<nav aria-label="Pagination">` with `<button>`s | Current page `aria-current="page"`; arrows named "First / Previous / Next / Last page". |
| Breadcrumb | `<nav aria-label="Breadcrumb"><ol>` | Last item `aria-current="page"`; separators `aria-hidden`. |
| Input / Textarea | `<InputText>` / `<InputTextArea>` (or `<input>` / `<textarea>`) | `<label for>` tied to `id`; hint and error linked with `aria-describedby`; `aria-invalid` when invalid. |
| FormField | `<label>` + control + hint `<p id>` + error `<p id role="alert">` | Required: `aria-required="true"`, asterisk `aria-hidden`. |
| Select | `<InputSelect>` / `<select>` | Label as above; chevron `aria-hidden`. |
| Checkbox / Radio / Switch | `<InputCheckbox>` / `<InputRadioGroup>` / `<input type="checkbox" role="switch">` | Native inputs; label around or `for`. |
| NumberStepper | `<input type="text" inputmode="numeric" role="spinbutton">` between two `<button>`s | `aria-valuenow/min/max`; buttons named "Decrease / Increase {label}", `tabindex="-1"`; ArrowUp/Down, PageUp/Down, Home/End. |
| SearchBox | `<input type="search">` in `<div role="search">` | `aria-label="Search orders"`; clear button "Clear search". |
| Dropdown / kebab menu | `<button aria-haspopup="menu" aria-expanded>` + `<div role="menu">` with `<button role="menuitem" tabindex="-1">` | Enter/Space/ArrowDown open and focus the first item; arrows, Home/End move; Escape closes and returns focus to the trigger. |
| Modal / Drawer | `<div role="dialog" aria-modal="true" aria-labelledby>` | Focus moves in on open, Tab is trapped inside, Escape closes, focus returns to the opener. |
| Alert | `<div role="alert">` (error, warning) or `role="status"` (info, success) | Close button `aria-label="Dismiss"`; buttons with clear labels. Full example below: **Example: Alert (flexible)**. |
| Toast | `role="alert"` (error, warning) / `role="status"` | Don't auto-hide errors. |
| Badge / Tag | `<span>` | Status in text, not color only; remove button `aria-label="Remove {name}"`. |
| Tooltip | `role="tooltip"` + `aria-describedby` on the trigger | Shows on hover and focus; Escape hides. |
| Stepper | `<ol>`; current step `aria-current="step"` | Completed steps show a check and text. |
| ProgressBar / Spinner | `role="progressbar"` with `aria-valuenow/min/max` / `role="status"` | Always a label ("Loading orders"). |
| FileUpload | `<div role="button" tabindex="0">` + hidden `<InputFile>` | Enter/Space opens the picker; hint via `aria-describedby`; remove buttons "Remove {file name}". |
| Datepicker | `<button>` trigger + grid of day `<button>`s | Field focus look; day buttons named with the full date. |

If your team uses a Blazor component library (for example Telerik or MudBlazor), use the matching component and restyle it with the tokens; the attributes and keyboard rules above still apply.

## Example: ButtonGroup (select mode)

```razor
@* ButtonGroup.razor *@
<div class="ax-btn-group" role="radiogroup" aria-label="@Label">
    @for (var i = 0; i < Items.Count; i++)
    {
        var item = Items[i];
        var active = item.Value == Value;
        <button type="button" role="radio" aria-checked="@(active ? "true" : "false")"
                tabindex="@(active ? 0 : -1)" disabled="@item.Disabled"
                class="ax-btn-group-item @(active ? "ax-btn-group-item--active" : "")"
                @ref="refs[i]" @onclick="() => Select(item)" @onkeydown="e => OnKey(e, i)">
            @item.Label
            @if (item.Badge is not null) { <span class="ax-count">@item.Badge</span> }
        </button>
    }
</div>

@code {
    [Parameter] public string Label { get; set; } = "";
    [Parameter] public string? Value { get; set; }
    [Parameter] public EventCallback<string> ValueChanged { get; set; }
    [Parameter] public List<Item> Items { get; set; } = new();
    public record Item(string Value, string Label, int? Badge = null, bool Disabled = false);

    private ElementReference[] refs = new ElementReference[20];

    private async Task Select(Item item) { if (!item.Disabled) await ValueChanged.InvokeAsync(item.Value); }

    private async Task OnKey(KeyboardEventArgs e, int i)
    {
        var enabled = Enumerable.Range(0, Items.Count).Where(k => !Items[k].Disabled).ToList();
        var pos = enabled.IndexOf(i);
        int? to = e.Key switch
        {
            "ArrowRight" or "ArrowDown" => enabled[(pos + 1) % enabled.Count],
            "ArrowLeft" or "ArrowUp" => enabled[(pos - 1 + enabled.Count) % enabled.Count],
            "Home" => enabled.First(),
            "End" => enabled.Last(),
            _ => null
        };
        if (to is int t) { await Select(Items[t]); await refs[t].FocusAsync(); }
    }
}
```

```css
/* match the design system */
.ax-btn-group { display: inline-flex; border: 1px solid #D5D7DA; border-radius: 8px; overflow: hidden; }
.ax-btn-group-item { min-height: 40px; padding: 8px 16px; border: 0; border-left: 1px solid #D5D7DA; background: #fff;
  font: 600 14px/20px var(--font-ax-font-base); color: #414651; cursor: pointer; }
.ax-btn-group-item:first-child { border-left: 0; }
.ax-btn-group-item:hover { background: #F8F9FA; color: #212529; }
.ax-btn-group-item--active { background: var(--ax-gray-200); color: #212529; font-weight: 700; }
.ax-btn-group-item:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--ax-focus-control); }
```

## Example: Alert (flexible)

One `Alert` component covers every message. Developers don't build a new alert per screen; they switch parts and layouts on with parameters. Each part renders only when it's filled in. The rules for when to use each option are in `components/Alert/README.md` → **Usage notes: keep alerts flexible**.

**Parameters**

| Parameter | Values | What it does |
| --- | --- | --- |
| `Variant` | `info`, `warning`, `error`, `success` | Color, picked by meaning. Error and warning use `role="alert"`, the others `role="status"`. |
| `Theme` | `light`, `dark` | Dark for dark surfaces. |
| `Hierarchy` | `primary`, `secondary` | Primary = tinted; secondary = white (or dark) surface with a colored icon. |
| `Layout` | `stacked`, `inline` | Inline puts the buttons beside the text from 576px up. |
| `Compact` | `bool` | One row: title, description and link run together. |
| `Banner` | `bool` | Full-width page banner: square corners, bottom border only. |
| `Title` | `string` | Heading. Leave empty for one-line notices. |
| `Description` | `RenderFragment` | Any content: text, bold lead-in, links, paragraphs, lists. |
| `ChildContent` | `RenderFragment` | Extra content under the description. |
| `ActionLabel` / `ActionHref` / `OnAction` | | Link-style action with an arrow. |
| `PrimaryLabel` / `OnPrimary` | | Main button. |
| `SecondaryLabel` / `OnSecondary` | | Other button, shown first. |
| `Footer` | `RenderFragment` | Lighter strip along the bottom for supporting details. |
| `OnDismiss` / `DismissLabel` | | Close button; label defaults to "Dismiss". |
| `Icon` | `RenderFragment` | Replaces the alert-circle icon (for example a check for success). |

**Button rule:** one button is primary (or secondary if only `SecondaryLabel` is set). Two buttons are **tertiary** (`SecondaryLabel`, first) + **secondary** (`PrimaryLabel`), so the alert stays light. Use your Blazor Button component (built from `components/Button/README.md`) at size sm.

```razor
@* Alert.razor *@
<div class="@Classes" role="@(Variant is "error" or "warning" ? "alert" : "status")"
     data-variant="@Variant" data-theme="@Theme" data-hierarchy="@Hierarchy">
    <div class="ax-alert__main">
        <span class="ax-alert__icon" aria-hidden="true">
            @if (Icon is not null) { @Icon } else {
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 8V13M12 16V16.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            }
        </span>

        <div class="ax-alert__body">
            @if (!string.IsNullOrEmpty(Title) || Description is not null)
            {
                <div class="ax-alert__text">
                    @if (!string.IsNullOrEmpty(Title)) { <p class="ax-alert__title">@Title</p> }
                    @if (Description is not null) { <div class="ax-alert__desc">@Description</div> }
                </div>
            }
            @if (ChildContent is not null) { <div class="ax-alert__extra">@ChildContent</div> }

            @if (PrimaryLabel is not null || SecondaryLabel is not null)
            {
                var two = PrimaryLabel is not null && SecondaryLabel is not null;
                <div class="ax-alert__buttons">
                    @if (SecondaryLabel is not null)
                    {
                        <Button Variant="@(two ? "tertiary" : "secondary")" Size="sm" OnClick="OnSecondary">@SecondaryLabel</Button>
                    }
                    @if (PrimaryLabel is not null)
                    {
                        <Button Variant="@(two ? "secondary" : "primary")" Size="sm" OnClick="OnPrimary">@PrimaryLabel</Button>
                    }
                </div>
            }

            @if (ActionLabel is not null)
            {
                <a class="ax-alert__action" href="@(ActionHref ?? "#")" @onclick="OnAction">
                    @ActionLabel <span aria-hidden="true">→</span>
                </a>
            }
        </div>

        @if (OnDismiss.HasDelegate)
        {
            <button type="button" class="ax-alert__close" aria-label="@DismissLabel" @onclick="OnDismiss">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M15 5L5 15M5 5L15 15" stroke="currentColor" stroke-width="1.67" stroke-linecap="round"/></svg>
            </button>
        }
    </div>

    @if (Footer is not null) { <div class="ax-alert__footer">@Footer</div> }
</div>

@code {
    [Parameter] public string Variant { get; set; } = "info";      // info | warning | error | success
    [Parameter] public string Theme { get; set; } = "light";       // light | dark
    [Parameter] public string Hierarchy { get; set; } = "primary"; // primary | secondary
    [Parameter] public string Layout { get; set; } = "stacked";    // stacked | inline
    [Parameter] public bool Compact { get; set; }
    [Parameter] public bool Banner { get; set; }
    [Parameter] public string? Title { get; set; }
    [Parameter] public RenderFragment? Description { get; set; }
    [Parameter] public RenderFragment? ChildContent { get; set; }
    [Parameter] public RenderFragment? Icon { get; set; }
    [Parameter] public string? ActionLabel { get; set; }
    [Parameter] public string? ActionHref { get; set; }
    [Parameter] public EventCallback OnAction { get; set; }
    [Parameter] public string? PrimaryLabel { get; set; }
    [Parameter] public EventCallback OnPrimary { get; set; }
    [Parameter] public string? SecondaryLabel { get; set; }
    [Parameter] public EventCallback OnSecondary { get; set; }
    [Parameter] public RenderFragment? Footer { get; set; }
    [Parameter] public EventCallback OnDismiss { get; set; }
    [Parameter] public string DismissLabel { get; set; } = "Dismiss";

    private string Classes => string.Join(" ", new[] {
        "ax-alert",
        Layout == "inline" ? "ax-alert--inline" : null,
        Compact ? "ax-alert--compact" : null,
        Banner ? "ax-alert--banner" : null,
    }.Where(c => c is not null));
}
```

```css
/* alert.css — link after tokens.css and bundle.css. Colors are the design system tokens. */
.ax-alert { --a-tint: var(--ax-blue-100); --a-bd: var(--ax-blue-200); --a-fg: var(--ax-blue-700);
  --a-base-d: var(--ax-blue-800); --a-fg-d: var(--ax-blue-300);
  --a-pad: 24px; --a-gap: 16px; --a-h: 20px; --a-hlh: 30px;
  width: 100%; box-sizing: border-box; overflow: hidden; font-family: var(--font-ax-font-base);
  border-radius: var(--ax-radius-xl); box-shadow: var(--ax-shadow-xs); }
.ax-alert[data-variant=warning] { --a-tint: var(--ax-yellow-100); --a-bd: var(--ax-yellow-200); --a-fg: var(--ax-yellow-800); --a-base-d: var(--ax-yellow-800); --a-fg-d: var(--ax-yellow-300); }
.ax-alert[data-variant=error]   { --a-tint: var(--ax-red-100);    --a-bd: var(--ax-red-200);    --a-fg: var(--ax-red-800);    --a-base-d: var(--ax-red-800);    --a-fg-d: var(--ax-red-300); }
.ax-alert[data-variant=success] { --a-tint: var(--ax-green-100);  --a-bd: var(--ax-green-200);  --a-fg: var(--ax-green-800);  --a-base-d: var(--ax-green-800);  --a-fg-d: var(--ax-green-300); }

/* Light primary: 100 shade at 48% on white; Light secondary: white + gray border */
.ax-alert { background: color-mix(in srgb, var(--a-tint) 48%, #fff); border: 1px solid var(--a-bd); color: var(--a-fg); }
.ax-alert[data-hierarchy=secondary] { background: #fff; border-color: var(--ax-gray-300); color: var(--ax-gray-900); }
/* Dark primary: 800 shade at 32% on gray-900; Dark secondary: gray-900 */
.ax-alert[data-theme=dark] { background: color-mix(in srgb, var(--a-base-d) 32%, var(--ax-gray-900)); border-color: var(--a-base-d); color: var(--a-fg-d); }
.ax-alert[data-theme=dark][data-hierarchy=secondary] { background: var(--ax-gray-900); border-color: var(--ax-gray-800); color: var(--ax-gray-100); }

.ax-alert__main { display: flex; align-items: flex-start; gap: var(--a-gap); padding: var(--a-pad); }
.ax-alert__icon { width: 24px; height: var(--a-hlh); flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; color: var(--a-fg); }
.ax-alert[data-theme=dark] .ax-alert__icon { color: var(--a-fg-d); }
.ax-alert__body { flex: 1 0 0; min-width: 1px; display: flex; flex-direction: column; gap: 16px; align-items: flex-start; }
.ax-alert__text { display: flex; flex-direction: column; gap: 8px; width: 100%; overflow-wrap: anywhere; }
.ax-alert__title { margin: 0; font: var(--ax-fw-semibold) var(--a-h)/var(--a-hlh) var(--font-ax-font-heading); }
.ax-alert__desc, .ax-alert__extra { font-size: var(--ax-text-md); line-height: 1.5; width: 100%; }
.ax-alert__desc p, .ax-alert__extra p { margin: 0; }
.ax-alert__desc ul, .ax-alert__desc ol, .ax-alert__extra ul, .ax-alert__extra ol { margin: 0; padding-left: 1.25rem; }
.ax-alert a { color: inherit; text-decoration: underline; }
.ax-alert__buttons { display: flex; flex-wrap: wrap; gap: 12px; }
.ax-alert__action { display: inline-flex; gap: 4px; font: 600 14px var(--font-ax-font-base); color: var(--ax-gray-700) !important; text-decoration: none !important; }
.ax-alert[data-theme=dark] .ax-alert__action { color: var(--ax-gray-100) !important; }
.ax-alert__close { width: 32px; height: 32px; margin: -8px -12px 0 0; border: 0; border-radius: 6px; background: transparent; color: var(--ax-icon-close); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.ax-alert[data-theme=dark] .ax-alert__close { color: #fff; }
.ax-alert__close:focus-visible { outline: none; box-shadow: var(--ax-focus-ring); }
/* Tertiary button on a dark alert: white text */
.ax-alert[data-theme=dark] .ax-btn--tertiary:not(:disabled) { color: #fff !important; background: transparent !important; }

/* Mobile (below 576px) */
@media (max-width: 575.98px) { .ax-alert { --a-pad: 16px; --a-gap: 8px; --a-h: 16px; --a-hlh: 24px; } }

/* Layout: inline — buttons beside the text from 576px */
@media (min-width: 576px) {
  .ax-alert--inline .ax-alert__body { flex-direction: row; flex-wrap: wrap; align-items: center; column-gap: 24px; }
  .ax-alert--inline .ax-alert__text { flex: 1 1 280px; width: auto; }
  .ax-alert--inline .ax-alert__extra { order: 10; flex-basis: 100%; }
}
/* Compact — one row */
.ax-alert--compact { --a-pad: 12px 16px; --a-gap: 12px; --a-h: 16px; --a-hlh: 24px; }
.ax-alert--compact .ax-alert__body { flex-direction: row; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
.ax-alert--compact .ax-alert__text { flex: 1 1 240px; flex-direction: row; flex-wrap: wrap; align-items: baseline; column-gap: 8px; row-gap: 0; width: auto; }
.ax-alert--compact .ax-alert__close { margin: -4px -8px -4px 0; }
/* Banner — full width, top of page */
.ax-alert--banner { border-radius: 0; border-width: 0 0 1px; box-shadow: none; }

/* Footer strip: lighter tint of the alert color, border above */
.ax-alert__footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 12px 24px;
  font-size: var(--ax-text-sm); line-height: 20px; color: var(--ax-gray-900);
  border-top: 1px solid var(--a-bd); background: color-mix(in srgb, var(--a-tint) 20%, #fff); }
.ax-alert[data-hierarchy=secondary] .ax-alert__footer { background: var(--ax-gray-100); border-top-color: var(--ax-gray-300); }
.ax-alert[data-theme=dark] .ax-alert__footer { color: var(--ax-gray-100); border-top-color: var(--a-base-d); background: color-mix(in srgb, var(--a-base-d) 16%, var(--ax-gray-900)); }
.ax-alert[data-theme=dark][data-hierarchy=secondary] .ax-alert__footer { background: color-mix(in srgb, var(--ax-gray-800) 40%, var(--ax-gray-900)); border-top-color: var(--ax-gray-800); }
@media (max-width: 575.98px) { .ax-alert__footer { padding: 12px 16px; } }
.ax-alert__footer strong { font-weight: 600; }
.ax-alert__footer-item { display: inline-flex; align-items: center; gap: 6px; }
.ax-alert__footer-sep { width: 1px; height: 16px; background: currentColor; opacity: .4; }
```

**Examples**

```razor
@* e-Apostille ready: button beside the text, footer strip *@
<Alert Variant="success" Layout="inline" Title="Your e-Apostille is ready"
       PrimaryLabel="Download Apostille" OnPrimary="Download">
    <Icon><i class="bi bi-check-circle-fill" aria-hidden="true"></i></Icon>
    <Description>
        <strong>Adobe Digital Signature Verification Notice:</strong> This document is encrypted and digitally signed.
        Store it securely and maintain backups. <a href="https://get.adobe.com/reader/">Download Adobe Reader</a>
    </Description>
    <Footer>
        <strong>File will be deleted:</strong>
        <span class="ax-alert__footer-item"><i class="bi bi-clock" aria-hidden="true"></i><span><strong>48 hours</strong> after all the recipients have downloaded</span></span>
        <span class="ax-alert__footer-sep" aria-hidden="true"></span>
        <span class="ax-alert__footer-item"><i class="bi bi-calendar" aria-hidden="true"></i><span><strong>60 days</strong> from issue date</span></span>
    </Footer>
</Alert>

@* Compact, inside a card or form *@
<Alert Variant="info" Compact="true" Title="Scheduled maintenance" ActionLabel="View schedule" ActionHref="/schedule" OnDismiss="Hide">
    <Description>Some features may be unavailable tonight.</Description>
</Alert>

@* Page banner at the top of the page, two buttons = tertiary + secondary *@
<Alert Variant="warning" Banner="true" Layout="inline" Title="Session expiring soon"
       SecondaryLabel="Sign out" OnSecondary="SignOut" PrimaryLabel="Stay signed in" OnPrimary="Extend">
    <Description>Save your work before your session ends.</Description>
</Alert>
```

**Checklist for developers**

- Pick `Variant` by meaning, not by look. Don't add new colors.
- Fill in only the parts the message needs; empty parameters render nothing.
- Two buttons = tertiary + secondary. One button = primary.
- Keep the `role` logic, the close button's `aria-label`, and `aria-hidden` on icons and footer dividers.
- Don't put form fields in dark alerts (the form components have no dark styles).
- Check against `components/Alert/preview.html`: every layout in every color, light and dark, desktop and mobile.

## Prompt for building a component in Blazor

Paste this into Claude or Copilot in the Blazor project, and replace `{Component}`:

> Build the `{Component}` component as a Blazor `.razor` component (with a `@code` block and its CSS), matching the @Gov Design System.
>
> Source of truth: `components/{Component}/README.md` (props, sizes, states, colors, and the **Accessibility** section), `components/{Component}/preview.html` (the look), `tokens.css` and `components/bundle.css`. The React file `components/src/components/**/{Component}.jsx` shows the logic; translate it to C#, don't copy JSX.
>
> Rules:
> - Use the CSS variables from `tokens.css`; don't invent colors, sizes or spacing.
> - Turn React props into `[Parameter]` properties, with `Value` / `ValueChanged` for anything two-way.
> - Keep every role, `aria-*` attribute, label and keyboard key listed in the README's Accessibility section. Use `ElementReference.FocusAsync()` for focus moves.
> - Focus ring: `box-shadow: var(--ax-focus-ring)` on `:focus-visible` (buttons use `#087990`).
> - Text 4.5:1, control borders and icons 3:1, targets 24×24px or more.
> - Include a short usage example.
>
> If anything in the README is unclear or missing, list it instead of guessing.

For Alert, add this to the prompt:

> Build one flexible `Alert` component, not one per screen. Follow **Example: Alert (flexible)** in `blazor.md` and the **Usage notes** in `components/Alert/README.md`: parameters for Variant, Theme, Hierarchy, Layout (stacked/inline), Compact, Banner, Title, Description, ChildContent, Icon, the link action, PrimaryLabel/SecondaryLabel, Footer and OnDismiss. Each part renders only when it's set. Two buttons are tertiary + secondary; one button is primary.
