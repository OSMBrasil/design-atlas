/**
 * Builds the CSS custom properties in packages/css/src from the Figma
 * token sets exported by Tokens Studio to src/tokens, using Style Dictionary.
 * Also writes dist/tokens.css and dist/tokens.json for this package's exports.
 *
 *   _variables.css  core primitives + screen tokens (desktop in :root,
 *                   tablet/phone overrides in media queries)
 *   theme.css       semantic tokens; light/dark pairs become light-dark()
 *
 * Semantic tokens keep references to primitives as var(--...).
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import StyleDictionary from 'style-dictionary';
import { formattedVariables, getReferences, usesReferences } from 'style-dictionary/utils';
import { register } from '@tokens-studio/sd-transforms';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, '../css/src');
const srcDir = join(root, 'src/tokens');
const distDir = join(root, 'dist');
const readJson = (file) => JSON.parse(readFileSync(join(srcDir, file), 'utf8'));
// Token sets as exported by Tokens Studio (one file per set, order in $metadata.json).
const { tokenSetOrder } = readJson('$metadata.json');
const raw = Object.fromEntries(tokenSetOrder.map((set) => [set, readJson(`${set}.json`)]));

register(StyleDictionary);

/** Names that differ from the token path (typos or legacy names kept stable). */
const NAME_FIXES = { visted: 'visited', sucess: 'success' };
/** Whole-name renames that keep the published CSS API stable. */
const NAME_RENAMES = { 'border-width-05': 'border-width-04' };

/*
 * Figma export fixes. Figma stores line heights and opacities as plain numbers
 * (125 = 125%, 10 = 10%) and the Tokens Studio export turns them into rem
 * (125 / 16 = 7.813rem). Figma variables also hold a single font name.
 */
const FONT_FALLBACKS = {
  Inter: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Lato, Helvetica, Arial, sans-serif",
};
const hasScope = (token, scope) => token.$extensions?.['com.figma.scopes']?.includes(scope);
const remToPercentRatio = (value) => {
  const rem = String(value).match(/^(-?[\d.]+)rem$/);
  return rem ? String(Math.round((Number(rem[1]) * 16) / 100 * 100) / 100) : value;
};

StyleDictionary.registerTransform({
  name: 'value/atlas-figma-ratio',
  type: 'value',
  filter: (token) => hasScope(token, 'LINE_HEIGHT') || hasScope(token, 'OPACITY'),
  transform: (token) => remToPercentRatio(token.$value),
});

/** Typos in exported values; remove an entry once it is fixed in Figma. */
const VALUE_FIXES = { defaulft: 'default' };

StyleDictionary.registerTransform({
  name: 'value/atlas-value-fixes',
  type: 'value',
  filter: (token) => typeof token.$value === 'string' && token.$value in VALUE_FIXES,
  transform: (token) => VALUE_FIXES[token.$value],
});

StyleDictionary.registerTransform({
  name: 'value/atlas-font-fallbacks',
  type: 'value',
  filter: (token) => hasScope(token, 'FONT_FAMILY'),
  transform: (token) => FONT_FALLBACKS[token.$value] ?? token.$value,
});

StyleDictionary.registerTransform({
  name: 'name/atlas',
  type: 'name',
  transform: (token, options) => {
    // Names come from the token path, not from Figma's Web code syntax, which is
    // incomplete and has mistakes (e.g. olive.400 -> "--olive-100").
    let path = [...token.path];
    if (path[0] === 'colors') path = path.slice(path[1] === 'base' ? 2 : 1);
    if (path[0] === 'typography') path = path.slice(1);
    // "color.color-subtle" -> "color-subtle"
    path = path.filter((seg, i) => !(i < path.length - 1 && path[i + 1].startsWith(`${seg}-`)));
    // Only the tokens being built get the platform prefix, not the ones they reference.
    const prefix = options?.prefix && token.isSource ? [options.prefix] : [];
    const name = [...prefix, ...path]
      .join('-')
      .replace(/-{2,}/g, '-')
      .replace(/[a-z]+/g, (word) => NAME_FIXES[word] ?? word);
    return NAME_RENAMES[name] ?? name;
  },
});

// Write each token set to its own file so Style Dictionary can tell
// included (core) tokens from source tokens.
const tmp = mkdtempSync(join(tmpdir(), 'atlas-tokens-'));
const setFile = (set) => {
  const file = join(tmp, `${set.replace('/', '-')}.json`);
  let tokens = raw[set];
  // Screen backgrounds are theme concerns (and desktop points at a missing bgn.primary).
  if (set.startsWith('screens/')) tokens = Object.fromEntries(Object.entries(tokens).filter(([, t]) => t.$type !== 'color'));
  writeFileSync(file, JSON.stringify(tokens));
  return file;
};

async function load(include, source, prefix) {
  const sd = new StyleDictionary({
    include: include.map(setFile),
    source: source.map(setFile),
    usesDtcg: true,
    preprocessors: ['tokens-studio'],
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: {
      css: {
        prefix,
        transformGroup: 'tokens-studio',
        transforms: ['name/atlas', 'value/atlas-figma-ratio', 'value/atlas-font-fallbacks', 'value/atlas-value-fixes'],
      },
    },
  });
  return sd.getPlatformTokens('css');
}

/** Section label used as a comment, e.g. colors.olive.100 -> "olive". */
const groupOf = (token) => {
  const path = token.path.slice(0, -1);
  if (path[0] === 'colors' || path[0] === 'typography') path.shift();
  return path.join(' ') || 'screen';
};

