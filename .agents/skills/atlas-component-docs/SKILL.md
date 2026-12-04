---
name: atlas-component-docs
description: End-to-end documentation workflow for Design Atlas React components across source code comments, Storybook React stories and interaction tests, accessibility documentation, and the docs site. Use when asked to document a component, create or update stories, write or review a component docs page, or fill in the accessibility section.
---

# Atlas Component Documentation

Use this skill to document an Atlas component (`OSMBrasil/design-atlas` pnpm monorepo) end to end: source code documentation, Storybook, accessibility, and the docs page. The structure is inspired by Carbon Design System's separation (Usage, Style, Code, Accessibility) and by Wikimedia Codex's simple component pages. Never copy text, class names, or code from Carbon, Codex, or any other design system; use only the organizational ideas, written in your own words with Atlas conventions (`Atl*`, `.atl-*`, `<atl-*>`, `@design-atlas/css`, `@design-atlas/ms-icons`).

## When to use

- Requests to document a component, create or update stories, write or review a component documentation page, or complete the accessibility section.
- Do **not** use this skill to set up or configure Storybook itself, nor to fix component bugs unless explicitly asked. When auditing or documenting, record any bugs or missing behaviors rather than hiding them.

## Step 0: Verify the repository state (it may have changed)

Inspect the current repository structure before taking action. Current monorepo layout:
- **React components:** `packages/react/src/<ComponentName>/` (`@design-atlas/react`). Each folder holds `Atl<ComponentName>.tsx`, `Atl<ComponentName>.css`, and `index.ts`, re-exported from `packages/react/src/index.ts`. Interactive components are built on Radix UI primitives where one fits (Checkbox, Switch, Select, Accordion, Tabs, Tooltip, Navigation Menu).
- **Storybook:** `apps/storybook-react` (Storybook with `@storybook/react-vite`, `@storybook/addon-docs` + `remark-gfm`, `@storybook/addon-a11y`, and Vitest via `pnpm --filter @design-atlas/storybook-react test`). Stories import components through the `@atlas/<ComponentName>` alias.
- **Docs site:** `apps/docs` (VitePress, component pages under `apps/docs/components/demos`). The Astro Starlight rewrite lives in `apps/new-docs` on the `new-docs` branch and renders live `@design-atlas/react` components.
- **CSS & tokens:** `packages/css` and `packages/tokens`.
- **Icons:** `packages/ms-icons` (`@design-atlas/ms-icons`, rendered via `AtlIcon`; pass string icon names such as `icon="info"` in stories).
- The Svelte library is no longer on this branch; it is kept on the `svelte-components` branch.

Also detect:
- Whether the component is single-part or compositional (for example `AtlTabs` + `AtlTabList` + `AtlTab` + `AtlTabContent`), and whether it reads context from `AtlField`.
- The language of existing documentation (English—all docs, comments, skills, and code must be in English per `AGENTS.md`).
- Whether a verification script already exists (for example, `docs:check`).

## Where everything lives

- **Source code (`packages/react/src/<ComponentName>/`):** API documentation (props, types, defaults, accepted values, callbacks) lives in TSDoc comments on the exported `Atl*Props` interfaces. Storybook extracts this automatically. **NEVER** write props tables by hand in Storybook.
- **Storybook (`apps/storybook-react/src/stories/<ComponentName>/`):** Source of truth for behavior, interactive states, and keyboard tests (`play` functions). Each folder holds `<ComponentName>.stories.tsx` and an attached `<ComponentName>.mdx`.
- **Docs site:** Principles, when to use, variants, content guidelines, and do/don't guidance, plus live examples and prop tables.

## Step-by-step per component

1. Read all files inside the component folder (main component, subcomponents, `index.ts`, CSS, and any utilities it uses) and the current docs page. Describe only what the component actually does.
2. **Source code documentation comments:** Document every prop and callback in TSDoc comments, with default values and allowed values. Do not change logic, markup, or styling during a documentation-only task.
3. **Stories file** (`<ComponentName>.stories.tsx`):
   - `const meta: Meta<typeof Atl<Name>> = { title: "Components/<Name>", component: Atl<Name>, tags: ["!autodocs"], args, argTypes }`.
   - Use `BasicUsage` as the primary story name, plus one story per variant, layout option, and relevant state.
   - Group `argTypes` by category (`Content`, `Appearance`, `Behavior`, `State`, `Events`) with clear descriptions.
   - Add `play` functions (using `expect` from `storybook/test`) covering user interactions and keyboard navigation (Arrow keys, `Home`, `End`, `Escape`, `Tab`, skipping disabled items) for interactive components.
   - Never import `@design-atlas/ms-icons` directly in stories; pass string icon names.
