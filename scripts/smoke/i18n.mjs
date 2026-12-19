#!/usr/bin/env node

import { execSync } from "child_process";
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from "fs";
import { basename, dirname, join } from "path";
import { tmpdir } from "os";

const packageName = "@design-atlas/i18n";
const root = process.cwd();
const { version } = JSON.parse(
  readFileSync(join(root, "packages/i18n/package.json"), "utf8")
);
const tarballPath = join(
  root,
  "dist-tarballs",
  `${packageName.replace("@", "").replace("/", "-")}-${version}.tgz`
);
const tempDir = mkdtempSync(join(tmpdir(), "smoke-i18n-"));

try {
  console.log(`🧪 Testing ${packageName}...`);
  // Relative name: GNU tar reads "C:..." as a remote host on Windows.
  const entries = execSync(`tar -tzf ${basename(tarballPath)}`, {
    cwd: dirname(tarballPath),
    encoding: "utf8",
  }).split(/\r?\n/);
  for (const file of ["package/README.md", "package/LICENSE", "package/src/index.d.ts"]) {
    if (!entries.includes(file)) throw new Error(`${file} missing from tarball`);
  }
  process.chdir(tempDir);
  writeFileSync(
    "package.json",
    JSON.stringify({ name: "smoke-test-i18n", private: true, type: "module" })
  );
  execSync(`pnpm add file:${tarballPath}`, { stdio: "inherit" });
  writeFileSync(
    "check.mjs",
    `import { defaultMessagesEn, mergeMessages, ATL_LOCALE_CONTEXT_KEY } from "${packageName}";
if (!defaultMessagesEn || typeof mergeMessages !== "function" || typeof ATL_LOCALE_CONTEXT_KEY !== "symbol") {
  throw new Error("i18n exports missing");
}
const merged = mergeMessages({ common: { close: "Fechar" } });
if (merged.common.close !== "Fechar") throw new Error("mergeMessages override did not win");
if (merged.alert.dismiss !== defaultMessagesEn.alert.dismiss) throw new Error("mergeMessages dropped a default");
`
  );
  execSync("node check.mjs", { stdio: "inherit" });
  console.log("✅ i18n smoke ok");
} catch (error) {
  console.error("❌ i18n smoke test failed:", error.message);
  process.exit(1);
} finally {
  process.chdir(root);
  rmSync(tempDir, { recursive: true, force: true });
}
