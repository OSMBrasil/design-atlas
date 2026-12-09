---
name: atlas-react-components
description: React component authoring skill for Design Atlas (@design-atlas/react). Guides folder layout, Radix-based composition, token-based styling, TypeScript props, and Figma Code Connect readiness.
---

# Atlas React Components Skill

## Mission
Build and refactor `@design-atlas/react` components (`Atl*`) that use Atlas tokens and CSS, meet WCAG 2.1 AA, and stay ready for **Figma Code Connect**.

## Repository Documentation Links
- [React Architecture](../../packages/react/ARCHITECTURE.md)
- [React Components Export Index](../../packages/react/src/index.ts)
- [React Package Manifest](../../packages/react/package.json)
- [Components Overview](../../apps/docs/src/content/docs/components/index.md)

## Rules
1. **Naming Convention**: Components use the `Atl*` PascalCase prefix (`AtlButton`, `AtlMessage`) with `Atl*Props` interfaces, `.atl-*` kebab-case CSS classes, and align with future `<atl-*>` Web Components.
2. **Folder per Component**: `packages/react/src/<ComponentName>/` holds `Atl<ComponentName>.tsx`, `Atl<ComponentName>.css`, and `index.ts`, re-exported from `packages/react/src/index.ts`.
3. **Check Before Writing**: Query `components_inventory` and `code_search` (`framework: "react"`) to reuse existing components, props, and patterns before adding anything new.
4. **Radix for Interactive Patterns**: Build on a Radix UI primitive when one fits (Checkbox, Switch, Select, Accordion, Tabs, Tooltip, Navigation Menu) so keyboard and ARIA behavior come from it. Form controls read `AtlField` context for `id`, `aria-describedby`, `disabled`, `required`, and error state.
5. **Tokens and Nested CSS**: Consume `@design-atlas/tokens/css` and `@design-atlas/css`. Scope styles under the root `.atl-<component>` class with native CSS nesting and short child/modifier classes (`> .control`, `&.sm`, `&.disabled`) — no BEM, no hardcoded colors.
6. **TypeScript**: Export `Atl<Component>Props` extending the native HTML attributes of the root element, document each prop with TSDoc, and forward refs.
7. **Tests**: Add Node unit tests in `packages/react/tests/<component>.test.mjs` importing from `../dist/index.js`; verify with `pnpm --filter @design-atlas/react build` and `pnpm --filter @design-atlas/react test`.
8. **Figma Code Connect Ready**: Keep component and prop names aligned with the Atlas Figma Library so `*.figma.tsx` bindings can be added cleanly.
