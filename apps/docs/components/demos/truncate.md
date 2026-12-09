# Truncate

Truncate clips text that exceeds its container, keeping layouts stable while offering ways to reveal the full content.

::: warning Working in progress
This component is still under development. It is not yet available in releases of Atlas.
:::

## Overview

### When to use Truncate

Use Truncate when a string can grow beyond the space reserved for it and breaking the layout is worse than hiding part of the text: file paths, container image names, log lines, table cells, and card descriptions.

- Use `clamp="front"` when the end of the string matters most (paths, URLs, identifiers).
- Use `lines` above `1` for paragraph-like content where a few lines of context help.
- Use `reveal="tooltip"` when the full text is occasional reference information.
- Use `reveal="expand"` when readers are likely to need the full text in place.

### When not to use Truncate

- Do not truncate content the user must read to complete a task (error instructions, legal text, form validation). Show it in full or link to a detail view.
- Do not truncate interactive labels such as button text or navigation items; shorten the wording instead.
- Do not use Truncate to hide overflowing layout problems that should be fixed with responsive design.

## About Truncate

Truncate includes the following elements.

#### Clipped text

The text is clipped with an ellipsis at the end (single line), at the front (single line, `clamp="front"`), or after a fixed number of lines (`lines > 1`). The full text stays in the accessibility tree, so screen readers always read the complete content. Content is wrapped in `<bdi>` so mixed-direction strings keep their own directionality.

#### Tooltip (optional)

With `reveal="tooltip"`, clipped text becomes focusable and shows the full text in a tooltip on hover and focus. `Escape` hides it. Text that fits stays plain and out of the tab order.

#### Expand button (optional)

With `reveal="expand"`, a ghost button appears only while the text is clipped. It toggles between the full text and the clamp, with labels from the `truncate` locale messages (`View more` / `View less` in English, `Ver mais` / `Ver menos` in the example pt-BR catalog).

## Examples

### Single line

The default clips at the end of the line inside a width-constrained container.

```svelte
<script>
  import { AtlTruncate } from "@design-atlas/svelte";
</script>

<div style="max-width: 20rem;">
  <AtlTruncate>
    Deployment of revision 214 failed because the container image
    registry.acme.dev/payments-api:2.4.1-rc3 exceeded the memory limit.
  </AtlTruncate>
</div>
```

### Front clamp for paths

```svelte
<AtlTruncate clamp="front">
  /var/log/clusters/production/payments-api/pods/payments-api-7f9c8d6b4d-x2kql/container.log
</AtlTruncate>
```

### Multiline with expand

```svelte
<AtlTruncate reveal="expand" lines={2}>
  The nightly reconciliation job stopped after three retries because the
  upstream billing service returned inconsistent invoice totals.
</AtlTruncate>
```

### Action on any element

The `truncate` action applies the same clipping without wrapper markup. Wrap front-clamped text in `<bdi>`.

```svelte
<script>
  import { truncate } from "@design-atlas/svelte";
</script>

<h4 use:truncate>Long heading that exceeds the available width</h4>
<h4 use:truncate={{ clamp: "front" }}><bdi>/var/log/production/container.log</bdi></h4>
<p use:truncate={{ lines: 3 }}>Long paragraph…</p>
```

### Inline use

`tag="span"` needs a constrained wrapper inside a block ancestor so the surrounding line height is preserved.

```svelte
<p>
  Rollout paused for image
  <span style="display: inline-flex; max-width: 9rem; vertical-align: bottom;">
    <AtlTruncate tag="span">registry.acme.dev/payments-api:2.4.1-rc3</AtlTruncate>
  </span>
  while health checks run.
</p>
```

## Variants and states

| Variant | Props | Behavior |
| :---- | :---- | :---- |
| End clamp (default) | `clamp="end"`, `lines={1}` | Ellipsis at the end of the line. |
| Front clamp | `clamp="front"`, `lines={1}` | Ellipsis at the front; the end of the text stays visible. |
| Multiline | `lines={n}` (n > 1) | Clamps after `n` lines, always from the end. |
| Tooltip reveal | `reveal="tooltip"` | Clipped text is focusable; full text on hover/focus; `Escape` hides. |
| Expand reveal | `reveal="expand"` | Ghost button toggles the clamp; bindable `expanded`. |
| Expanded | `expanded={true}` | Clamp removed; button shows the collapse label. |

## Styling

Truncate uses the following `@design-atlas/css` tokens:

- Text and tooltip: `--color-base`, `--color-inverse`, `--font-family-sans-serif`, `--font-size-12`, `--font-weight-regular`, `--line-height-paragraph`.
- Focus outline: `--border-color-focus`, `--border-width-2`.
- Tooltip geometry: `--spacing-4`, `--spacing-8`, `--dimension-240`, `--border-radius-4`.
- Expand button spacing: `--spacing-4` (inherits all `AtlButton` ghost tokens).

The clipping itself is applied as inline styles by the shared `truncate` action, so the component and the action always behave identically.

## Content guidelines

- Keep the meaningful part of the string visible: choose `clamp="front"` for paths and identifiers, `clamp="end"` for prose.
- Prefer `reveal="expand"` over `reveal="tooltip"` on touch-first surfaces, where hover is unavailable.
- Write expand/collapse labels that describe the action, not the content (`View more`, not `Details`).

* **Do:** Give the truncated element a real width constraint (a sized container, table cell, or flex item).
* **Do:** Use `tag="div"` when the slot content is a block element.
* **Don't:** Truncate text inside another paragraph with the default `tag="p"`; paragraphs cannot nest.
* **Don't:** Rely on the tooltip as the only way to read essential content.

## Technical implementation

See the [Truncate Storybook page](http://localhost:6006/?path=/docs/components-truncate--docs) for the full props, action parameters, slots, and accessibility tables (run `pnpm --filter @design-atlas/storybook dev` locally). Source code lives in [`packages/svelte/src/lib/Truncate/`](https://github.com/OSMBrasil/design-atlas/tree/main/packages/svelte/src/lib/Truncate).

## Keyboard navigation

| Key | Function |
| :---- | :---- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd> \+ <kbd>Tab</kbd> | Moves focus into or out of the clipped text when `reveal="tooltip"` and the text is clipped. |
| <kbd>Escape</kbd> | Hides the tooltip while the clipped text is hovered or focused. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Activates the focused expand/collapse button when `reveal="expand"`. |