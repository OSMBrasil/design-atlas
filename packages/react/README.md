# @design-atlas/react

React components for the Design Atlas design system.

## Installation

```bash
pnpm add @design-atlas/react
```

Peer dependencies: `react >= 18` and `react-dom >= 18`.

## Setup

Import the component styles once at your app entry, together with the Design Atlas tokens/CSS (`@design-atlas/css`):

```tsx
import "@design-atlas/react/index.css";
```

## Usage

```tsx
import {
  AtlButton,
  AtlHeader,
  AtlNavigationMenu,
  AtlNavigationMenuList,
  AtlNavigationMenuItem,
  AtlNavigationMenuLink,
} from "@design-atlas/react";

export function App() {
  return (
    <AtlHeader
      title="OpenHistoricMap"
      brandHref="/"
      navigation={
        <AtlNavigationMenu aria-label="Main navigation">
          <AtlNavigationMenuList>
            <AtlNavigationMenuItem>
              <AtlNavigationMenuLink href="/about">About</AtlNavigationMenuLink>
            </AtlNavigationMenuItem>
          </AtlNavigationMenuList>
        </AtlNavigationMenu>
      }
      actions={<AtlButton>Login</AtlButton>}
    />
  );
}
```

## Components

`AtlAccordion`, `AtlBadge`, `AtlButton` (`variant`: `solid` | `outline` | `ghost`; `tone`: `accent` | `neutral` | `danger`; `size`: `sm` | `md` | `lg`), `AtlButtonGroup`, `AtlCheckbox`, `AtlChip`, `AtlCloseButton`, `AtlField`, `AtlHeader`, `AtlIcon`, `AtlLabel`, `AtlLink`, `AtlLocaleProvider`, `AtlMenu` / `AtlMenuButton`, `AtlMessage`, `AtlMultiSelect`, `AtlNavigationMenu`, `AtlPagination`, `AtlRadio`, `AtlSelect`, `AtlTabs`, `AtlTextArea`, `AtlTextInput`, `AtlToggleButton` / `AtlToggleGroup`, `AtlToggleSwitch`, `AtlTooltip`, `AtlTruncate`.

Browse live examples in the React Storybook (`apps/storybook-react`).

## License

MIT
