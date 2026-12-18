---
title: "Guiding principles"
---

## Who we serve

### Everyone, in any language, on any device

OpenStreetMap is made by and for people all over the world. Atlas sets a high bar for accessibility, internationalization and device support:

- **Accessibility.** Components aim for [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) level AA. See [Accessibility](/style-guide/accessibility/).
- **Languages.** Every user-facing string can be translated, and every component works in right-to-left languages. See [Bidirectionality](/style-guide/bidirectionality/).
- **Devices.** Components adapt to screen sizes from phones to desktops, and work with touch, mouse and keyboard.
- **Browsers.** Atlas targets the current versions of evergreen browsers (Chrome, Edge, Firefox and Safari). It uses modern CSS, such as nesting and logical properties, so older browsers are not supported.

### The OpenStreetMap community

Atlas is for the tools, websites and apps that the OpenStreetMap community builds: editors, map viewers, community portals and data tools. It stays free of any single product, so each project can adopt it without taking on another one's needs.

### People who use the library

Building an interface with Atlas should be quick and pleasant, for beginners and experts alike. When a choice has to be made, the library takes on the complexity so the people using it do not have to.

## How we work together

### In the open

Planning, decisions and discussion happen in public on [GitHub](https://github.com/OSMBrasil/design-atlas). Important technical decisions are recorded as [architecture decisions](https://github.com/OSMBrasil/design-atlas/tree/develop/docs/adr).

### Enable rather than enforce

Contributions are welcome from everyone. We write down how things work so that new people can contribute without asking for permission first. See [Contributing](/contributing/).

### Share knowledge

Anyone should be able to understand and influence how Atlas is designed, built and released. Knowledge that lives only in one person's head is a risk for the project.

## How we write code

### Small pieces that combine

Small components are easier to understand, test and reuse. Build larger patterns by combining them.

### Clear over clever

Code is read more often than it is written. Prefer the version that is easy to follow, even if it is longer.

### Familiar patterns

Use patterns the wider front-end community already knows, such as [Radix UI](https://www.radix-ui.com/) primitives for interactive components, and stay consistent with the rest of the library. Familiar code is easier to write, review and maintain.

### Accessible by default

Keyboard support, focus handling and accessible names are part of every component from the start, not added later. Consumers should get an accessible result without extra work.
