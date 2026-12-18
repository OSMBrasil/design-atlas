---
status: proposed
date: 2026-12-18
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-011: Accessibility testing

## Decision Outcome

Proposed: components follow WCAG 2.0 level AA, tested in four layers. A component is done only when all four are recorded.

1. **Automated, in CI:** axe-core on every story through the Storybook Vitest suite, limited to `wcag2a` and `wcag2aa`. A violation fails the pull request.
2. **Keyboard**, manual.
3. **Screen reader**, manual: NVDA on Windows, VoiceOver on macOS.
4. **Windows High Contrast** (`forced-colors`), manual.

The person who submits the change does the manual checks and records them in the component's testing status table.

### Consequences

- Good, because manual checks catch what axe misses.
- Bad, because they need people.

## Context and Problem Statement

The [accessibility page](../../apps/docs/src/content/docs/style-guide/accessibility.mdx) sets the standard. Storybook runs `addon-a11y` in informational mode, with `addon-vitest` and Playwright installed. CI does not run the accessibility checks.

## Considered Options

- Automated plus manual checklists (proposed).
- Automated only: cheap, but misses keyboard, screen reader and contrast mode problems.
- Informational only, as today: no CI cost, but violations can be merged.

## More Information

Manual checklists:

| Keyboard | Screen reader | High Contrast |
| --- | --- | --- |
| Every control reachable with `Tab` and `Shift + Tab`, in a logical order | Role, name and state are announced | Text, borders and icons stay visible |
| Focus is always visible | Errors, status and changes are announced | Focus and selected states are distinguishable |
| `Enter`, `Space`, arrows and `Esc` work as documented | Icons are hidden or have a text name | Disabled and error states do not rely on color alone |
| Focus is not trapped and returns after closing | Read text matches the visible, translated text | Nothing disappears for using a background color or shadow |
| Right-to-left layout keeps the same order | | |

Open questions:

- Which pages need a screen reader pass before the next release?
- Does CI fail on all WCAG 2.0 rules at once, or start with serious and critical ones?

Original discussion: [#122](https://github.com/OSMBrasil/design-atlas/issues/122).
