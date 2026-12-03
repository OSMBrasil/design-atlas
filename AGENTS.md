# Design Atlas — Agent Instructions

This repository is the **Design Atlas** monorepo (`OSMBrasil/design-atlas`).

## Official Naming Convention

See [docs/development.md](docs/development.md#naming-convention) and [apps/docs/using-atlas/developing.md](apps/docs/using-atlas/developing.md#naming-convention) for the full specification:

- **Framework Components (Svelte & React):** PascalCase with `Atl` prefix (`AtlButton`, `AtlAlert`, `AtlTextInput`, `AtlContainer`).
- **CSS Classes:** kebab-case with `.atl-` prefix (`.atl-button`, `.atl-alert`, `.atl-field`).
- **Web Components (Custom Elements):** kebab-case tag names with `atl-` prefix (`<atl-button>`, `<atl-alert>`).

All documentation, comments, skills, and code must be written in English.

## Component Architecture & Reference

- **Carbon Svelte Policy (Apache-2.0):** [`carbon-design-system/carbon-components-svelte`](https://github.com/carbon-design-system/carbon-components-svelte) is our reference for Svelte component architecture, folder layout (`src/<ComponentName>/`), compositional subcomponents (e.g., `Accordion` + `AccordionItem`), accessibility patterns, and process (`COMPONENT_GUIDELINES.md`, `CONTRIBUTING.md`).
  - **Original implementation is preferred.** Copying code is permitted only as an exception when the gain justifies it (best suited for brand-free utilities like IDs/focus/ARIA, contract tests, generation scripts, and documentation structure). **Never** copy Carbon CSS, visual markup, `.bx--*` classes, `Carbon*` names, or brand text — Figma and Design Atlas tokens are the source of truth.
  - For any copied code: (1) preserve the copyright notice and Apache-2.0 license header, (2) state in the file header that the file was modified, (3) record the source, file path, and Carbon version in a `NOTICE` file at the package root, and (4) include the Apache-2.0 license text alongside `NOTICE`.
  - Tooling such as `sveld` is installed as a `devDependency` and does not require copying.
- **Folder-per-Component Standard (`packages/svelte/src/lib/`):** Every new or refactored Svelte component lives in its own PascalCase directory (`packages/svelte/src/lib/<ComponentName>/`) containing:
  - Main component: `Atl<ComponentName>.svelte`
  - Compositional subcomponents (when applicable): e.g., `AtlAccordionItem.svelte`
  - Local barrel export: `index.js` (re-exporting the main component as `default` plus named exports for the main component and its subcomponents)
- **Shared Svelte Utilities:** Reusable internal actions and helpers (such as `roving-focus.js`, `id-scope.js`, `aria-naming.js`) live in `packages/svelte/src/lib/utils/`.
- **Svelte 5 Syntax — Runes (TS) vs. Legacy:** `@design-atlas/svelte` targets Svelte 5 (`peerDependencies: "svelte": "^5.20.0"`). All refactored folder components (`Accordion`, `Button`, `Checkbox`, `Field`, `Label`, `Message`, `Radio`, `Truncate`) use **Svelte 5 Runes with TypeScript (`<script lang="ts">`)**, explicit `Atl*Props` interfaces with JSDoc per prop, top-level `const uid = $props.id()` for SSR-safe IDs, and `sveld`-generated `.d.ts` + `COMPONENT_API.json`. Only the remaining unmigrated flat components still use legacy syntax (`export let`, `$:`, `<slot>`) until refactored. Never use a dynamic `<slot name={...}>` (invalid in Svelte). Legacy components consume shared stores via `$store`; runes components subscribe manually (`store.subscribe(...)` inside `$effect`). Storybook stories are always runes mode (`#snippet template` is required by `addon-svelte-csf` v5).
- **Storybook Stories & MDX Docs (`apps/storybook/src/stories/`):** Use native `.stories.svelte` files (`@storybook/addon-svelte-csf` v5 with `render: template` in `defineMeta` and `ComponentProps<typeof Atl*>`—never wrapper `.svelte` components) paired with an attached `<Component>.mdx` page (`tags: ["!autodocs"]`) using GFM Markdown tables (`remark-gfm` is enabled; never write raw HTML `<table>` tags in MDX).
- **Folder-per-Component Stories Standard:** Each stories + MDX pair lives in its own PascalCase directory (`apps/storybook/src/stories/<ComponentName>/<ComponentName>.stories.svelte` + `<ComponentName>.mdx`). When reviewing or documenting a component whose pair still sits flat under `apps/storybook/src/stories/`, move both files into `<ComponentName>/` as part of that review (the MDX's relative `./<Component>.stories.svelte` import keeps working; the recursive stories glob needs no change). Legacy `.stories.ts` files without an attached MDX stay flat until they are migrated to native `.stories.svelte`.
- **Rounded Container & `outline` Styling:** For bordered containers that support `outline={false}`, apply `overflow: hidden` on the outer container and scope first/last-item `border-*-radius` rules strictly to `.atl-*--outline` so hover/focus states never bleed outside rounded corners and borderless states never inherit rounded corners.
- **Prioritize `@design-atlas/css` Utility Classes & Reset (`packages/css/src/utilities.css`, `reset.css`):** Always check and apply existing utility classes from `packages/css/src/utilities.css` before writing custom CSS rules in components — including typography presets (`.label`, `.body-sm`, `.body-md`, `.body-lg`, `.header-1`–`.header-6`, `.display-1`–`.display-3`), font weights (`.regular`, `.semibold`, `.bold`, `.light`), text/background/border utilities (`.color-*`, `.bgn-*`, `.border-color-*`, `.border-style-*`), and `.display-none`. Do not redeclare `font-family` or `box-sizing: border-box` per component (already handled globally by `body` and `packages/css/src/reset.css`), and keep component stylesheets focused only on layout, sizing, and interactive state overrides.
