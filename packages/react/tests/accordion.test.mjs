import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlAccordion, AtlAccordionItem } from "../dist/index.js";

const h = React.createElement;

function render(props, itemProps = {}) {
  return renderToStaticMarkup(
    h(
      AtlAccordion,
      props,
      h(AtlAccordionItem, { value: "a", title: "First", ...itemProps }, "Panel A"),
      h(AtlAccordionItem, { value: "b", title: "Second" }, "Panel B"),
    ),
  );
}

test("default: renders collapsed list with outline and end alignment", () => {
  const html = render({});
  assert.match(html, /<ul class="atl-accordion end outline"/);
  assert.equal((html.match(/aria-expanded="false"/g) ?? []).length, 2);
  assert.equal((html.match(/ hidden=""/g) ?? []).length, 2);
});

test("defaultValue: opens the matching item with a labelled region", () => {
  const html = render({ defaultValue: ["a"] });
  assert.match(html, /aria-expanded="true"/);
  assert.match(html, /role="region"/);
  assert.match(html, /Panel A/);
  assert.doesNotMatch(html, /Panel B/);
});

test("single: accepts a string value", () => {
  const html = render({ type: "single", defaultValue: "b" });
  assert.match(html, /Panel B/);
  assert.doesNotMatch(html, /Panel A/);
});

test("align and outline modifiers", () => {
  const html = render({ align: "start", outline: false });
  assert.match(html, /class="atl-accordion start"/);
  assert.doesNotMatch(html, /outline/);
});

test("disabled: root disables every trigger", () => {
  const html = render({ disabled: true });
  assert.equal((html.match(/ disabled=""/g) ?? []).length, 2);
});

test("disabled item: only that trigger is disabled", () => {
  const html = render({}, { disabled: true });
  assert.equal((html.match(/ disabled=""/g) ?? []).length, 1);
});

test("heading structure: button inside h3, panel labelled by its button", () => {
  const html = render({});
  assert.match(html, /<h3[^>]*class="header"><button[^>]*aria-expanded="false"/);
  assert.match(html, /role="region" aria-labelledby="radix-/);
});
