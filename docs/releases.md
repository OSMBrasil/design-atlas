# Release Process

Nothing publishes on merge. A maintainer starts the [Release workflow](../.github/workflows/release.yml) by hand, and it publishes the versions already committed on the branch.

| Release | Branch | npm tag | Example |
| --- | --- | --- | --- |
| Beta | `develop` | `beta` | `0.2.0-beta.0` |
| Stable | `main` | `latest` | `0.2.0` |

Betas ship from `develop` because that is where the work to test is. `main` only holds stable releases.

## Add a changeset

Add one in the same pull request as any change to a published package, written for the people who use it:

```bash
pnpm changeset
```

- **patch** (0.1.0 → 0.1.1): bug fixes, small improvements
- **minor** (0.1.0 → 0.2.0): new features, and breaking changes while the version is below 1.0
- **major** (1.0.0 → 2.0.0): breaking changes from 1.0 on

## Publish a beta

`develop` is in changesets [pre mode](https://github.com/changesets/changesets/blob/main/docs/prereleases.md) (`.changeset/pre.json`), so versions get a `-beta.N` suffix.

1. On a branch from `develop`, run `pnpm version-packages`. Open a pull request with the versions and changelogs, and merge it.
2. In GitHub Actions, run **Release** on `develop`.

To install a beta: `pnpm add @design-atlas/react@beta @design-atlas/css@beta`.

## Publish a stable release

1. On a branch from `develop`, run `pnpm changeset pre exit`, then `pnpm version-packages`. Open a pull request and merge it.
2. Merge `develop` into `main` with a merge commit.
3. In GitHub Actions, run **Release** on `main`.

To start the next beta cycle, run `pnpm changeset pre enter beta` on a branch from `develop`.

## What the workflow checks

`pnpm release:check` runs before anything is installed or published. It stops the release when:

- a beta is started outside `develop`, or a stable release outside `main`
- a version does not match the release type, or is already on npm for every package
- a package has no stable version on npm yet. Changesets publishes later betas of such a package as `latest`, so it needs a stable placeholder (such as `0.0.0`) first

Then the workflow builds, runs `pnpm smoke:all` and publishes.
