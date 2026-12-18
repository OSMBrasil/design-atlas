---
status: proposed
date: 2026-12-03
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-007: Internationalization and translation

## Decision Outcome

Proposed: a shared, framework-independent package, `@design-atlas/i18n`, used by every component library.

- English is the default catalog; Brazilian Portuguese is the first example translation.
- Messages are grouped by component and typed.
- Applications override only what they need; the rest falls back to English.
- Each framework has a locale provider for language, text direction and messages.
- Messages that depend on a number are functions.

### Consequences

- Good, because text and fallback behavior stay consistent across frameworks.
- Bad, because every new string goes into the catalog and translations need upkeep.

## Context and Problem Statement

OpenStreetMap applications are used in many languages. Components carry built-in text, including screen reader labels, and each framework package could end up translating its own copy.

## Considered Options

- Shared i18n package (proposed): one light catalog; we define the format and fallback rules.
- Strings in each framework package: no shared dependency; translations drift.
- An established i18n library: richer plurals and formats; may clash with the application's own.
- No built-in text: nothing to translate; more work for users and missing labels.

## More Information

Open questions:

- Which languages come after English and Brazilian Portuguese, and who reviews them?
- How will the community contribute translations, for example through translatewiki.net?
- How do we handle complex plural rules, such as in Arabic?
- Should Atlas or the application format dates and numbers?
- How will we test right-to-left layouts and screen reader labels?

Original discussion: [#80](https://github.com/OSMBrasil/design-atlas/issues/80).
