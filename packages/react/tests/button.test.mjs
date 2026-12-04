import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlButton, AtlButtonGroup } from "../dist/index.js";

const h = React.createElement;

test("AtlButton renders solid accent md by default", () => {
	const html = renderToStaticMarkup(h(AtlButton, null, "Save"));
	assert.match(html, /<button[^>]*type="button"/);
	assert.match(html, /class="atl-button solid accent md"/);
	assert.match(html, /Save/);
});

test("AtlButton supports variant, tone, size, icon and disabled", () => {
	const html = renderToStaticMarkup(
		h(
			AtlButton,
			{ variant: "outline", tone: "danger", size: "lg", icon: "add", iconPosition: "end", disabled: true },
			"Add",
		),
	);
	assert.match(html, /atl-button outline danger lg icon-end disabled/);
	assert.match(html, /disabled=""/);
});

test("AtlButton becomes icon-only without children", () => {
	const html = renderToStaticMarkup(
		h(AtlButton, { icon: "edit", "aria-label": "Edit", variant: "ghost", size: "sm" }),
	);
	assert.match(html, /atl-button ghost accent sm icon-only/);
	assert.match(html, /aria-label="Edit"/);
	assert.doesNotMatch(html, /label-text/);
});

test("AtlButton renders anchor when href is provided", () => {
	const html = renderToStaticMarkup(
		h(AtlButton, { href: "/docs", variant: "ghost" }, "Docs"),
	);
	assert.match(html, /<a[^>]*href="\/docs"/);
	assert.match(html, /class="atl-button ghost accent md"/);
});

test("AtlButtonGroup passes size and renders attached group", () => {
	const html = renderToStaticMarkup(
		h(
			AtlButtonGroup,
			{ size: "sm", attached: true, ariaLabel: "Clipboard" },
			h(AtlButton, { variant: "outline" }, "Copy"),
			h(AtlButton, { variant: "outline", size: "lg" }, "Paste"),
		),
	);
	assert.match(html, /role="group"/);
	assert.match(html, /class="atl-button-group attached"/);
	assert.match(html, /atl-button outline accent sm/);
	assert.match(html, /atl-button outline accent lg/);
});
