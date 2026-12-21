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
| Alert | `<div role="alert">` (error, warning) or `role="status"` (info, success) | Close button `aria-label="Dismiss"`; buttons with clear labels. |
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
