---
"@design-atlas/react": minor
---

Icon props are named by reading direction. `AtlChip` now uses `startIcon` and `endIcon` instead of `iconLeft` and `iconRight`. `AtlLink` now uses `iconPosition="start" | "end"` instead of the boolean `leftIcon`.

`AtlChip` ignores `endIcon` when it is `removable` or has `onRemove`, because the remove button takes the trailing position.

`AtlLabel` no longer has an `icon` prop, and `AtlField` no longer has `labelIcon`: a label is text only.

`AtlLink` renames the `variant` prop to `kind` (`"underline" | "basic"`), and the `LinkVariant` type to `AtlLinkKind`, to match `AtlButton` and `AtlBadge`.

`AtlTooltip` renames the `variant` prop to `kind` (`"default" | "definition" | "icon"`), and the `TooltipVariant` type to `AtlTooltipKind`.
