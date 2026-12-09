# Form Controls Contract — Field, Validation, Events, Select & Icons

This document defines the shared contract for Design Atlas form controls in `@design-atlas/react` and `@design-atlas/svelte`: `AtlTextInput`, `AtlTextArea`, `AtlSelect`, `AtlMultiSelect`, `AtlCheckbox`, `AtlRadio` / `AtlRadioGroup`, `AtlToggleSwitch`, and `AtlField`.

React is the reference implementation for sections 1–3. Where Svelte has not caught up yet, the gap is listed in [section 7](#7-react--svelte-status).

---

## 1. Control vs. Field

A form control renders **only the control** (the box, trigger or input, plus a character counter where supported). Everything around it comes from `AtlField`:

| Concern | Owner |
| --- | --- |
| Label, optional/required marker, hidden label | `AtlField` (`label`, `optional`, `optionalText`, `hideLabel`) |
| Description and help text | `AtlField` (`description`, `helpText`) |
| Validation message (error / warning / success) | `AtlField` (`status` + `messages`, or the native message — see section 3) |
| Grouping (`<fieldset>` + `<legend>`) | `AtlField` with `isFieldset` |
| The input itself, counter, icons, clear button | The control |

### Field context
Inside `AtlField`, a control reads the field context (`useAtlField()` in React) and takes:

- `id` ← `fieldId` (so the field's `<label for>` points at the control); an explicit `id` prop still wins.
- `aria-describedby` ← the field's description, help text and message ids, merged with the control's own (e.g. the counter).
- `disabled` ← `true` when the field is disabled.
- `required` ← the field's `required`, unless the control sets its own.
- Error state ← `true` when the field `status` is `"error"`.

### Standalone controls
Without `AtlField`, the control has no visible label. Give it an accessible name with `aria-label` or `aria-labelledby`.

---

## 2. Validation State

### Props on the control
- `invalid?: boolean` (default `false`) — sets `aria-invalid="true"` and the error border.
- `status?: "default" | "error" | "success"` — kept on `AtlTextInput` and `AtlTextArea` for `"success"` feedback.

Effective error state:

```
isError = invalid || status === "error" || field.status === "error" || nativeInvalid
```

### No inline message on the control
Controls do **not** render their own validation text: `invalidText` was removed from the React `AtlTextInput` and `AtlTextArea`. `AtlField` is the single source of validation messaging, which avoids duplicate screen reader announcements.

---

## 3. Native HTML Validation

Controls built on a native element use the browser's constraint validation (`required`, `minLength`, `maxLength`, `pattern`, `type="email"`, `min` / `max`, …). In React this lives in one shared hook, `packages/react/src/utils/use-native-validation.ts`.

1. **Pristine:** no error is shown before the user interacts.
2. **Checked on:** the first `blur`, or a failed form submit (the native `invalid` event). After that, the state is re-checked on every change, so the error clears as soon as the value becomes valid.
3. **Inside `AtlField`:** the control reports the browser's `validationMessage` (already localized by the browser) through the field context (`setNativeError`). The field shows it as its error message, the native bubble is suppressed, and on submit focus moves to the first invalid control (`input`, `textarea` or `select`).
4. **Standalone:** the control shows the error state and the browser's native bubble is kept.
5. **Precedence:** an explicit `invalid`, a field `status` other than `"default"`, or a field `messages.error` wins over the native state and message.
6. **Radio groups:** the browser validates a required group as a whole, so `AtlRadioGroup` shares one native state: every option turns invalid together and clears together once an option is picked.

| Control | Native validation |
| --- | --- |
| `AtlTextInput` | Yes |
| `AtlTextArea` | Yes |
| `AtlRadio` / `AtlRadioGroup` | Yes (group-level state) |
| `AtlSelect`, `AtlMultiSelect` | No — custom listbox, no native element to validate |
| `AtlCheckbox` | No — custom control |
| `AtlToggleSwitch` | No — native input, but no error visual |

Every control with native validation has a `NativeValidation` story with a play test (`apps/storybook-react`).

---

## 4. Unified Event Callbacks (Svelte: `oninput` / `onchange`)

All Svelte form controls use a single object payload shape for `oninput` and `onchange` so consumers can always destructure `{ value }`:

| Component | `oninput` payload | `onchange` payload |
| --- | --- | --- |
| `AtlTextInput` | `{ value: string; originalEvent: Event }` | `{ value: string; originalEvent: Event }` |
| `AtlTextArea` | `{ value: string; originalEvent: Event }` | `{ value: string; originalEvent: Event }` |
| `AtlSelect` | — | `{ value: unknown; index: number; originalEvent?: Event }` |
| `AtlMultiSelect` | — | `{ value: unknown[]; originalEvent?: Event }` |

`AtlSelect` keeps `index` on the payload for backward compatibility while guaranteeing `{ value }` is always present. React controls use standard React event handlers (`onChange`, `onBlur`, …).

---

## 5. `AtlSelect` Source of Truth & Naming

### `value` as Source of Truth (with `index` sync)
- **`value` is the canonical source of truth.**
- Sync rules:
  1. When `value` is provided or updated externally, `index` syncs to `options.indexOf(value)` (`-1` if not found).
  2. When `index` is provided or updated externally (and `value` is `undefined` or out of sync), `value` syncs to `options[index]`.
  3. On user selection, both `value` and `index` update together before firing `onchange`.

### `formatOption` (camelCase) replacing `display_func`
- `formatOption?: (item: unknown) => string` on both `AtlSelect` and `AtlMultiSelect`.
- `display_func` stays as a `@deprecated` alias (`const formatter = $derived(formatOption ?? display_func)`).

---

## 6. Icon Names (`startIcon` / `endIcon`)

- `AtlTextInput`'s `startIcon` and `endIcon` accept **named icon keys** from `@design-atlas/ms-icons` (e.g., `"person"`, `"info"`, `"search"`, `"mail"`, `"lock"`) rather than raw SVG `<path d="...">` strings.
- Raw SVG path strings remain temporarily supported in Svelte as a `@deprecated` fallback with a dev-mode `console.warn` advising migration to icon names.

---

## 7. React / Svelte Status

| Contract item | React | Svelte |
| --- | --- | --- |
| `AtlTextArea` renders only the box (label from `AtlField`) | Done | Pending — still has `label` / `description` |
| No `invalidText` on `AtlTextInput` / `AtlTextArea` | Done | Pending — still renders `invalidText` when standalone |
| `AtlTextInput` / `AtlTextArea` read the field context | Done | Done |
| Native HTML validation (section 3) | Done | Pending |
| `invalidText` on `AtlSelect`, `AtlMultiSelect`, `AtlCheckbox`, `AtlRadio` | Still present | Still present |

---

## 8. Breaking Changes & Changesets

- **Breaking (React, minor while `0.x`):** removing `invalidText` from `AtlTextInput` / `AtlTextArea`; removing `label`, `description`, `optional`, `optionalText`, `visuallyHidden` and `isLegend` from `AtlTextArea`.
- **Non-breaking (minor):** native HTML validation; `AtlField` `setNativeError` context; `formatOption` (with `display_func` alias); `originalEvent` on `AtlSelect` / `AtlMultiSelect` `onchange`; `value` → `index` sync in `AtlSelect`.
- **Deprecations:** `display_func` → `formatOption`; raw SVG path strings in `startIcon` / `endIcon` → `@design-atlas/ms-icons` icon names.
