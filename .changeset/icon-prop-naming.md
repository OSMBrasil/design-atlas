---
"@design-atlas/react": minor
---

Icon props are named by reading direction. `AtlChip` now uses `startIcon` and `endIcon` instead of `iconLeft` and `iconRight`. `AtlLink` now uses `iconPosition="start" | "end"` instead of the boolean `leftIcon`.

`AtlChip` ignores `endIcon` when it is `removable` or has `onRemove`, because the remove button takes the trailing position.
