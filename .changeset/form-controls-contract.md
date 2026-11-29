---
"@design-atlas/svelte": minor
---

Unify form control validation, events, `AtlSelect` value sync, and icon names:
- Add `invalidText` to `AtlTextInput`, `AtlTextArea`, `AtlSelect`, and `AtlMultiSelect` (rendered inline when standalone, suppressed inside `AtlField`).
- Unify `onchange` payloads to include `{ value, originalEvent? }` across form controls.
- Make `value` the canonical source of truth in `AtlSelect` with bidirectional `index` sync.
- Add `formatOption` (camelCase) to `AtlSelect` and `AtlMultiSelect` (`display_func` kept as `@deprecated` alias).
- Resolve `@design-atlas/ms-icons` icon names in `AtlTextInput` `startIcon`/`endIcon` (raw SVG paths deprecated).
