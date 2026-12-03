#!/usr/bin/env node

import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

const root = process.cwd();
const cssDistDir = join(root, 'packages/css/dist');
const componentDirs = [
  { dir: join(root, 'packages/svelte/src/lib'), exts: ['.svelte'] },
  { dir: join(root, 'packages/react/src'), exts: ['.css'] },
];

console.log('🧪 Running CSS smoke test...');

function walk(dir, exts) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      out.push(...walk(full, exts));
    } else if (exts.some((ext) => name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

// 1. Verify built bundles exist and contain no @import
const styleCss = readFileSync(join(cssDistDir, 'atl-style.css'), 'utf8');
const resetCss = readFileSync(join(cssDistDir, 'atl-reset.css'), 'utf8');
for (const [file, content] of [
  ['atl-style.css', styleCss],
  ['atl-reset.css', resetCss],
]) {
  if (/@import\b/i.test(content)) {
    console.error(`❌ ${file} contains @import`);
    process.exit(1);
  }
}

// 2. Verify atl-style.css sections appear in the expected order
const sections = [
  '--dimension-',
  '--bgn-surface',
  '/* Utility classes */',
];
let lastIdx = -1;
for (const marker of sections) {
  const idx = styleCss.indexOf(marker);
  if (idx <= lastIdx) {
    console.error(`❌ Section "${marker}" missing or out of order in dist/atl-style.css`);
    process.exit(1);
  }
  lastIdx = idx;
}

// 3. Verify atl-reset.css keeps the minimal reset rules
for (const rule of ['box-sizing: border-box', 'margin: 0']) {
  if (!resetCss.includes(rule)) {
    console.error(`❌ atl-reset.css is missing "${rule}"`);
    process.exit(1);
  }
}

// 4. Verify every var(--x) without fallback in component styles is defined
const globalDefined = new Set(
  [...styleCss.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1])
);

const missing = [];
for (const { dir, exts } of componentDirs) {
  for (const file of walk(dir, exts)) {
    const content = readFileSync(file, 'utf8');
    const localDefined = new Set(
      [...content.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1])
    );

    for (const match of content.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,\s*([^)]+))?\)/g)) {
      const varName = match[1];
      const hasFallback = Boolean(match[2] && match[2].trim().length > 0);
      if (!hasFallback && !varName.startsWith('--radix-') && !globalDefined.has(varName) && !localDefined.has(varName)) {
        missing.push(`${file.replace(root, '')}: ${varName}`);
      }
    }
  }
}

if (missing.length > 0) {
  console.error('❌ Undefined CSS variables without fallback in component styles:');
  for (const item of missing) console.error(`   - ${item}`);
  process.exit(1);
}

console.log('✅ CSS smoke ok');
