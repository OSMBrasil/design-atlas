import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlCloseButton } from "../dist/index.js";

test("AtlCloseButton renders accessible button with default label", () => {
	const html = renderToStaticMarkup(React.createElement(AtlCloseButton));

	assert.match(html, /class="atl-close-button"/);
	assert.match(html, /type="button"/);
	assert.match(html, /aria-label="Close"/);
});

test("AtlCloseButton supports closeText, disabled, and custom className", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlCloseButton, {
			closeText: "Dismiss alert",
			disabled: true,
			className: "extra",
		}),
	);

	assert.match(html, /class="atl-close-button disabled extra"/);
	assert.match(html, /aria-label="Dismiss alert"/);
	assert.match(html, /disabled=""/);
});
