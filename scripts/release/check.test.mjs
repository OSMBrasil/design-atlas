import assert from "node:assert/strict";
import { test } from "node:test";
import { findProblems } from "./check.mjs";

const pre = { mode: "pre", tag: "beta" };
const pkg = (version, published = ["0.1.0"]) => ({ name: "@design-atlas/x", version, published });
const check = (branch, pre, ...packages) => findProblems({ branch, pre, packages }).join("\n");

test("allows a beta from develop", () => {
  assert.equal(check("develop", pre, pkg("0.2.0-beta.0")), "");
  assert.equal(check("develop", pre, pkg("0.2.0-beta.1"), pkg("0.1.0")), "");
});

test("allows a stable release from main", () => {
  assert.equal(check("main", null, pkg("0.2.0")), "");
});

test("blocks the wrong branch", () => {
  assert.match(check("main", pre, pkg("0.2.0-beta.0")), /ship from develop/);
  assert.match(check("develop", null, pkg("0.2.0")), /ship from main/);
});

test("blocks a beta of a package with no stable version on npm", () => {
  assert.match(check("develop", pre, pkg("0.2.0-beta.0", [])), /no stable version/);
  assert.match(check("develop", pre, pkg("0.2.0-beta.1", ["0.2.0-beta.0"])), /no stable version/);
});

test("blocks a prerelease outside pre mode", () => {
  assert.match(check("main", null, pkg("0.2.0-beta.0")), /published as "latest"/);
});

test("blocks unversioned packages, other tags and pre exit", () => {
  assert.match(check("develop", pre, pkg("0.2.0")), /not a beta version/);
  assert.match(check("develop", { mode: "pre", tag: "latest" }, pkg("0.2.0-latest.0")), /mode "pre" and tag "beta"/);
  assert.match(check("develop", { mode: "exit", tag: "beta" }, pkg("0.2.0-beta.0")), /mode "pre" and tag "beta"/);
});

test("blocks a release with nothing new", () => {
  assert.match(check("develop", pre, pkg("0.1.0")), /already on npm/);
});