4. **Attached MDX documentation page (`<Component>.mdx`):**
   - Attach to the stories file with `<Meta of={ComponentStories} />` (importing `{ Meta, Canvas, Controls }` from `@storybook/addon-docs/blocks`).
   - Section order:
     1. `# <Component>`
     2. `## Overview` (short description + `<Canvas of={ComponentStories.BasicUsage} />` + `<Controls of={ComponentStories.BasicUsage} />`)
     3. `## Examples` (one `###` subsection per variant/state with a short description and `<Canvas>`)
     4. `## Technical implementation` with GFM Markdown prop tables (one per component and subcomponent)
     5. `## Keyboard Navigation` (GFM Markdown `Key | Action` table)
   - Always write GFM Markdown tables (`| Col | Col |`); never write raw HTML `<table>` tags in `.mdx`.
5. **Accessibility section** (always required; follow the rules below).
6. **Docs page:** Short introduction; a sandbox; when to use; examples with live code; content guidelines and Do/Don't; a Technical implementation section with GFM prop tables; and a Keyboard navigation table with `<kbd>` keys.

## Accessibility section (mandatory)

Minimum required content:
- **Keyboard interaction:** Key × action table (including roving focus keys like `ArrowUp`/`ArrowDown`/`Home`/`End` when applicable).
- **ARIA roles and attributes:** Which ones are used (`aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`, etc.) and why. Note which come from the Radix primitive.
- **Accessible name and label:** Where it comes from and how consumers provide it (`AtlField`, `label`, or `aria-label`).
- **Focus management:** Tab order, visible focus indicator, roving focus scope, and focus return when closing overlays.
- **Visual and motion adaptation:** Behavior in high contrast, at 200% zoom, and with enlarged text; RTL mirroring where applicable; reduced motion when animations are present.
- **Known limitations.**
- **Testing status table** with columns: `Test`, `Type` (`Automated` or `Manual`), `Status` (`Tested`, `Not tested`, or `Failing`), and `Evidence` (date, tool, or link). Rows: default state, advanced states, keyboard navigation, and screen reader (specify which one: NVDA, VoiceOver, etc.).

**Honesty rule:** NEVER mark a row as `Tested` without evidence. If only `@storybook/addon-a11y` or the Storybook Vitest run was used, the type is `Automated` and manual rows remain `Not tested`. Screen reader testing only counts if someone actually performed it and recorded which reader was used.

When reading the code, look specifically for:
- Labels properly associated with form fields
- Visible focus indicators
- Expected keyboard behavior for the component's ARIA pattern
- Accessible names on icon-only buttons
- Hardcoded strings in a single language (should use `AtlLocaleProvider`)
- Raw HTML injected with `dangerouslySetInnerHTML`
- Contrast on disabled and error states
- IDs not created with `React.useId`
- Non-existent CSS variables

If something is missing or broken, do **NOT** document it as if it worked: record it under **Known limitations** and in the report's pending items list.

## Writing rules

- **Language:** English (`AGENTS.md`).
- **Tone:** Friendly, addressing the reader directly ("you"), short sentences, sentence case, no filler text.
- Remove or flag inherited text from other systems that does not apply to Atlas.
- Keep code examples short, runnable, and consistent with the real API (showing compositional usage where applicable).
- Never invent behavior, version numbers, test results, or Figma references. If you do not have the information, state that it has not been verified.

## Verification

Run automated checks before finishing:
- `pnpm --filter @design-atlas/react build` and `pnpm --filter @design-atlas/react test`
- `pnpm --filter @design-atlas/storybook-react test` (Storybook Vitest interaction tests)

If a `docs:check` script exists, run it before and after your work.

## Definition of done

- Component files follow the folder-per-component convention (`packages/react/src/<ComponentName>/`).
- Stories and MDX render without errors.
- Accessibility addon reports no violations, or deviations are explicitly justified in the documentation.
- `play` interaction tests cover keyboard behavior for interactive components and pass.
- Package build and tests succeed.
- No test claims without evidence.
- No text or code copied from another design system.

## What to report at the end

- Created and modified files
- Component limitations and bugs found (without fixing them if in a documentation-only task)
- Missing prerequisites
- Decisions that need approval
- What was **NOT** verified
