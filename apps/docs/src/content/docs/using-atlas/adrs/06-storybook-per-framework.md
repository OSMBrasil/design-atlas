---
title: "ADR-06: Storybook per framework"
---

> **Discussion:** this ADR is discussed in [issue #76](https://github.com/OSMBrasil/design-atlas/issues/76).

Dec 3, 2026

## Status and context

**Status:** Accepted. Supersedes [ADR-04: Demo tool](/using-atlas/adrs/04-demo-tool/).

ADR-04 adopted VitePress for documentation and component demos, following the approach of [Wikimedia's Codex](https://doc.wikimedia.org/codex/latest/). In practice it is not serving us well:

- We have had several problems with VitePress.
- Without native Svelte and React support, we have not been able to build the demos we need.

ADR-04 had already anticipated that Svelte would need workarounds. It rejected Storybook mainly for its weight, React focus, unstable Svelte support, artificial story format and configuration curve. Rechecked, they no longer block Storybook for React. Svelte is out of scope here.

## Decision

- **Storybook, in beta**, is used for component demos and component tests: every variant and state, the API of each component, interaction tests and accessibility checks. It starts with `@design-atlas/react`.
- **We are replacing VitePress** with [Astro Starlight](https://starlight.astro.build/) for the documentation site. Starlight renders the components directly, so the docs show live examples. The VitePress site was removed once the migration ended.

## Options considered

| Option | Main benefit | Main cost |
| --- | --- | --- |
| A. Keep VitePress for everything (ADR-04) | One site, lightweight | Svelte and React demos remain unsolved |
| B. Storybook for React, Starlight for docs (chosen) | Native demos, interaction and accessibility testing | Two builds to maintain; no links between them |
| C. Storybook only | One kind of tool | Navigation is poor and complicated in places; weaker for long-form docs |
| D. Another documentation tool | May solve demos and navigation | Needs evaluation and migration |

## Consequences

Demos and tests live next to the components. Dependencies, CI time and maintenance grow.

- Svelte: out of scope here. It moved to the `svelte-components` branch.
- Navigation: Storybook is not linked to the Astro site, so readers move between them by URL only. Starlight renders the React components directly.
- Testing: Storybook uses `addon-a11y` in informational mode, so it does not fail CI, and Vitest. No separate visual testing tool.
- Hosting: Vercel, one project for the docs and one for Storybook. Storybook is deployed from `develop` as a beta test.
- VitePress: replaced by Starlight and removed.

## References

- [ADR-04: Demo tool](/using-atlas/adrs/04-demo-tool/)
- [Wikimedia Codex](https://doc.wikimedia.org/codex/latest/)
- [Astro Starlight](https://starlight.astro.build/)
- [Storybook](https://storybook.js.org/)
