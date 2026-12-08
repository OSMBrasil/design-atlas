---
title: "ADR-06: Storybook per framework"
---

> **Discussion:** this ADR is discussed in [issue #76](https://github.com/OSMBrasil/design-atlas/issues/76).

Dec 3, 2026

## Status and context

**Status:** Proposed, to be discussed. It would partially supersede [ADR-04: Demo tool](/using-atlas/adrs/04-demo-tool/) (14-06-2025, Accepted).

ADR-04 adopted VitePress for documentation and component demos, following the approach of [Wikimedia's Codex](https://doc.wikimedia.org/codex/latest/). In practice it is not serving us well:

- We have had several problems with VitePress.
- Without native Svelte and React support, we have not been able to build the demos we need.

ADR-04 had already anticipated that Svelte would need workarounds. It rejected Storybook mainly for its weight, React focus, unstable Svelte support, artificial story format and configuration curve. Those points should be rechecked.

## Proposed decision

Use a dedicated Storybook for each framework for component demos, examples, visual tests and accessibility checks. Keep VitePress for usage documentation and other content. Reassess later whether to keep VitePress at all.

## Options under discussion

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