/** Map of name -> { value, group, description }, in token order, keeping references as var(). */
function variables(dictionary, tokens) {
  const css = formattedVariables({
    format: 'css',
    dictionary: { ...dictionary, allTokens: tokens },
    outputReferences: true,
    usesDtcg: true,
  });
  const values = new Map();
  for (const line of css.split('\n')) {
    const m = line.match(/^\s*--([\w-]+):\s*(.*?);(\s*\/\*.*\*\/)?$/);
    if (m) values.set(m[1], m[2]);
  }
  return new Map(
    tokens.map((t) => [t.name, { value: values.get(t.name), group: groupOf(t), description: t.$description }]),
  );
}

/** Writes a rule with a comment heading each group and token descriptions inline. */
function block(selector, map, indent = '', head = []) {
  const lines = head.map((l) => `${indent}  ${l}`);
  let group;
  for (const [name, { value, group: g, description }] of map) {
    if (g !== group) {
      if (lines.length) lines.push('');
      lines.push(`${indent}  /* ${g} */`);
      group = g;
    }
    if (description) {
      // One-line comment above the variable; drop list dashes and line breaks from Figma notes.
      const text = description
        .replace(/\*\//g, '')
        .split(/\n+/)
        .map((l) => l.replace(/^\s*-\s*/, '').trim())
        .filter(Boolean)
        .join('; ');
      // Short notes (contrast ratings such as "AA") stay inline.
      if (text.length <= 12) {
        lines.push(`${indent}  --${name}: ${value}; /* ${text} */`);
        continue;
      }
      lines.push(`${indent}  /* ${text} */`);
    }
    lines.push(`${indent}  --${name}: ${value};`);
  }
  return `${indent}${selector} {\n${lines.join('\n')}\n${indent}}`;
}

const isComposite = (t) => t.$type === 'typography';
const refsSource = (t, dictionary) =>
  usesReferences(t.original.$value) &&
  getReferences(t.original.$value, dictionary.tokens, { usesDtcg: true }).some((r) => r.isSource);

const banner = (title) =>
  `/**\n * Design Atlas - ${title}\n * Do not edit directly: generated by packages/tokens/scripts/build-style-dictionary.js\n */\n`;

try {
  const light = await load(['core/global'], ['theme/light']);
  const dark = await load(['core/global'], ['theme/dark']);

  // Primitives: core tokens that do not depend on the theme.
  const primitives = light.allTokens.filter(
    (t) => !t.isSource && !isComposite(t) && !refsSource(t, light),
  );
  // Core tokens that point at theme tokens (e.g. border.style) live in theme.css.
  const themed = (d) => [
    ...d.allTokens.filter((t) => t.isSource),
    ...d.allTokens.filter((t) => !t.isSource && !isComposite(t) && refsSource(t, d)),
  ];

  const lightVars = variables(light, themed(light));
  const darkVars = variables(dark, themed(dark));
  const theme = new Map();
  for (const [name, entry] of lightVars) {
    const darkValue = darkVars.get(name)?.value;
    if (darkValue === undefined) console.warn(`⚠️  --${name} has no dark value`);
    const value =
      darkValue === undefined || darkValue === entry.value ? entry.value : `light-dark(${entry.value}, ${darkValue})`;
    theme.set(name, { ...entry, value });
  }
  for (const name of darkVars.keys()) {
    if (!lightVars.has(name)) console.warn(`⚠️  --${name} only exists in dark theme (skipped)`);
  }

  // Screens: desktop is the default, tablet/phone override below the previous min-width.
  const screens = ['desktop', 'tablet', 'phone'];
  const screenData = [];
  for (const screen of screens) {
    const d = await load(['core/global', 'theme/light'], [`screens/${screen}`], 'screen');
    const tokens = d.allTokens.filter((t) => t.isSource && t.$type !== 'color');
    const minWidth = tokens.find((t) => t.path.join('.') === 'min-width')?.$value;
    const vars = variables(d, tokens);
    for (const entry of vars.values()) entry.group = `screen ${screen}`;
    screenData.push({ screen, vars, minWidth });
  }

  const [desktop, ...smaller] = screenData;
  let variablesCss = `${banner('Primitive Tokens')}\n${block(':root', variables(light, primitives))}\n`;
  variablesCss += `\n${block(':root', desktop.vars)}\n`;
  smaller.forEach((s, i) => {
    const breakpoint = screenData[i].minWidth;
    variablesCss += `\n/* ${s.screen} */\n@media (width < ${breakpoint}) {\n${block(':root', s.vars, '  ')}\n}\n`;
  });

  // CSS-only tokens that Figma variables cannot express (shadows, composite borders).
  const cssOnly = (file) => `\n${readFileSync(join(root, 'src/css', file), 'utf8').trim()}\n`;
  variablesCss += cssOnly('variables.css');
  const themeCss = `${banner('Semantic Theme Tokens')}\n${block(':root', theme, '', ['color-scheme: light dark;'])}\n${cssOnly('theme.css')}`;

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, '_variables.css'), variablesCss);
  writeFileSync(join(outDir, 'theme.css'), themeCss);

  // Package exports: "." -> all token sets, "./css" -> primitives + theme.
  mkdirSync(distDir, { recursive: true });
  writeFileSync(join(distDir, 'tokens.json'), `${JSON.stringify(raw, null, 2)}\n`);
  writeFileSync(join(distDir, 'tokens.css'), `${variablesCss}\n${themeCss}`);
  console.log(`✅ Wrote ${primitives.length + screenData.reduce((n, s) => n + s.vars.size, 0)} primitives to _variables.css`);
  console.log(`✅ Wrote ${theme.size} semantic tokens to theme.css`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
