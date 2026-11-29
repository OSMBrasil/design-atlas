import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { compile } from "svelte/compiler";
import { render } from "svelte/server";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, "../..");
const srcLibRoot = resolve(pkgRoot, "src/lib");
const cacheRoot = resolve(pkgRoot, "node_modules/.cache/ssr-tests");

const compiledFileCache = new Map();

function compileSvelteToFile(absPath) {
  if (compiledFileCache.has(absPath)) {
    return compiledFileCache.get(absPath);
  }

  const source = readFileSync(absPath, "utf8");
  const { js } = compile(source, {
    filename: absPath,
    generate: "server",
    css: "injected",
  });

  const relFromLib = relative(srcLibRoot, absPath);
  const outPath = resolve(cacheRoot, `${relFromLib}.mjs`);
  mkdirSync(dirname(outPath), { recursive: true });

  const baseDir = dirname(absPath);
  const importRegex = /(from\s+["'])(\.\.?\/[^"']+)(["'])/g;
  let rewritten = js.code;

  for (const match of js.code.matchAll(importRegex)) {
    const [, prefix, specifier, suffix] = match;
    const targetPath = resolve(baseDir, specifier);
    if (specifier.endsWith(".svelte")) {
      const childOut = compileSvelteToFile(targetPath);
      rewritten = rewritten.replace(
        match[0],
        `${prefix}${pathToFileURL(childOut).href}${suffix}`,
      );
    } else {
      rewritten = rewritten.replace(
        match[0],
        `${prefix}${pathToFileURL(targetPath).href}${suffix}`,
      );
    }
  }

  writeFileSync(outPath, rewritten, "utf8");
  compiledFileCache.set(absPath, outPath);
  return outPath;
}

export async function loadSsrComponent(relPath) {
  const absPath = resolve(srcLibRoot, relPath);
  const outPath = compileSvelteToFile(absPath);
  const mod = await import(`${pathToFileURL(outPath).href}?t=${Date.now()}`);
  return mod.default;
}

export async function renderSsr(relPath, props = {}) {
  const Component = await loadSsrComponent(relPath);
  return render(Component, { props });
}

export function compileClient(relPath) {
  const absPath = resolve(srcLibRoot, relPath);
  const source = readFileSync(absPath, "utf8");
  return compile(source, {
    filename: absPath,
    generate: "client",
  });
}
