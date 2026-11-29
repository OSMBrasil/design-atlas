---
"@design-atlas/svelte": minor
---

Migrate `AtlMenu` to Svelte 5 Runes (TypeScript) in `Menu/` and add compositional menu primitives:
- `AtlMenu`: supports both declarative `items` and compositional `children`, `onclose`, `class`, `ref`, `...restProps`, and `moreThan99ItemsText` (`moreThan99ItemsLabel` kept as `@deprecated`).
- `AtlMenuItem`: link or button menu item with `icon`, `badgeNumber`, `chevron`, `shortcut`, `danger`, and `disabled`.
- `AtlMenuDivider`: accessible `role="separator"` divider.
- `AtlMenuButton`: unifies MenuButton, OverflowMenu (`iconOnly`), and split ComboButton (`onaction`) triggers with keyboard navigation, click-outside closing, and focus restoration.
