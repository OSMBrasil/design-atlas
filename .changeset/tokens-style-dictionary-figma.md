---
"@design-atlas/tokens": minor
---

Figma is now the primary source of design tokens, built with Style Dictionary.

- Tokens come from the Tokens Studio export in `src/tokens/` (one file per set: `core/global`, `theme/light`, `theme/dark`, `screens/*`). The old `tokens.json`, `scripts/generate-css.js` and hand-written `src/variables.css` / `src/theme.css` were removed.
- `pnpm build` runs Style Dictionary (with `@tokens-studio/sd-transforms`) and writes `packages/css/src/_variables.css` and `packages/css/src/theme.css` directly, plus `dist/tokens.json` and `dist/tokens.css` for the package exports. Generated files have section comments and Figma descriptions.
- Semantic tokens reference primitives with `var(--...)`; light and dark values are combined with `light-dark()`.
- New screen tokens (`--screen-min-width`, `--screen-min-height`, `--screen-gutter`, `--screen-margin`, `--screen-count`): desktop in `:root`, tablet and phone overrides in media queries.
- New tokens from Figma: `--dimension-2`, `--spacing-2`, `--size-64`, `--border-width-4`, `--border-color-base-hover`, `--transparent`.
- Shadows (`--shadow-*`) and composite borders (`--border-style-*`) stay CSS-only in `src/css/`, since Figma variables cannot hold them.
- The build fixes Figma export issues: line heights and opacities exported as rem become unitless ratios, `Inter` gets its fallback font stack, and typos are corrected (`sucess` → `success`, `visted` → `visited`, `defaulft` → `default`). Existing CSS variable names are unchanged.
- Value changes from Figma: `--border-width-04` is now `0.031rem` (was `0.025rem`) and `--border-width-1` is `0.063rem`.
