---
"@design-atlas/svelte": minor
---

Migrate `AtlIcon` and `AtlLink` to Svelte 5 Runes (TypeScript) in dedicated folders (`Icon/`, `Link/`):
- `AtlIcon`: standardize `class` (`className` kept as `@deprecated`), expose `ref`, and forward `...restProps`.
- `AtlLink`: add `disabled` and `inline` props, standardize `class` (`className` `@deprecated`), expose `ref`, forward `...restProps`, and replace hardcoded `externalLabel` with i18n-backed `externalText` (`link.opensInNewTab`, `externalLabel` kept as `@deprecated`).
