---
title: "Developing with Atlas"
---

Atlas components are available for React in the `@design-atlas/react` package. The package is in an early version (0.x), so APIs can still change between releases.

## Install

```bash
pnpm add @design-atlas/react @design-atlas/css
```

The package needs `react` and `react-dom` 18 or later.

## Set up

Import the styles once, at the entry point of your app:

```tsx
import "@design-atlas/css/atl-reset.css";
import "@design-atlas/css";
import "@design-atlas/react/index.css";
```

`@design-atlas/css` brings the theme variables and the utility classes, and `atl-reset.css` a base reset. The component styles use these variables, so the light and dark themes work out of the box.

## Use a component

```tsx
import { AtlButton } from "@design-atlas/react";

export function SaveButton() {
	return <AtlButton>Save changes</AtlButton>;
}
```

Every component page in [Components](/components/) shows live examples with their code. [Storybook](https://github.com/OSMBrasil/design-atlas/tree/develop/apps/storybook-react) holds the full technical reference: every prop, state and keyboard behavior.

## Languages and reading direction

Wrap your app in `AtlLocaleProvider` to set the language and reading direction, and to translate the text that components show, such as the labels of close buttons:

```tsx
import { AtlLocaleProvider, exampleMessagesPtBr } from "@design-atlas/react";

<AtlLocaleProvider locale="pt-BR" dir="ltr" messages={exampleMessagesPtBr}>
	<App />
</AtlLocaleProvider>
```

Without the provider, components use English and left-to-right.

## Naming convention

- **React components** use PascalCase with the `Atl` prefix: `AtlButton`, `AtlTextInput`.
- **CSS classes** use kebab-case with the `.atl-` prefix: `.atl-button`, `.atl-field`.
- **Web components** are planned and will use kebab-case tags with the `atl-` prefix: `<atl-button>`.

## Report a problem

Found a bug or missing feature? [Open an issue](https://github.com/OSMBrasil/design-atlas/issues/new) on GitHub. To help build Atlas, read [Contributing](/contributing/).
