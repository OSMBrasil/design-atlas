---
status: accepted
date: 2026-12-15
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-006: Storybook per framework

## Decision Outcome

- Storybook, in beta, holds component demos and tests: variants, states, API, interaction tests and accessibility checks. It starts with `@design-atlas/react`.
- [Astro Starlight](https://starlight.astro.build/) replaces VitePress for the documentation site and renders the components as live examples.

Supersedes [ADR-004](004-demo-tool.md).

### Consequences

- Good, because demos and tests live next to the components.
- Bad, because dependencies, CI time and maintenance grow.
- Storybook is not linked to the docs site; readers move between them by URL.
- `addon-a11y` is informational, so it does not fail CI. There is no separate visual testing tool.
- Vercel hosts the docs and Storybook as two projects. Storybook deploys from `develop`.
- Svelte is out of scope; it moved to the `svelte-components` branch.

## Context and Problem Statement

VitePress was not serving us: several problems, and no native Svelte or React demos. ADR-004 turned Storybook down; rechecked, those reasons no longer block it for React.

## Considered Options

- Keep VitePress for everything: one light site; demos stay unsolved.
- Storybook for React, Starlight for docs (chosen): native demos and testing; two builds.
- Storybook only: one tool; poor navigation and weaker for long-form docs.
- Another documentation tool: needs evaluation and migration.

## More Information

Original discussion: [#76](https://github.com/OSMBrasil/design-atlas/issues/76).
