---
status: accepted
date: 2025-05-31
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-001: Design tokens

## Decision Outcome

Design tokens in a structured JSON format are the single source of truth for design values.

### Consequences

- Good, because design values are centralized and standardized.
- Good, because tokens serve CSS, Svelte, Figma, documentation and accessibility testing.
- Good, because themes and variations are easier, such as dark mode.
- Bad, because a build pipeline is needed to distribute tokens in each format (`.css`, `.js`, `.scss`).

## Context and Problem Statement

A shared design system needs consistent colors, spacing, font sizes and borders across interfaces and platforms.

## Considered Options

- No design tokens: values in component code lead to inconsistency.
- Isolated CSS variables: good practice, but no cross-platform or semantic structure.
- Design tokens in JSON (chosen): cross-platform, works with tools such as Style Dictionary.

## More Information

- [W3C Design Tokens Community Group](https://design-tokens.github.io/community-group/)
- [Style Dictionary](https://amzn.github.io/style-dictionary/)
