# Design Atlas — Agent Instructions

This repository is the **Design Atlas** monorepo (`OSMBrasil/design-atlas`). The component library is `@design-atlas/react`. The earlier Svelte library (`@design-atlas/svelte`, its Storybook, and the Svelte demo app) is kept on the `svelte-components` branch and is not part of this branch.

## Official Naming Convention

See [docs/development.md](docs/development.md#naming-convention) and [apps/docs/src/content/docs/contributing/development-basics.mdx](apps/docs/src/content/docs/contributing/development-basics.mdx) for the full specification:

- **React Components:** PascalCase with `Atl` prefix (`AtlButton`, `AtlMessage`, `AtlTextInput`, `AtlField`).
- **CSS Classes:** kebab-case with `.atl-` prefix (`.atl-button`, `.atl-message`, `.atl-field`).
- **Web Components (Custom Elements):** kebab-case tag names with `atl-` prefix (`<atl-button>`, `<atl-message>`).

All documentation, comments, skills, and code must be written in English.

## Component Architecture & Reference

- **Reference Design Systems:** Wikimedia Codex (simple, focused component pages and APIs), Carbon Design System, and Radix UI (interaction and accessibility patterns) are references for structure and behavior.
  - **Original implementation is preferred.** Copying code is permitted only as an exception when the gain justifies it (best suited for brand-free utilities, contract tests, generation scripts, and documentation structure). **Never** copy another system's CSS, visual markup, class names, component names, or brand text — Figma and Design Atlas tokens are the source of truth.
  - For any copied Apache-2.0 code: (1) preserve the copyright notice and license header, (2) state in the file header that the file was modified, (3) record the source, file path, and version in a `NOTICE` file at the package root, and (4) include the license text alongside `NOTICE`.
- **React Components Standard (`packages/react/src/<ComponentName>/`):** Every React component lives in its own PascalCase directory containing `Atl<ComponentName>.tsx`, `Atl<ComponentName>.css`, and `index.ts`, re-exported from `packages/react/src/index.ts`.
  - **Radix Primitives:** Build interactive patterns on a Radix UI primitive when one fits (Checkbox, Switch, Select, Accordion, Tabs, Tooltip, Navigation Menu) instead of hand-writing keyboard and ARIA behavior.
  - **Field Integration:** Form controls read `AtlField` context for `id`, `aria-describedby`, `disabled`, `required`, and error state, and use native HTML validation where it applies.
  - **CSS Nesting & Short Internal Classes:** Scope all component styles inside the root `.atl-<component>` selector using native CSS nesting, with short child/modifier classes (e.g., `> .row`, `> .control`, `> .thumb`, `> .list`, `> .tab`, `&.sm`, `&.disabled`, `&.checked`, `&.readonly`) instead of repeating BEM prefixes (`.atl-*__*`, `.atl-*--*`).
  - **Tests & Verification:** Add Node unit tests in `packages/react/tests/<component>.test.mjs` importing from `../dist/index.js`, and verify with `pnpm --filter @design-atlas/react build` and `pnpm --filter @design-atlas/react test`.
- **Storybook React (`apps/storybook-react/src/stories/<ComponentName>/`):** Each component folder holds `<ComponentName>.stories.tsx` (importing from `@atlas/<ComponentName>`) and an attached `<ComponentName>.mdx` page (`tags: ["!autodocs"]`) using GFM Markdown tables (`remark-gfm` is enabled; never write raw HTML `<table>` tags in MDX). Never import `@design-atlas/ms-icons` directly in stories (it is not a direct dependency); pass string icon names (e.g., `icon="info"`) instead.
- **Icon props:** Name icon props by reading direction, never by physical side. The decision is the team's; the style guide does not define prop names, it only asks that icons follow the reading direction.
  - One icon: `icon` plus `iconPosition="start" | "end"` (Button, Link).
  - Two icons at once: `startIcon` and `endIcon` (TextInput, Chip).
  - An icon with its own role: name it by the role.
  - Do not use `left` or `right` in prop, class or type names (`iconLeft`, `leftIcon`), and do not use a boolean for the side. Position with CSS logical properties so RTL works.
- **Icon props in Storybook:** Whenever a component has an icon prop (`icon`, `startIcon`, `endIcon`, ...), add `<prop>: { control: "select" }` to the story `argTypes`. The global enhancer in `apps/storybook-react/.storybook/preview.ts` fills in the list of `@design-atlas/ms-icons` names (boolean props are skipped).
- **Docs Site:** `apps/docs` is the Astro Starlight site (`@design-atlas/docs`), with live `@design-atlas/react` examples. Pages are in `apps/docs/src/content/docs`.
- **Rounded Container & `outline` Styling:** For bordered containers that support `outline={false}`, apply `overflow: hidden` on the outer container and scope first/last-item `border-*-radius` rules strictly to the outlined state so hover/focus states never bleed outside rounded corners and borderless states never inherit rounded corners.
- **Prioritize `@design-atlas/css` Utility Classes & Reset (`packages/css/src/utilities.css`, `reset.css`):** Always check and apply existing utility classes from `packages/css/src/utilities.css` before writing custom CSS rules in components — including typography presets (`.label`, `.body-sm`, `.body-md`, `.body-lg`, `.header-1`–`.header-6`, `.display-1`–`.display-3`), font weights (`.regular`, `.semibold`, `.bold`, `.light`), text/background/border utilities (`.color-*`, `.bgn-*`, `.border-color-*`, `.border-style-*`), and `.display-none`. Do not redeclare `font-family` or `box-sizing: border-box` per component (already handled globally by `body` and `packages/css/src/reset.css`), and keep component stylesheets focused only on layout, sizing, and interactive state overrides.

## Writing

Applies to issues, pull requests, ADRs and commit messages.

- Lead with the point. Leave out background the reader already has.
- Issues: the problem, the proposal, and when it is done. Aim for under 15 lines.
- Pull requests: what changed and why, then how it was verified. Do not list every file.
- ADRs: copy [docs/adr/templates/template.md](docs/adr/templates/template.md) (MADR, with the decision first) to `docs/adr/NNN-slug.md`. One screen is enough.
- The ADR file is the only source. Every new ADR or edit is a pull request, and a new ADR is merged once its status is `accepted`. ADRs moved from the docs site keep their status.
- An issue can track the need for an ADR, but holds no draft text. The pull request closes it.
- Add a checklist, risk list or options table only when someone has to act on it.
- Plain English, short sentences, bullets over paragraphs.
- Issues, pull requests and comments are in English too: Atlas serves the wider OSM community.

## Code comments

Default is no comment. Names, types and tests carry the meaning.

- Do not restate what the code does. Rename until the code says it.
- No TODO or "temporary" notes. Fix it, or open an issue.
- A decision that spans files goes in an ADR, not a comment.
- Allowed, one line: an outside constraint the code cannot express (browser quirk, upstream bug), with a link when there is one.
- Never commit commented-out code.
