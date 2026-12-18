---
status: accepted
date: 2025-05-31
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-003: Class-first CSS

## Decision Outcome

CSS is class-first: utility classes mapped to the Atlas tokens.

```html
<h1 class="header-1 regular">Title</h1>
<p class="body-md color-danger">Body text</p>
```

### Consequences

- Good, because tokens are traceable in the code and theming is easier.
- Good, because it avoids CSS scope conflicts and ties style to design decisions.
- Bad, because people used to BEM or traditional CSS take longer to learn it.
- Bad, because markup is more verbose and class names need strict rules.

## Context and Problem Statement

Atlas needs a consistent, accessible and internationalizable visual foundation. It builds on design tokens ([ADR-001](001-design-tokens.md)) and Svelte ([ADR-002](002-svelte.md)).

## Considered Options

- Per-component styles (CSS Modules or scoped): encapsulated, but reuse and token tracking are harder.
- CSS-in-JS: adds complexity in Svelte and makes themes harder to extract.
- Class-first with tokens (chosen): close to the design system and easy to audit.

## More Information

Next steps recorded with the decision:

- Document which tokens map to which utility classes.
- Define naming rules for token-based classes (`color-primary`, `bgn-success`).
- Generate the classes from the JSON tokens.
