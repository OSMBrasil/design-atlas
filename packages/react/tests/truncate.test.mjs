import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlTruncate } from "../dist/index.js";

test("AtlTruncate renders single-line end, front, and multi-line clamp", () => {
	const endHtml = renderToStaticMarkup(
		React.createElement(AtlTruncate, null, "Long text content"),
	);
	assert.match(endHtml, /<p class="atl-truncate">/);
	assert.match(endHtml, /class="text clamp-end"/);
	assert.match(endHtml, /<bdi>Long text content<\/bdi>/);

	const frontHtml = renderToStaticMarkup(
		React.createElement(
			AtlTruncate,
			{ clamp: "front", tag: "div" },
			"/very/long/file/path.ts",
		),
	);
	assert.match(frontHtml, /<div class="atl-truncate">/);
	assert.match(frontHtml, /class="text clamp-front"/);

	const multiHtml = renderToStaticMarkup(
		React.createElement(AtlTruncate, { lines: 2 }, "Two lines of text"),
	);
	assert.match(multiHtml, /class="text clamp-lines"/);
	assert.match(multiHtml, /-webkit-line-clamp:2/);
});
