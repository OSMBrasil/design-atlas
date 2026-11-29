import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, "..");
const repoRoot = resolve(pkgRoot, "../..");

const SCOPED_COMPONENTS = new Set([
  "AtlAccordion",
  "AtlAccordionItem",
  "AtlButton",
  "AtlButtonGroup",
  "AtlCheckbox",
  "AtlCheckboxGroup",
  "AtlContainer",
  "AtlField",
  "AtlIcon",
  "AtlIconButton",
  "AtlLabel",
  "AtlLink",
  "AtlLocaleProvider",
  "AtlMenu",
  "AtlMenuButton",
  "AtlMenuDivider",
  "AtlMenuItem",
  "AtlMessage",
  "AtlMultiSelect",
  "AtlRadio",
  "AtlRadioGroup",
  "AtlSelect",
  "AtlTab",
  "AtlTabContent",
  "AtlTabs",
  "AtlTextArea",
  "AtlTextInput",
  "AtlToggleSwitch",
  "AtlTooltip",
  "AtlTruncate",
]);

const apiPath = resolve(pkgRoot, "COMPONENT_API.json");
const api = JSON.parse(readFileSync(apiPath, "utf8"));

const esc = (val) =>
  String(val ?? "—")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, " ")
    .trim();

let md = `# Design Atlas — Component API Reference (Generated)\n\n`;
md += `> Generated automatically from \`packages/svelte/COMPONENT_API.json\` via \`packages/svelte/scripts/generate-api-docs.mjs\`.\n\n`;

const components = (api.components || [])
  .filter((c) => SCOPED_COMPONENTS.has(c.moduleName))
  .sort((a, b) => a.moduleName.localeCompare(b.moduleName));

for (const comp of components) {
  md += `## \`${comp.moduleName}\`\n\n`;
  const props = (comp.props || []).filter((p) => !p.name.startsWith("on"));
  const callbacks = (comp.props || []).filter((p) => p.name.startsWith("on"));

  if (props.length > 0) {
    md += `### Props\n\n`;
    md += `| Prop | Type | Default | Description |\n`;
    md += `| --- | --- | --- | --- |\n`;
    for (const p of props) {
      const name = p.isDeprecated ? `\`${p.name}\` *(deprecated)*` : `\`${p.name}\``;
      md += `| ${name} | \`${esc(p.type || "unknown")}\` | \`${esc(p.value ?? "undefined")}\` | ${esc(p.description)} |\n`;
    }
    md += `\n`;
  }

  if (callbacks.length > 0) {
    md += `### Events & Callbacks\n\n`;
    md += `| Callback | Type | Description |\n`;
    md += `| --- | --- | --- |\n`;
    for (const cb of callbacks) {
      md += `| \`${cb.name}\` | \`${esc(cb.type || "function")}\` | ${esc(cb.description)} |\n`;
    }
    md += `\n`;
  }
}

md += `## Accessibility Verification Matrix (First Wave)\n\n`;
md += `| Criterion | Status | Notes |\n`;
md += `| --- | --- | --- |\n`;
md += `| Keyboard navigation | Verified (automated) | Covered by Storybook \`play\` interaction tests in Playwright Chromium |\n`;
md += `| Screen reader semantics (ARIA) | Verified (automated) | Covered by contract tests + Storybook axe-core (\`@storybook/addon-a11y\`); manual NVDA/VoiceOver pass pending |\n`;
md += `| Color contrast | Verified (automated) | Checked by axe-core in Storybook across light/dark themes |\n`;
md += `| Forced colors (\`forced-colors: active\`) | Not yet verified | Manual Windows High Contrast verification pending |\n`;
md += `| RTL layout (\`dir="rtl"\`) | Partially verified | Supported via logical CSS properties and Storybook Direction toolbar; full visual audit pending |\n`;
md += `| Reduced motion (\`prefers-reduced-motion\`) | Verified (code) | Transitions guarded in \`AtlMessage\` and CSS; manual OS toggle verification pending |\n`;

const outPath = resolve(repoRoot, "docs/component-api-reference.md");
writeFileSync(outPath, md, "utf8");
console.log(`✅ Generated ${outPath} (${components.length} components)`);
