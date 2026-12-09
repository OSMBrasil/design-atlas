# Contributing to Design Atlas

Thank you for contributing to Design Atlas! This guide covers our component API verification workflow with `sveld` and Changesets.

## Svelte Component API (`COMPONENT_API.json`)

`@design-atlas/svelte` uses [`sveld`](https://github.com/carbon-design-system/sveld) to generate TypeScript definitions and the machine-readable public API snapshot at `packages/svelte/COMPONENT_API.json`.

### Regenerating `COMPONENT_API.json`

Whenever you add, change, or deprecate a component prop, event/callback, slot/snippet, or context in `packages/svelte`:

```bash
pnpm --filter @design-atlas/svelte build
```

This rebuilds `packages/svelte/dist/`, updates TypeScript `.d.ts` definitions, and regenerates `packages/svelte/COMPONENT_API.json`.

If you also want to refresh the generated Markdown API reference (`docs/component-api-reference.md`), run:

```bash
node packages/svelte/scripts/generate-api-docs.mjs
```

### Verifying API Strictness & Diff in CI

CI runs:

```bash
pnpm --filter @design-atlas/svelte check:api
```

which executes:

```bash
sveld --entry ./dist/index.js --strict --check ./COMPONENT_API.json --types=false
```

CI will fail if:
1. **`--strict` diagnostics** are present (missing/uninferable prop types, unknown JSDoc tags, or untyped context values).
2. **`--check ./COMPONENT_API.json`** detects any uncommitted API drift between the built components and the committed `COMPONENT_API.json`.

### Relating `sveld --check` Semver Bumps to Changesets

When `sveld --check` detects public API changes against the committed `COMPONENT_API.json`, it classifies each change and suggests a semver bump (`patch`, `minor`, or `major`):

- **`major` (breaking):** Removing or renaming a prop/event/slot, narrowing a prop type, or changing a default in a breaking way. **Always** create a Changeset (`pnpm changeset`) matching the breaking change, and prefer keeping a `@deprecated` alias when possible.
- **`minor` (additive):** Adding a new component, prop, callback, or widening a prop type. Create a `minor` Changeset.
- **`patch` (docs/internal):** Fixing JSDoc descriptions, internal refactors, or bug fixes that do not alter the public API surface. Create a `patch` Changeset when shipping a user-facing fix.

Commit both the updated `packages/svelte/COMPONENT_API.json` and the corresponding `.changeset/*.md` file in the same PR.
