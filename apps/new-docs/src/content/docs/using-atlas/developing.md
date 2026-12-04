---
title: "Developing"
---

### Atlas is not available yet!
But you can help Atlas come out — make a pull request on our [GitHub Repo](https://github.com/OSMBrasil/design-atlas)!

## Naming Convention

All packages, components, styles, and documentation in Design Atlas follow a strict naming convention:

1. **Framework Components (Svelte & React):** PascalCase with the `Atl` prefix — e.g., `AtlButton`, `AtlMessage`, `AtlTextInput`, `AtlContainer`.
2. **CSS Classes:** kebab-case with the `.atl-` prefix — e.g., `.atl-button`, `.atl-alert`, `.atl-field`.
   - Inside a component, scope styles under the root `.atl-<component>` class with native CSS nesting and short child/modifier classes (`> .control`, `> .label-text`, `&.sm`, `&.disabled`) — in both React and Svelte. Do not repeat BEM prefixes (`.atl-*__*`, `.atl-*--*`); existing Svelte BEM classes are migrated when a component is refactored.
3. **Web Components (Custom Elements, future/target):** kebab-case tag names with the `atl-` prefix — e.g., `<atl-button>`, `<atl-alert>`.
