---
status: proposed
date: 2026-12-03
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-008: Moving to the MIT license

## Decision Outcome

Proposed: license Atlas under MIT and rewrite our documentation in our own words, not as a light paraphrase.

- Text still copied from Codex stays under GPL (Codex uses GPL-2.0-or-later), marked, attributed and linked. It is an explicit exception to MIT.
- Design tokens are credited as "Inspired by Codex". According to the team, no token values were copied.

### Consequences

- Good, because the project is permissive and attribution is honest.
- Bad, because mixed licensing must be tracked.
- Risk: relicensing existing contributions needs permission from their copyright holders.

## Context and Problem Statement

- [#46](https://github.com/OSMBrasil/design-atlas/issues/46) asked for attribution to Wikimedia Codex, since parts seem to come from it.
- [#50](https://github.com/OSMBrasil/design-atlas/issues/50) discussed moving to MIT. A maintainer said only Codex documentation text was used, not code.
- When proposed, packages were already MIT, the docs app was GPL version 2, and the root had no license.

## Considered Options

- MIT with marked GPL exceptions while rewriting (proposed).
- MIT only after all Codex text is gone: simplest result, but delayed.
- Code in MIT, documentation in GPL: documentation reuse stays restricted.
- Everything in GPL: less permissive for consumers.
- Wait for [Codex to relicense](https://phabricator.wikimedia.org/T383077): no date.

## More Information

Open: get a legal review before announcing the change. This record is not legal advice.

Original discussion: [#81](https://github.com/OSMBrasil/design-atlas/issues/81).
