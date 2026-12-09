---
title: "Breakpoint"
---

Atlas has three screen sizes. The `screen-*` tokens change value at each breakpoint, so a layout built with them adapts on its own.

| Screen | Applies when | Columns | Gutter | Margin |
| --- | --- | --- | --- | --- |
| Desktop | width is 90rem (1440px) or more | 12 | `spacing-24` (24px) | `spacing-96` (96px) |
| Tablet | width is under 90rem (1440px) | 12 | `spacing-16` (16px) | `spacing-24` (24px) |
| Phone | width is under 46.5rem (744px) | 2 | `spacing-16` (16px) | `spacing-16` (16px) |

## Tokens

| Token | Use |
| --- | --- |
| `screen-count` | Number of grid columns. |
| `screen-gutter` | Space between columns. |
| `screen-margin` | Space between the grid and the edge of the screen. |
| `screen-min-width` | Reference width of the screen size in the Figma grids. |
| `screen-min-height` | Reference height of the screen size in the Figma grids. |

<style>
	.sl-markdown-content table code { white-space: nowrap; }
</style>
