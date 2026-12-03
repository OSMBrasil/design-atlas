import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlAnchor, AtlAnchorItem } from "../dist/index.js";

test("AtlAnchor renders nav, title, levels, and active state", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlAnchor,
			{ title: "On this page" },
			React.createElement(
				AtlAnchorItem,
				{ href: "#overview", level: 1, active: true },
				"Overview",
			),
			React.createElement(
				AtlAnchorItem,
				{ href: "#props", level: 2 },
				"Props",
			),
			React.createElement(
				AtlAnchorItem,
				{ level: 3 },
				"Sub-detail",
			),
		),
	);

	assert.match(html, /<nav aria-label="On this page" class="atl-anchor">/);
	assert.match(html, /<div class="title">On this page<\/div>/);
	assert.match(html, /class="item active"/);
	assert.match(html, /aria-current="location"/);
	assert.match(html, /class="item level-2"/);
	assert.match(html, /<button type="button" class="item level-3">Sub-detail<\/button>/);
});
