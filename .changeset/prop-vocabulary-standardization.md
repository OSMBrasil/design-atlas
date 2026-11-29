---
"@design-atlas/svelte": major
---

Standardize prop vocabulary across the first wave of Svelte 5 Runes components (`Accordion`, `Button`, `Checkbox`, `Field`, `Label`, `Message`, `Radio`, `Truncate`):

- **Breaking:** `AtlLabel` no longer defaults `label` to the hardcoded English string `"Label"`; it now defaults to `""`. Pass `label` or `children` explicitly.
- Standardize validation props to `invalid` and `invalidText` on `AtlCheckbox`, `AtlCheckboxGroup`, `AtlRadio`, and `AtlRadioGroup` (`error` and `errorMessage` remain supported as `@deprecated` aliases).
- Standardize visible UI strings to `*Text` props (`optionalText`, `closeText`, `dismissText`, `expandText`, `collapseText`) with `AtlLocaleProvider` defaults (previous `*Label` / `dismissButtonLabel` props remain as `@deprecated` aliases).
- Expose `ref = $bindable(null)` on `AtlAccordion`, add cancelable `preventDefault()` to `AtlAccordionItem` `ontoggle`, add dev-mode `timeout` range warnings on `AtlMessage`, and migrate all 12 scoped components to `<script lang="ts">`.
