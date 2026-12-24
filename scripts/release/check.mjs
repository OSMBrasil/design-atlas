#!/usr/bin/env node

import { execSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const BETA_TAG = "beta";
const isPrerelease = (version) => version.includes("-");
const isBeta = (version) => version.split("-")[1]?.startsWith(`${BETA_TAG}.`) ?? false;

export function findProblems({ branch, pre, packages }) {
  const problems = [];
  const unpublished = packages.filter((pkg) => !pkg.published.includes(pkg.version));

  if (pre) {
    if (branch !== "develop") {
      problems.push(`Betas ship from develop, not ${branch}. For a stable release, run \`pnpm changeset pre exit\` first.`);
    }
    if (pre.mode !== "pre" || pre.tag !== BETA_TAG) {
      problems.push(`.changeset/pre.json must have mode "pre" and tag "${BETA_TAG}" (found "${pre.mode}" and "${pre.tag}").`);
    }
    for (const { name, version } of unpublished) {
      if (!isBeta(version)) {
        problems.push(`${name}@${version} is not a beta version. Merge a version pull request first.`);
      }
    }
    for (const { name, published } of packages) {
      if (!published.some((version) => !isPrerelease(version))) {
        problems.push(`${name} has no stable version on npm, so a beta would become its "latest". Publish a stable placeholder first.`);
      }
    }
  } else {
    if (branch !== "main") {
      problems.push(`Stable releases ship from main, not ${branch}.`);
    }
    for (const { name, version } of packages) {
      if (isPrerelease(version)) {
        problems.push(`${name}@${version} is a prerelease and would be published as "latest".`);
      }
    }
  }

  if (unpublished.length === 0) {
    problems.push("Every package version is already on npm. Merge a version pull request first.");
  }

  return problems;
}

async function publishedVersions(name) {
  const response = await fetch(`https://registry.npmjs.org/${name.replace("/", "%2f")}`);
  if (response.status === 404) return [];
  if (!response.ok) throw new Error(`npm returned ${response.status} for ${name}`);
  return Object.keys((await response.json()).versions ?? {});
}

async function main() {
  const root = fileURLToPath(new URL("../..", import.meta.url));
  const readJson = (...path) => JSON.parse(readFileSync(join(root, ...path), "utf8"));

  const branch =
    process.env.GITHUB_REF_NAME ??
    execSync("git branch --show-current", { cwd: root, encoding: "utf8" }).trim();
  const pre = existsSync(join(root, ".changeset/pre.json")) ? readJson(".changeset/pre.json") : null;
  const packages = await Promise.all(
    readdirSync(join(root, "packages"))
      .filter((dir) => existsSync(join(root, "packages", dir, "package.json")))
      .map((dir) => readJson("packages", dir, "package.json"))
      .filter((pkg) => !pkg.private)
      .map(async ({ name, version }) => ({ name, version, published: await publishedVersions(name) }))
  );

  const problems = findProblems({ branch, pre, packages });
  if (problems.length > 0) {
    console.error(`❌ Release blocked:\n${problems.map((problem) => `- ${problem}`).join("\n")}`);
    process.exit(1);
  }
  console.log(`✅ Ready to publish from ${branch} under the "${pre ? BETA_TAG : "latest"}" tag`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
