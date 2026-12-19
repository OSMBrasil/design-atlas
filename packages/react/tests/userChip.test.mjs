import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlUserChip } from "../dist/index.js";

const render = (props) => renderToStaticMarkup(React.createElement(AtlUserChip, props));

test("AtlUserChip with href is a link with the name and initial", () => {
	const html = render({ name: "maria", href: "https://example.org/maria" });
	assert.match(html, /^<a /);
	assert.match(html, /href="https:\/\/example.org\/maria"/);
	assert.match(html, />M</);
	assert.match(html, />maria</);
});

test("AtlUserChip without href is not a link", () => {
	assert.match(render({ name: "maria" }), /^<span /);
});
