---
status: accepted
date: 2026-12-15
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-005: Adding React to Design Atlas

## Decision Outcome

Atlas supports more than one framework, adding React next to Svelte. Packages live in one pnpm monorepo, one per framework, with a shared release process.

Implemented before this record; written retrospectively.

### Consequences

- Good, because React users get their own package and releases are repeatable.
- Bad, because the team takes on parity between frameworks and a larger CI pipeline.

## Context and Problem Statement

React support was requested. Before [commit 9ea0744](https://github.com/OSMBrasil/design-atlas/commit/9ea07441725d7980ffaf6e7255559b4d17492a6f) (Vitor George, 2025-08-21) there were Svelte components, tokens and pnpm workspaces, but no React package.

## Considered Options

The commit does not record how these were evaluated.

- One pnpm monorepo, one package per framework (chosen): shared tokens; components written per framework.
- Separate React repository: independent pace; tokens must be synced.
- Web Components shared by all: one implementation; Svelte and React integration work.
- Svelte only: no added maintenance; does not meet the request for React.

## More Information

Commit 9ea0744 added the React package (0.1.0, first Button, React 18+), moved Svelte to `src/lib`, added token CSS generation, smoke tests, and Changesets publishing.

- First components: [#99](https://github.com/OSMBrasil/design-atlas/issues/99).
- Styling: `@design-atlas/css` and the tokens, with `.atl-*` classes ([ADR-001](001-design-tokens.md), [ADR-003](003-class-first-css.md)). The Tailwind-like idea in the first README was not adopted.
- npm publishing: [#91](https://github.com/OSMBrasil/design-atlas/issues/91).
- Original discussion: [#74](https://github.com/OSMBrasil/design-atlas/issues/74).
