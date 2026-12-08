---
title: "ADR-09: Move to React-first"
---

> **Discussion:** this ADR is discussed in [issue #82](https://github.com/OSMBrasil/design-atlas/issues/82).

Dec 3, 2026

## Status and context

**Status:** Proposed. **Deciders:** To be defined; Atlas currently has no developers or maintainers.

React support has been requested for OSM for Cities. This work is not on main yet. React is well ahead on the [react-components branch](https://github.com/OSMBrasil/design-atlas/tree/react-components) (commit 9f0cb5e, 2026-12-03). The counts below come from reading the code; builds and tests were not run.

- React has 26 component folders; Svelte has 20.
- 10 React folders use Radix: Accordion, Checkbox, LocaleProvider, Menu, MultiSelect (Popover), NavigationMenu, Select, Tabs, ToggleSwitch and Tooltip. The other 16 do not import it.
- React adds Badge, CheckboxNative, Chip, Header, NavigationMenu and Pagination. Container exists only in Svelte.
- React has 25 test files and story folders for 24 components, but only 2 MDX pages.
- Web Components are not part of this branch's React work.

## Decision

We propose that Design Atlas move to React-first, built on Radix primitives where interaction is complex, with Atlas CSS and tokens for styling. Simple components stay plain React. New components and fixes would land in React first, and React would define the component API.

Svelte would move to the background for now, without being removed or deprecated. We also intend to add Web Components support; how they will be built is still open.

This would replace the earlier direction of Svelte as the source, with Web Components generated from it.

## Options considered

| Option | Remaining effort | Meets OSM for Cities request | Main benefit | Main cost |
| --- | --- | --- | --- | --- |
| A. Return to Svelte-first | Low for Svelte | Weakly | Keeps the Svelte API and CI coverage | Leaves the more advanced React work secondary |
| B. React-first with Radix (proposed) | Medium | Directly | Builds on existing code; Radix handles much of keyboard and focus behavior | Radix dependency; Svelte falls behind |
| C. React and Svelte in parallel | High | Partly | No framework is left behind | Splits limited capacity; APIs drift |
| D. Web Components first, wrapped for React | High | Indirectly | One implementation for many frameworks | Would redo existing React work |

## Trade-offs and developer risk

The main technical risk is no longer porting but verifying what was ported. The CI workflow runs Svelte tests and the Svelte Storybook accessibility tests, with no dedicated React test step. The last 50 commits on the branch have a single author, so continuity is a risk too.

| Risk | Likelihood (estimate) | Mitigation |
| --- | --- | --- |
| Svelte contributors lose interest or leave | Medium to high | Announce early, keep accepting Svelte fixes, invite them to review APIs |
| React depends on very few people | High | Name a second maintainer with OSM for Cities; publish starter issues |
| Regressions or accessibility gaps go unnoticed | High | Add React tests and accessibility checks to CI |
| Breaking changes hit React users (Button API was rebuilt) | Medium | Write migration notes in the release |
| Behavior differs between Svelte and React | Medium | Document the React API and list known gaps |

Open question: how many active developers does each framework have today, and who would leave or join?

## Consequences

- **Easier:** delivering to OSM for Cities and using the React and Radix ecosystem.
- **Harder:** keeping Svelte at parity; its users should expect slower updates.
- **Unchanged:** Figma and design tokens remain shared across frameworks.
- **To revisit:** Svelte's role, and how to build Web Components. Radix is React-only, so it will not carry over to a native Web Components version.

## Action items

- [ ] Confirm with OSM for Cities which components it needs, its React version and deadline
- [ ] Add React build, tests and Storybook accessibility checks to CI
- [ ] Write the missing MDX docs, and stories for Button and CloseButton
- [ ] Check the React components against Figma
- [ ] Merge react-components and publish migration notes
- [ ] State the Svelte maintenance policy in the README
- [ ] Count active contributors and ask them about the change
- [ ] Write a follow-up ADR for Web Components

## Related records

- [Multi-framework support and React](https://claude.ai/artifact/C4AYbkKWzUJU3Cff1nYpu6)
- [Storybook per framework](https://claude.ai/artifact/CnXFFWxsvqmvps9DVVrYhf)
- [Use of LLMs in Atlas](https://claude.ai/artifact/N4EAJvPCxdpukkDdvQdr5q)
- [Internationalization and translation](https://claude.ai/artifact/CVxxHqdMNvx4VE4fHenZuh)
