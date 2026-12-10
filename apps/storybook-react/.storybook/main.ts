import type { StorybookConfig } from "@storybook/react-vite";
import { fileURLToPath } from "node:url";
import remarkGfm from "remark-gfm";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  addons: [
    "@storybook/addon-a11y",
    // Status badges (alpha, beta, deprecated...) from story tags.
    "storybook-addon-tag-badges",
    {
      name: "@storybook/addon-docs",
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
    "@storybook/addon-vitest",
  ],
  // React components only. Stories live in this app and import
  // components from packages/react/src via the "@atlas" alias (HMR without build).
  // Storybook 11 reads the sidebar order from main.ts, not from
  // parameters.options.storySort in preview.ts.
  storySorts: [{ method: "alphabetical" }],
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx|js|jsx)"],
  viteFinal: async (viteConfig) => {
    viteConfig.resolve ??= {};
    viteConfig.resolve.alias = {
      ...viteConfig.resolve.alias,
      "@atlas": fileURLToPath(
        new URL("../../../packages/react/src", import.meta.url),
      ),
    };
    viteConfig.server ??= {};
    viteConfig.server.watch = {
      ...viteConfig.server.watch,
      ignored: ["**/storybook-static/**"],
    };
    return viteConfig;
  },
};

export default config;
