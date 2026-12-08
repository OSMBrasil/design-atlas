---
title: "ADR-08: Moving to the MIT license"
---

> **Discussion:** this ADR is discussed in [issue #81](https://github.com/OSMBrasil/design-atlas/issues/81).

Dec 3, 2026

## Status and context

**Status:** Proposed, to be discussed. Based on the main branch.

- [Issue #46](https://github.com/OSMBrasil/design-atlas/issues/46) asked for proper attribution to Wikimedia Codex, since parts of the repository appear to come from it. A commenter noted that content copied from Codex should be GPL-2.0.
- [Issue #50](https://github.com/OSMBrasil/design-atlas/issues/50) discussed moving to MIT. A maintainer comment says only Codex component documentation text was used, not code, and suggested keeping Codex content under GPL.
- On main, the React, Svelte and tokens packages already declare or include MIT licensing. The documentation app carries a GPL version 2 license, and there is no license file at the repository root.

## Proposed decision

License the Atlas project under MIT and rewrite our documentation in our own words. Any part still copied directly from Codex stays under GPL version 2 (Codex uses GPL-2.0-or-later), clearly marked and attributed to Codex with a link to the source. Those parts are an explicit exception to MIT.

A rewrite should be original work, not a light paraphrase of the Codex text.

Design tokens will be credited as "Inspired by Codex". According to the team, no token values were copied; many tokens took only the idea, and some category names follow it in line with common industry practice.

## Options under discussion

| Option | Main benefit | Main cost |
| --- | --- | --- |
| A. MIT, with marked GPL exceptions while rewriting (proposed) | Permissive project; honest attribution | Mixed licensing to track |
| B. MIT only after all Codex text is removed | Simplest result | Delays the change; temporary gaps in documentation |
| C. Code in MIT, all documentation stays GPL | Little rewriting | Documentation reuse remains restricted |
| D. Whole project in GPL | Compatible with copied content | Less permissive for consumers |
| E. Wait for Codex to relicense | Might remove the conflict | [Codex relicensing](https://phabricator.wikimedia.org/T383077) was still an open discussion on the page read, with no date |

## Risks, action items and references

Relicensing existing contributions needs permission from their copyright holders. The README also says many guidelines and design tokens were adapted or reused from Codex, so that wording should be updated for tokens, and styles still need checking. This record is not legal advice.

- [ ] Audit documentation, styles and code for Codex-derived material, and spot-check token values
- [ ] Collect written authorization from current and past contributors
- [ ] Rewrite the documentation and mark the remaining GPL sections
- [ ] Add a root MIT license and a notice file listing the exceptions and credits
- [ ] Update package metadata and the README
- [ ] Get a legal review before announcing the change

References: [issue #46](https://github.com/OSMBrasil/design-atlas/issues/46), [issue #50](https://github.com/OSMBrasil/design-atlas/issues/50), [Wikimedia Codex](https://doc.wikimedia.org/codex/latest/), [Codex relicensing task](https://phabricator.wikimedia.org/T383077).
