# Form Controls Contract — Validation, Events, Select & Icons

This proposal defines the unified contract for `@design-atlas/svelte` form controls (`AtlTextInput`, `AtlTextArea`, `AtlSelect`, `AtlMultiSelect`, `AtlCheckbox`, `AtlRadio`, `AtlToggleSwitch`, and `AtlField`).

---

## 1. Validation & Error Messages (`invalid` + `invalidText`)

### Unified Props
Every standalone form control (`AtlTextInput`, `AtlTextArea`, `AtlSelect`, `AtlMultiSelect`, `AtlCheckbox`, `AtlRadio`) exposes:
- `invalid?: boolean` (default `false`) — sets `aria-invalid="true"` and error border styling.
- `invalidText?: string` (default `""`) — inline error message displayed when `invalid` is `true`.

### Relationship with `status` and `AtlField`
- `status?: "default" | "error" | "success"` remains supported on `AtlTextInput` and `AtlTextArea` for `"success"` feedback. Effective error state is `isError = invalid || status === "error" || ctxStatus === "error"`.
- **Without `AtlField` (standalone):** When `isError && invalidText`, the control renders an inline error message (`role="alert"` or `<AtlMessage kind="error" inline>`) directly below the input/trigger and links it via `aria-describedby`.
- **Inside `AtlField`:** The control's own `invalidText` is suppressed so `AtlField` (`status` + `messages` / snippets) remains the single source of validation messaging, preventing duplicate announcements.

---

## 2. Unified Event Callbacks (`oninput` / `onchange`)

All form controls use a single object payload shape for `oninput` and `onchange` so consumers can always destructure `{ value }`:

| Component | `oninput` payload | `onchange` payload |
| --- | --- | --- |
| `AtlTextInput` | `{ value: string; originalEvent: Event }` | `{ value: string; originalEvent: Event }` |
| `AtlTextArea` | `{ value: string; originalEvent: Event }` | `{ value: string; originalEvent: Event }` |
| `AtlSelect` | — | `{ value: unknown; index: number; originalEvent?: Event }` |
| `AtlMultiSelect` | — | `{ value: unknown[]; originalEvent?: Event }` |

`AtlSelect` retains `index` on the payload for backward compatibility while guaranteeing `{ value }` is always present across all controls.

---

## 3. `AtlSelect` Source of Truth & Naming

### `value` as Source of Truth (with `index` sync)
- **`value` is the canonical source of truth.**
- Sync rules:
  1. When `value` is provided or updated externally, `index` automatically syncs to `options.indexOf(value)` (`-1` if not found).
  2. When `index` is provided or updated externally (and `value` is `undefined` or out of sync), `value` syncs to `options[index]`.
  3. On user selection, both `value` and `index` update together before firing `onchange`.

### `formatOption` (camelCase) replacing `display_func`
- Introduce `formatOption?: (item: unknown) => string` on both `AtlSelect` and `AtlMultiSelect`.
- Keep `display_func` as a `@deprecated` alias (`const formatter = $derived(formatOption ?? display_func)`).

---

## 4. Icon Names (`startIcon` / `endIcon`)

- `AtlTextInput`'s `startIcon` and `endIcon` accept **named icon keys** from `@design-atlas/ms-icons` (e.g., `"person"`, `"info"`, `"success"`, `"warning"`, `"error"`, `"close"`, `"search"`, `"mail"`, `"lock"`, etc.) rather than raw SVG `<path d="...">` strings.
- Raw SVG path strings remain temporarily supported as a `@deprecated` fallback with a dev-mode `console.warn` advising migration to icon names.

---

## 5. Breaking Changes & Changesets
- **Non-breaking (minor changeset):** Adding `invalidText` to `AtlTextInput`, `AtlTextArea`, `AtlSelect`, `AtlMultiSelect`; adding `formatOption` (with `display_func` `@deprecated` alias); adding `originalEvent` to `AtlSelect`/`AtlMultiSelect` `onchange`; syncing `value` → `index` in `AtlSelect`.
- **Deprecations:** `display_func` → use `formatOption`; raw SVG path strings in `startIcon`/`endIcon` → use `@design-atlas/ms-icons` icon names.
