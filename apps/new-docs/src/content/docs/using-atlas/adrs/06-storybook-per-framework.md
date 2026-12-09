---
title: "ADR-06: Storybook per framework"
---

> **Discussion:** this ADR is discussed in [issue #76](https://github.com/OSMBrasil/design-atlas/issues/76).

Dec 3, 2026

## Status and context

**Status:** Accepted, in transition. Supersedes [ADR-04: Demo tool](/using-atlas/adrs/04-demo-tool/).

ADR-04 adopted VitePress for documentation and component demos, following the approach of [Wikimedia's Codex](https://doc.wikimedia.org/codex/latest/). In practice it is not serving us well:

- We have had several problems with VitePress.
- Without native Svelte and React support, we have not been able to build the demos we need.

ADR-04 had already anticipated that Svelte would need workarounds. It rejected Storybook mainly for its weight, React focus, unstable Svelte support, artificial story format and configuration curve. Those points should be rechecked.

## Decision

- **Storybook, in beta**, is used for component demos and component tests: every variant and state, the API of each component, interaction tests and accessibility checks. It starts with `@design-atlas/react`.
- **We are replacing VitePress** with [Astro Starlight](https://starlight.astro.build/) for the documentation site. Starlight renders the components directly, so the docs show live examples. The VitePress site stays online until the migration ends.

## Options considered

| Option | Main benefit | Main cost |
| --- | --- | --- |
| A. Keep VitePress for everything (ADR-04) | One site, lightweight | Svelte and React demos remain unsolved |
| B. Storybook per framework, VitePress for docs (proposed) | Native demos, visual and accessibility testing | Several builds to maintain; navigation across sites |
| C. Storybook only | One kind of tool | Navigation is poor and complicated in places; weaker for long-form docs |
| D. Another documentation tool | May solve demos and navigation | Needs evaluation and migration |

## Consequences and open questions

If accepted, demos and tests move closer to each framework. Dependencies, CI time and maintenance grow, and Storybook's navigation limits remain.

- [ ] Does current Storybook support for Svelte resolve the concerns in ADR-04?
- [ ] How will readers move between VitePress and each Storybook (links or embeds)?
- [ ] Which visual testing and accessibility tools will run in CI?
- [ ] Where will each Storybook be hosted?
- [ ] When, and by what criteria, will we reassess VitePress?

## References

- [ADR-04: Demo tool](/using-atlas/adrs/04-demo-tool/)
- [Wikimedia Codex](https://doc.wikimedia.org/codex/latest/)
- [VitePress](https://vitepress.dev/)
- [Storybook](https://storybook.js.org/)
