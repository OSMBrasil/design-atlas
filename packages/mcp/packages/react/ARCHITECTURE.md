# `@design-atlas/react` Architecture

## Purpose
This document defines how production React components in `@design-atlas/react` are built so they use `@design-atlas/tokens` and `@design-atlas/css` and stay ready for Figma Code Connect. React is the component library of Design Atlas; the earlier Svelte library is kept on the `svelte-components` branch.

## Design Principles
1. **Token-First Styling (ADR-01 & ADR-03)**: Use CSS custom properties from `@design-atlas/tokens` (`--bgn-*`, `--color-*`, `--spacing-*`, `--border-radius-*`) and shared classes from `@design-atlas/css` rather than hex values or external utility frameworks.
2. **Folder per Component (`Atl*` + `.atl-*`)**:
   - Each component lives in `packages/react/src/<ComponentName>/` with `Atl<ComponentName>.tsx`, `Atl<ComponentName>.css`, and `index.ts`.
   - Styles are scoped under `.atl-<component>` with native CSS nesting and short child/modifier classes.
   - All components use the `Atl*` PascalCase prefix (and `Atl*Props`), `.atl-*` kebab-case CSS classes, and align with future `<atl-*>` Web Components.
3. **Composition & Accessibility**:
   - Interactive patterns build on Radix UI primitives where one fits; form controls integrate with `AtlField`.
   - Export explicit props interfaces extending native HTML element attributes and forward refs.
   - Enforce `aria-label` on icon-only buttons and WCAG `AA`/`AAA` token pairings.
4. **Figma Code Connect Ready**:
   - Keep component names and variant prop values aligned with the Atlas Figma library so `*.figma.tsx` mappings can be added as each component ships.
5. **AI & MCP Verification**:
   - Use `@design-atlas/mcp` (`code_search` for existing components + `code_audit` on new output) during component implementation.
