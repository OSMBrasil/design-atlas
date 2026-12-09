# Copilot Instructions — Design Atlas

Follow [AGENTS.md](../AGENTS.md) at the repository root. When reviewing pull requests, check in particular:

- Naming: React components use `Atl` + PascalCase, CSS classes use the `.atl-` prefix, custom elements use `atl-`.
- Each React component lives in `packages/react/src/<Name>/` with `Atl<Name>.tsx`, `Atl<Name>.css`, `index.ts`, and is re-exported from `packages/react/src/index.ts`.
- CSS uses native nesting under the root `.atl-<component>` selector with short child/modifier classes (no BEM `__`/`--`), reuses `@design-atlas/css` utilities, and does not redeclare `font-family` or `box-sizing`.
- Interactive components use a Radix primitive when one fits; form controls integrate with `AtlField` context.
- New or changed components have tests in `packages/react/tests/<component>.test.mjs`.
- Storybook stories live in `apps/storybook-react/src/stories/<Name>/`, use GFM tables in MDX (never raw `<table>`), and never import `@design-atlas/ms-icons` directly.
- Never copy CSS, markup, class names or brand text from other design systems.
- All code, comments and docs are written in English.
- Flag accessibility regressions (keyboard, ARIA, focus, contrast) and unrelated changes.
