---
title: "Contributing documentation"
---

Good documentation is as important as good code. This page explains how to change this site.

## Report and validate

Small fixes, such as a typo or a broken link, need no issue: open a pull request and describe the fix.

For anything larger, such as a new page or a rewrite, open an issue in the [Atlas repository](https://github.com/OSMBrasil/design-atlas/issues/new) first. Explain what is missing or wrong and what the finished page should contain. Existing work is listed under the [documentation label](https://github.com/OSMBrasil/design-atlas/labels/documentation).

Changes that affect the look or navigation of the site need a designer's review before you start.

## How the site is built

The site is built with [Astro Starlight](https://starlight.astro.build/) and lives in `apps/new-docs`:

| Path | What it holds |
| --- | --- |
| `src/content/docs/` | The pages, written in Markdown or MDX. |
| `src/components/demos/` | Live component examples. See [Component demos](/contributing/component-demos/). |
| `src/components/sandbox/` | The interactive sandbox at the top of each component page. |
| `src/overrides/` | Atlas versions of Starlight parts, such as the header and the page title. |
| `src/styles/atlas.css` | Site styles on top of the Atlas CSS. |
| `astro.config.mjs` | Site settings, including the sidebar. |

Before you start, set up your machine with [Getting started with development](/contributing/development-basics/).

## Writing tips

- **Follow the style guide.** Write with the [Voice and tone](/style-guide/voice-and-tone/) and [Writing for copy](/style-guide/writing-for-copy/) guidelines: short sentences, common words, sentence case.
- **Write in English.** All documentation is in English, so it reaches the widest audience and can be translated.
- **Copy the patterns around you.** Read the related pages and follow their structure, headings and components.
- **Link with site paths**, such as `/style-guide/accessibility/`, instead of full URLs.
- **Prefer live examples to images.** Screenshots of components go out of date; a live example always shows the current version.
- **Use the site components.** Use `Message` for notes and warnings, and `DoDont` for guidance:

```mdx
import Message from '~/components/Message.astro';

<Message kind="info" title="Note">
Text of the note.
</Message>
```

## Preview your changes

Preview every change, even a small one. Build the packages once, then start the site:

```bash
pnpm -r build
pnpm --filter @design-atlas/new-docs dev
```

The site reloads as you save pages. If you change a package, such as `@design-atlas/react`, rebuild it and restart the site.

### New pages

A new page appears in the sidebar only after you add it to `astro.config.mjs`, in the right group.

### Troubleshooting

- **Wrong Node version.** Run `nvm use` in the repository root to switch to the version in `.nvmrc`.
- **Missing or outdated dependencies.** Run `pnpm install`, especially after pulling changes.
- **Examples do not respond.** Rebuild `@design-atlas/react` and restart the dev server.
- **A page shows old content.** Stop the dev server and start it again.
