---
"@design-atlas/svelte": minor
---

Migrate `AtlTextInput` and `AtlTextArea` to Svelte 5 Runes (TypeScript) in dedicated folders (`TextInput/`, `TextArea/`) with `maxCount` character counters, SSR-safe `$props.id()`, `ref` binding, `class` forwarding, and `invalid` prop support.

Breaking changes:
- `AtlTextInput`: default `placeholder` changed from `"Placeholder"` to `""`.
- `AtlTextArea`: default `placeholder` changed from `"Placeholder"` to `""` and default `label` changed from `"Label"` to `""`.
