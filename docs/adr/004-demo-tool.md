---
status: superseded by ADR-006
date: 2025-06-14
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-004: Demo tool

## Decision Outcome

VitePress is the documentation and component demo tool. Superseded by [ADR-006](006-storybook-per-framework.md).

### Consequences

- Good, because the stack stays light and aligned with Vite and Svelte.
- Good, because we control structure, layout and style.
- Bad, because Svelte support needs adapters or plugins, which may deter contributors.
- Bad, because variants, tokens and themes views must be built by hand.

## Context and Problem Statement

Atlas needs a tool to show Svelte components, their states and tokens, with reusable example code. It should be light, open source, accessible and easy to maintain, and support visual and responsive testing.

## Considered Options

- Storybook: mature, with many plugins. Turned down: heavy, React-focused, unstable Svelte support, artificial story format, complex configuration.
- VitePress, as in [Wikimedia Codex](https://doc.wikimedia.org/codex/latest/) (chosen): light, Vite-based, Markdown plus real components. Built for Vue, so Svelte needs workarounds.
