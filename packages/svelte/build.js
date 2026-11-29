import {
  readdirSync,
  copyFileSync,
  writeFileSync,
  readFileSync,
  mkdirSync,
  existsSync,
  statSync,
} from "fs";
import { join, relative } from "path";
import { sveld } from "sveld";

const srcLibDir = "./src/lib";
const distDir = "./dist";
mkdirSync(distDir, { recursive: true });

/** @type {{ name: string, relPath: string }[]} */
const componentExports = [];
const INTERNAL_COMPONENTS = new Set(["AtlCloseButton.svelte"]);

/**
 * Recursively copies files from `srcDir` into `targetDir` and collects
 * all `Atl*.svelte` components for `dist/index.js` and `dist/index.d.ts`.
 */
function copyDirRecursive(srcDir, targetDir) {
  mkdirSync(targetDir, { recursive: true });
  for (const entry of readdirSync(srcDir)) {
    const srcPath = join(srcDir, entry);
    const targetPath = join(targetDir, entry);
    const stats = statSync(srcPath);

    if (stats.isDirectory()) {
      copyDirRecursive(srcPath, targetPath);
    } else if (
      entry.endsWith(".svelte") ||
      entry.endsWith(".js") ||
      entry.endsWith(".ts")
    ) {
      if (srcDir === srcLibDir && entry === "index.js") {
        continue;
      }
      copyFileSync(srcPath, targetPath);
      if (
        entry.endsWith(".svelte") &&
        entry.startsWith("Atl") &&
        !INTERNAL_COMPONENTS.has(entry)
      ) {
        const relPath = relative(srcLibDir, srcPath).replace(/\\/g, "/");
        componentExports.push({
          name: entry.replace(".svelte", ""),
          relPath,
        });
      }
    }
  }
}

if (existsSync(srcLibDir)) {
  copyDirRecursive(srcLibDir, distDir);
}

componentExports.sort((a, b) => a.name.localeCompare(b.name));

// Generate dist/index.js that exports all components, i18n helpers, and truncate action
let indexContent = "";
for (const { name, relPath } of componentExports) {
  indexContent += `export { default as ${name} } from './${relPath}';\n`;
}
indexContent += `export { ATL_LOCALE_CONTEXT_KEY, defaultMessagesEn, exampleMessagesPtBr, mergeMessages, getAtlLocale } from './i18n/messages.js';\n`;
indexContent += `export { truncate } from './Truncate/truncate.js';\n`;

writeFileSync(join(distDir, "index.js"), indexContent);

// Run sveld to generate TypeScript declarations (dist/*.d.ts) and COMPONENT_API.json
await sveld({
  entry: "./dist/index.js",
  types: true,
  typesOptions: {
    outDir: "./dist",
  },
  json: true,
  jsonOptions: {
    outFile: "./COMPONENT_API.json",
  },
  glob: false,
});

// Emit TypeScript declarations for i18n helpers and truncate action
writeFileSync(
  join(distDir, "i18n/messages.d.ts"),
  `export declare const ATL_LOCALE_CONTEXT_KEY: symbol;
export declare const defaultMessagesEn: Readonly<Record<string, unknown>>;
export declare const exampleMessagesPtBr: Readonly<Record<string, unknown>>;
export declare function mergeMessages(overrides?: Record<string, unknown>): Record<string, unknown>;
export declare function getAtlLocale(): { locale: string; dir: "ltr" | "rtl"; messages: Record<string, any> };
`,
);

writeFileSync(
  join(distDir, "Truncate/truncate.d.ts"),
  `export declare function truncate(
  node: HTMLElement,
  params?: { clamp?: "end" | "front"; lines?: number; disabled?: boolean }
): {
  update(params: { clamp?: "end" | "front"; lines?: number; disabled?: boolean }): void;
  destroy(): void;
};
`,
);

console.log("✅ Svelte package built successfully!");
console.log("📁 Generated files in ./dist/ and ./COMPONENT_API.json");
console.log(`📦 Built ${componentExports.length} Svelte components`);
