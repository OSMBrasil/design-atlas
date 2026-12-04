# Design Atlas Framework Rules

## 1. Design Tokens & Class-First CSS (ADR-01 & ADR-03)
- **Source of Truth**: `packages/tokens/tokens.json` and `packages/tokens/dist/tokens.css`.
- **Utility & Theme Layer**: `packages/css/dist/atl-style.css` and `packages/css/dist/atl-reset.css`.
- **Rule**: Never hardcode hex colors (`#3b82f6`) or pixel spacing (`16px`) when an Atlas CSS variable exists (`--bgn-accent`, `--color-base`, `--spacing-16`, `--border-radius-4`, `--font-size-16`).

## 2. React (`@design-atlas/react`)
- **Naming Convention**: Components use the `Atl` prefix (`AtlButton`, `AtlButtonProps`), `.atl-*` CSS classes, and align with future `<atl-*>` Web Components.
- **Layout**: One folder per component (`packages/react/src/<ComponentName>/`) with `Atl<ComponentName>.tsx`, `Atl<ComponentName>.css`, and `index.ts`.
- Always query `code_search` with `framework: "react"` to inspect exact prop names before using or changing a component.
- Interactive patterns build on Radix UI primitives; form controls integrate with `AtlField`.
- Consume `@design-atlas/tokens/css` and `@design-atlas/css` CSS custom properties instead of Tailwind color classes.
- Export typed props (`AtlButtonProps`, etc.) and forward refs for **Figma Code Connect** (`*.figma.tsx`).

## 3. Icons
- Design Atlas uses **Google Material Symbols** (`https://fonts.google.com/icons`).
- Never bundle `lucide-react`, `@heroicons/react`, or `@carbon/icons-react` in Atlas components.
