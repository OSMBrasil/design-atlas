import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlBadge } from "../dist/index.js";

test("AtlBadge renders info pill with count capping and dot variant", () => {
	const countHtml = renderToStaticMarkup(
		React.createElement(AtlBadge, { count: 120 }),
	);
	assert.match(countHtml, /class="atl-badge info bgn-danger color-inverse bold"/);
	assert.match(countHtml, />99\+</);
	assert.match(countHtml, /role="status"/);

	const dotHtml = renderToStaticMarkup(
		React.createElement(AtlBadge, {
			variant: "dot",
			"aria-label": "New alert",
		}),
	);
	assert.match(dotHtml, /class="atl-badge dot bgn-danger"/);
	assert.match(dotHtml, /aria-label="New alert"/);
});
