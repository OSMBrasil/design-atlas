import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlTooltip } from "../dist/index.js";

test("AtlTooltip renders default, definition, and icon triggers", () => {
	const defaultHtml = renderToStaticMarkup(
		React.createElement(AtlTooltip, { text: "Help text" }, "Hover me"),
	);
	assert.match(defaultHtml, /class="atl-tooltip"/);
	assert.match(defaultHtml, /class="trigger"/);
	assert.match(defaultHtml, /Hover me/);

	const defHtml = renderToStaticMarkup(
		React.createElement(
			AtlTooltip,
			{ variant: "definition", text: "Definition" },
			"API",
		),
	);
	assert.match(defHtml, /class="trigger definition"/);
	assert.match(defHtml, /<button[^>]*>API<\/button>/);

	const iconHtml = renderToStaticMarkup(
		React.createElement(AtlTooltip, {
			variant: "icon",
			icon: "info",
			text: "More info",
		}),
	);
	assert.match(iconHtml, /class="trigger icon"/);
	assert.match(iconHtml, /aria-label="More info"/);
	assert.match(iconHtml, /<svg/);
});
