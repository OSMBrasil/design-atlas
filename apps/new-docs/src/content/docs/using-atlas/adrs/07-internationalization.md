---
title: "ADR-07: Internationalization and translation"
---

> **Discussion:** this ADR is discussed in [issue #80](https://github.com/OSMBrasil/design-atlas/issues/80).

Dec 3, 2026

## Status and context

**Status:** Proposed, to be discussed.

Atlas serves OpenStreetMap applications used in many languages. Components carry built-in text, such as close, clear and select all, including labels read by screen readers. With more than one framework, each package could end up keeping and translating its own copy of these strings.

## Proposed decision

Create a shared, framework-independent package, @design-atlas/i18n, used by every component library.

- English is the default catalog, with Brazilian Portuguese as the first example translation.
- Messages are grouped by component, with types so missing or wrong keys are easier to catch.
- Applications override only the messages they need; the rest falls back to English.
- Each framework offers a locale provider that sets the language, text direction (left-to-right or right-to-left) and messages.
- Messages that depend on a number, such as item counts, are functions.

## Options under discussion

| Option | Main benefit | Main cost |
| --- | --- | --- |
| A. Shared i18n package (proposed) | One catalog for all frameworks; lightweight | We define our own format and fallback rules |
| B. Separate strings in each framework package | No shared dependency | Duplicate translations that drift apart |
| C. Adopt an established i18n library | Richer plural and formatting support | Extra dependency that may clash with the application's own |
| D. No built-in text; applications pass every label | Nothing to translate in Atlas | More work for users; missing accessible labels |

## Consequences and open questions

If accepted, text and fallback behavior stay consistent across frameworks. Every new component string must be added to the catalog, and translations need upkeep.

- [ ] Which languages should ship after English and Brazilian Portuguese, and who reviews them?
- [ ] How will the community contribute translations, for example through translatewiki.net?
- [ ] How do we handle complex plural rules in languages such as Arabic?
- [ ] Should dates and numbers be formatted by Atlas or by the application?
- [ ] How will we test right-to-left layouts and screen reader labels?
