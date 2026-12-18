---
status: accepted
date: 2025-05-31
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-002: Svelte as the frontend framework

## Decision Outcome

Svelte is the project's primary frontend framework.

[ADR-009](009-react-first.md) proposes making React the main framework. The current library is `@design-atlas/react`; the Svelte library is on the `svelte-components` branch.

### Consequences

- Good, because of better performance and a smaller bundle.
- Good, because new developers learn it faster.
- Bad, because the build needs Svelte-specific tools.
- Bad, because there may be fewer ready-made libraries than for React or Vue.

## Context and Problem Statement

Atlas needs a modern, efficient framework with good support for accessibility, performance and internationalization. The team knows React and Vue and wants to explore leaner options.

## Considered Options

- React: popular with a rich ecosystem, but a heavy runtime and verbose for simple cases.
- Vue: simple, but needs a browser runtime and fits the team's tools less.
- Svelte (chosen): compiles to optimized code, simple to start, growing community.
- Vanilla JavaScript with Web Components: flexible, but consistency and accessibility take more work.

## More Information

- [Svelte](https://svelte.dev/)
