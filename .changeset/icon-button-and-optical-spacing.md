---
"@design-atlas/tokens": minor
"@design-atlas/svelte": major
---

- `@design-atlas/tokens`: Add `--spacing-20` (`var(--dimension-20, 1.25rem)`) spacing token.
- `@design-atlas/svelte`:
  - **Breaking:** Remove `iconOnly` and `iconDescription` from `AtlButton`. Use the new dedicated `AtlIconButton` component instead.
  - Apply optical edge padding (`--spacing-20`) on the icon side of `AtlButton` when `icon` is set (`atl-button--icon-start` / `atl-button--icon-end`).
  - Add `AtlIconButton` for square icon-only actions (with `AtlButtonGroup` support).
