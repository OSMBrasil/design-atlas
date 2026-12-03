import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlButton } from "../dist/index.js";

test("AtlButton renders primary button by default", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlButton, null, "Save"),
	);
	assert.match(html, /<button[^>]*type="button"/);
	assert.match(html, /class="atl-button primary"/);
	assert.match(html, /Save/);
});

test("AtlButton supports kind, icon, selected, and disabled", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlButton,
			{ kind: "outline", icon: "add", iconPosition: "end", selected: true, disabled: true },
			"Add",
		),
	);
	assert.match(html, /outline with-icon icon-end selected disabled/);
	assert.match(html, /aria-pressed="true"/);
	assert.match(html, /disabled=""/);
});

test("AtlButton renders anchor when href is provided", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlButton, { href: "/docs", kind: "ghost" }, "Docs"),
	);
	assert.match(html, /<a[^>]*href="\/docs"/);
	assert.match(html, /class="atl-button ghost"/);
});
