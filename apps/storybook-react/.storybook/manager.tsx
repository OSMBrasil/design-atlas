import React, { useState } from "react";
import { Select } from "storybook/internal/components";
import { addons, types, useStorybookApi } from "storybook/manager-api";
import { create } from "storybook/theming";
import {
  defaultConfig,
  type TagBadgeParameters,
} from "storybook-addon-tag-badges/manager-helpers";

// "system" follows the OS / browser preference via color-scheme: light dark.
type Theme = "light" | "dark" | "system";
type Direction = "ltr" | "rtl";

const THEME_STORAGE_KEY = "atlas-sb-theme";
const DIR_STORAGE_KEY = "atlas-sb-dir";
const PREVIEW_STATE_EVENT = "atlas/preview-state";

const SunSvg = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <circle cx="7" cy="7" r="2.75" stroke="currentColor" strokeWidth="1.3" />
    <path
      d="M7 1.25V2.5M7 11.5V12.75M1.25 7H2.5M11.5 7H12.75M2.93 2.93L3.82 3.82M10.18 10.18L11.07 11.07M11.07 2.93L10.18 3.82M3.82 10.18L2.93 11.07"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

const MoonSvg = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M11.75 8.6A4.9 4.9 0 0 1 5.4 2.25a4.9 4.9 0 1 0 6.35 6.35Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  </svg>
);

const SystemSvg = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.3" />
    <path d="M7 1.75a5.25 5.25 0 0 1 0 10.5Z" fill="currentColor" />
  </svg>
);

const THEME_ICONS: Record<Theme, React.ReactElement> = {
  system: SystemSvg,
  light: SunSvg,
  dark: MoonSvg,
};

const TransferSvg = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M2 4.5h10M9.5 2L12 4.5 9.5 7M12 9.5H2M4.5 7L2 9.5 4.5 12"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function syncPreviewIframeDom(theme?: Theme, direction?: Direction) {
  const iframe = document.getElementById(
    "storybook-preview-iframe",
  ) as HTMLIFrameElement | null;
  const doc = iframe?.contentDocument;
  if (!doc) return;

  const root = doc.documentElement;
  if (theme) {
    root.dataset.atlTheme = theme;
  }
  if (direction) {
    root.dataset.atlDir = direction;
    doc.getElementById("storybook-root")?.setAttribute("dir", direction);
    doc
      .querySelectorAll(".docs-story")
      .forEach((el) => el.setAttribute("dir", direction));
  }
}

function readStored<T extends string>(key: string, fallback: T): T {
  try {
    return (sessionStorage.getItem(key) as T) || fallback;
  } catch {
    return fallback;
  }
}

function ThemeSelector() {
  const api = useStorybookApi();
  const [theme, setTheme] = useState<Theme>(() =>
    readStored<Theme>(THEME_STORAGE_KEY, "system"),
  );

  return (
    <Select
      size="small"
      ariaLabel="Theme"
      icon={THEME_ICONS[theme] ?? SystemSvg}
      defaultOptions={theme}
      options={[
        { value: "system", title: "System", icon: SystemSvg },
        { value: "light", title: "Light", icon: SunSvg },
        { value: "dark", title: "Dark", icon: MoonSvg },
      ]}
      onSelect={(next) => {
        const value = (next as Theme) || "system";
        setTheme(value);
        try {
          sessionStorage.setItem(THEME_STORAGE_KEY, value);
        } catch {
          // Ignore storage restrictions.
        }
        syncPreviewIframeDom(value, undefined);
        api.getChannel()?.emit(PREVIEW_STATE_EVENT, { theme: value });
      }}
    />
  );
}

function DirectionSelector() {
  const api = useStorybookApi();
  const [direction, setDirection] = useState<Direction>(() =>
    readStored<Direction>(DIR_STORAGE_KEY, "ltr"),
  );

  return (
    <Select
      size="small"
      ariaLabel="Direction"
      icon={TransferSvg}
      defaultOptions={direction}
      options={[
        { value: "ltr", title: "LTR" },
        { value: "rtl", title: "RTL" },
      ]}
      onSelect={(next) => {
        const value = (next as Direction) || "ltr";
        setDirection(value);
        try {
          sessionStorage.setItem(DIR_STORAGE_KEY, value);
        } catch {
          // Ignore storage restrictions.
        }
        syncPreviewIframeDom(undefined, value);
        api.getChannel()?.emit(PREVIEW_STATE_EVENT, { direction: value });
      }}
    />
  );
}

addons.register("atlas/preview-controls", () => {
  addons.add("atlas/theme", {
    title: "Atlas Theme",
    type: types.TOOL,
    match: ({ tabId }) => !tabId,
    render: () => <ThemeSelector />,
  });

  addons.add("atlas/direction", {
    title: "Text Direction",
    type: types.TOOL,
    match: ({ tabId }) => !tabId,
    render: () => <DirectionSelector />,
  });
});

// AtlChip colors for the manager, which has no Atlas tokens, so the token
// values are written out. Warning: orange-100 / orange-700 (light),
// orange-700 / yellow-400 (dark). Error: red-200 / red-500 (light),
// brown-600 / red-400 (dark).
const managerPrefersDark =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-color-scheme: dark)").matches;

const chipWarning = managerPrefersDark
  ? { background: "#8f4d00", ink: "#ffdd6d" }
  : { background: "#fff5ea", ink: "#8f4d00" };

const chipError = managerPrefersDark
  ? { background: "#4c251b", ink: "#ff5252" }
  : { background: "#ffd2d2", ink: "#e02d2d" };

// Sidebar brand: project name plus a "Beta" chip in the AtlChip warning look.
// brandTitle is rendered as HTML when no brandImage is set.
const betaChip = `<span style="display:inline-block;margin-inline-start:8px;padding:2px 4px;border:1px solid ${chipWarning.ink};border-radius:100px;background:${chipWarning.background};color:${chipWarning.ink};font-size:12px;font-weight:400;line-height:1.2;vertical-align:middle">Beta</span>`;

// Status badges (storybook-addon-tag-badges): alpha uses the error chip,
// beta the warning chip; other tags keep the addon's defaults.
addons.setConfig({
  theme: create({
    base: managerPrefersDark ? "dark" : "light",
    brandTitle: `Design Atlas${betaChip}`,
    brandUrl: "./",
  }),
  tagBadges: [
    {
      tags: "alpha",
      badge: {
        text: "Alpha",
        shortText: "α",
        style: {
          backgroundColor: chipError.background,
          borderColor: chipError.ink,
          color: chipError.ink,
          borderRadius: "100px",
          fontSize: "12px",
          fontWeight: 400,
          lineHeight: 1.2,
          padding: "2px 4px",
        },
        tooltip: {
          title: "Alpha",
          desc: "API and look can still change.",
        },
      },
    },
    {
      tags: "beta",
      badge: {
        text: "Beta",
        shortText: "β",
        style: {
          backgroundColor: chipWarning.background,
          borderColor: chipWarning.ink,
          color: chipWarning.ink,
          borderRadius: "100px",
          fontSize: "12px",
          fontWeight: 400,
          lineHeight: 1.2,
          padding: "2px 4px",
        },
        tooltip: {
          title: "Beta",
          desc: "Ready to try. Small API and look changes can still happen.",
        },
      },
    },
    ...defaultConfig,
  ] satisfies TagBadgeParameters,
});
