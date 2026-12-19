import { createElement, useEffect, useState, type ReactNode } from "react";
import type { Preview } from "@storybook/react-vite";
import { addons } from "storybook/preview-api";
import { themes } from "storybook/theming";
import { icons } from "@design-atlas/ms-icons";
import { AtlLocaleProvider } from "@atlas/LocaleProvider";
import "@design-atlas/css/atl-style.css";
import "./preview.css";
import { AtlasDocsContainer, DocsPage } from "./DocsPage";

// "system" follows the OS / browser preference via color-scheme: light dark.
type Theme = "light" | "dark" | "system";
type Direction = "ltr" | "rtl";

const THEME_STORAGE_KEY = "atlas-sb-theme";
const DIR_STORAGE_KEY = "atlas-sb-dir";
const PREVIEW_STATE_EVENT = "atlas/preview-state";

function readStored<T extends string>(key: string, fallback: T): T {
  try {
    return (sessionStorage.getItem(key) as T) || fallback;
  } catch {
    return fallback;
  }
}

let currentTheme: Theme =
  typeof window !== "undefined"
    ? readStored<Theme>(THEME_STORAGE_KEY, "system")
    : "system";

let currentDirection: Direction =
  typeof window !== "undefined"
    ? readStored<Direction>(DIR_STORAGE_KEY, "ltr")
    : "ltr";

// Apply Atlas theme and text direction strictly to the component preview area
// (via data-atl-theme, data-atl-view, and dir on .docs-story / #storybook-root),
// keeping Storybook's own Docs & Controls UI unaffected.
const applyPreviewState = (
  theme?: Theme,
  direction?: Direction,
  viewMode?: string,
) => {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme) {
    currentTheme = theme;
    root.dataset.atlTheme = theme;
  }
  if (viewMode) {
    root.dataset.atlView = viewMode;
  }
  if (direction) {
    currentDirection = direction;
    root.dataset.atlDir = direction;
    const storyRoot = document.getElementById("storybook-root");
    if (storyRoot) storyRoot.setAttribute("dir", direction);
    document
      .querySelectorAll(".docs-story")
      .forEach((el) => el.setAttribute("dir", direction));
  }
};

// Update DOM in 0ms via channel without triggering Storybook's globals remount/loading cycle.
if (typeof document !== "undefined") {
  applyPreviewState(currentTheme, currentDirection);
  try {
    const channel = addons.getChannel();
    channel.on(
      PREVIEW_STATE_EVENT,
      ({ theme, direction }: { theme?: Theme; direction?: Direction }) => {
        applyPreviewState(theme, direction);
      },
    );
  } catch {
    // Channel not initialized outside preview runtime.
  }
}

// Menus open in a portal, outside the story's `dir`; the provider tells them the direction.
function PreviewDirection({ children }: { children?: ReactNode }) {
  const [dir, setDir] = useState(currentDirection);
  useEffect(() => {
    const channel = addons.getChannel();
    const update = () => setDir(currentDirection);
    channel.on(PREVIEW_STATE_EVENT, update);
    update();
    return () => channel.off(PREVIEW_STATE_EVENT, update);
  }, []);
  return createElement(AtlLocaleProvider, { dir, style: { display: "contents" } }, children);
}

// The Docs page theme is picked once on load from the browser/OS preference
// (Storybook does not switch it live; reload after changing the OS theme).
const prefersDark =
	typeof window !== "undefined" &&
	window.matchMedia?.("(prefers-color-scheme: dark)").matches;

// Every icon prop (`icon`, `startIcon`, `endIcon`, ...) gets a select with the
// available @design-atlas/ms-icons names instead of a free text field.
const iconNames = Object.keys(icons).sort();

const preview: Preview = {
  tags: ["autodocs"],
  argTypesEnhancers: [
    (context) => {
      // An enhancer returns the whole argTypes object, so keep every other entry.
      const result: Record<string, unknown> = { ...context.argTypes };
      for (const [name, argType] of Object.entries(context.argTypes)) {
        if (!/^(icon|\w+Icon)$/.test(name)) continue;
        const { table, control } = argType as {
          table?: { disable?: boolean };
          control?: { type?: string } | string | false;
        };
        if (table?.disable) continue;
        // Boolean props that happen to end in `Icon` keep their own control.
        if ((typeof control === "string" ? control : control && control.type) === "boolean") continue;
        result[name] = {
          ...argType,
          control: { type: "select" },
          options: iconNames,
        };
      }
      return result;
    },
  ],
  decorators: [
    (story, context) => {
      applyPreviewState(currentTheme, currentDirection, context.viewMode);
      return createElement(PreviewDirection, null, story());
    },
  ],
  parameters: {
    docs: {
      theme: prefersDark ? themes.dark : themes.light,
      page: DocsPage,
      container: AtlasDocsContainer,
    },
    backgrounds: { disabled: true },
    a11y: {
      // 'todo' = informative mode: shows violations in panel without failing.
      test: "todo",
    },
  },
};

export default preview;
