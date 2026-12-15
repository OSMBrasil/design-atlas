---
title: "ADR-05: Adding React to Design Atlas"
---

> **Discussion:** this ADR is discussed in [issue #74](https://github.com/OSMBrasil/design-atlas/issues/74).

Dec 3, 2026

## Status and context

**Status:** Accepted and implemented. Recorded retrospectively on this document's date.

React support was requested. The starting point is the repository just before [commit 9ea0744](https://github.com/OSMBrasil/design-atlas/commit/9ea07441725d7980ffaf6e7255559b4d17492a6f) (Vitor George, 2025-08-21, "Setup npm packages (#56)").

- Svelte components and tokens existed, with Svelte files at the top of their package folder.
- The pnpm workspace patterns were already in place, on pnpm 8.15.0.
- There was no React package manifest.

## Decision

Design Atlas supports more than one framework, adding React next to Svelte. Packages live in one pnpm monorepo, with one package per framework and a shared release process.

## Alternatives

These are listed for reference; the commit does not record how they were evaluated.

| Option | Main benefit | Main cost |
| --- | --- | --- |
| A. One pnpm monorepo, one package per framework | Shared tokens and one release process | Components implemented per framework; more CI work |
| B. Separate React repository | Independent pace and tooling | Tokens must be synced across repositories |
| C. Web Components shared by all frameworks | One implementation | Existing Svelte components need adapting; React integration needs care |
| D. Stay Svelte only | No added maintenance | Does not meet the request for React |

## What was done

Commit 9ea0744 laid the groundwork:

| Area | What changed |
| --- | --- |
| React | New package, version 0.1.0, with a first Button; React 18 or later as peer dependency |
| Svelte | Components moved to src/lib with PascalCase names; build script and entry file added |
| Tokens | Script to generate CSS from the tokens |
| Tooling | pnpm 10.14.0, Node 22 or later, tsup builds React as ESM and CJS |
| Releases | Changesets and a GitHub Actions workflow to publish to npm |
| Quality | Smoke tests for React, Svelte and tokens |

## Consequences and follow-ups

React consumers get their own package and releases become repeatable. The team takes on parity between frameworks and a larger CI pipeline.

- First components to ship: tracked in [issue #99](https://github.com/OSMBrasil/design-atlas/issues/99).
- Styling: shared through `@design-atlas/css` and the Atlas tokens, with `.atl-*` classes (see [ADR-01](/using-atlas/adrs/01-adr-design-tokens/) and [ADR-03](/using-atlas/adrs/03-adr-adoption-of-class-first-approach-in-css/)). The Tailwind-like idea in the first README was not adopted.
- npm publishing: tracked in [issue #91](https://github.com/OSMBrasil/design-atlas/issues/91).
- Maintainers of the React package: still open. See the risks in [ADR-09](/using-atlas/adrs/09-react-first/).
