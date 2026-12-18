---
status: proposed
date: 2026-12-15
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-009: Move to React-first

## Decision Outcome

Proposed: Atlas moves to React-first, with Radix primitives for complex interaction and Atlas CSS and tokens for styling. Simple components stay plain React.

- New components and fixes land in React first, and React defines the component API.
- Svelte is paused on the `svelte-components` branch and comes back later.
- We intend to support Web Components; how is still open.
- This replaces the earlier direction of Svelte as the source for Web Components.

### Consequences

- Good, because it ships the Q1 2027 MVPs and uses the React and Radix ecosystem.
- Bad, because Svelte falls behind.
- Figma and tokens stay shared. Radix is React-only, so it does not carry over to Web Components.

## Context and Problem Statement

Atlas needs a component library that its own projects can ship with. Two MVPs planned for Q1 2027 build on Atlas React. React was well ahead of Svelte when this was proposed. OSM for Cities does not use Atlas components, so this ADR does not rely on it.

## Considered Options

- Return to Svelte-first: low effort; does not serve the MVPs.
- React-first with Radix (proposed): medium effort; builds on existing code.
- React and Svelte in parallel: high effort; splits capacity and APIs drift.
- Web Components first: high effort and late; redoes React work.

## More Information

Risks:

| Risk | Likelihood (estimate) | Mitigation |
| --- | --- | --- |
| Svelte contributors leave | Medium to high | Announce early, keep accepting fixes, invite API reviews |
| React depends on very few people | High | Name a second maintainer, publish starter issues |
| Regressions or accessibility gaps | High | Tests and accessibility checks in CI |
| Breaking changes for React users | Medium | Migration notes in releases |
| Svelte and React differ | Medium | Document the React API and known gaps |

Not yet accepted: Gustavo Soares and Vitor George decide.

Open actions:

- Define the 0.2.0 scope from what the MVPs need ([#99](https://github.com/OSMBrasil/design-atlas/issues/99)).
- Run Storybook accessibility checks in CI.
- Finish the missing docs, including a CloseButton story and page.
- Check the React components against Figma ([#126](https://github.com/OSMBrasil/design-atlas/issues/126)).
- Bring Svelte back to `develop` and state its maintenance policy in the README ([#127](https://github.com/OSMBrasil/design-atlas/issues/127)).
- Write an ADR for Web Components ([#128](https://github.com/OSMBrasil/design-atlas/issues/128)).

Related: [ADR-005](005-react.md), [ADR-006](006-storybook-per-framework.md), [ADR-007](007-internationalization.md), [ADR-010](010-use-of-llms.md). Original discussion: [#82](https://github.com/OSMBrasil/design-atlas/issues/82).
