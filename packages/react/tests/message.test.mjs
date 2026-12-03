import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlMessage } from "../dist/index.js";

test("AtlMessage renders info status with title and body", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlMessage, {
			kind: "info",
			title: "Heads up",
			subtitle: "Changes are saved automatically.",
		}),
	);

	assert.match(html, /class="atl-message info bgn-info border-color-info"/);
	assert.match(html, /role="status"/);
	assert.match(html, /Heads up/);
	assert.match(html, /Changes are saved automatically\./);
});

test("AtlMessage renders error alert with dismiss button and inline mode", () => {
	const alertHtml = renderToStaticMarkup(
		React.createElement(AtlMessage, {
			kind: "error",
			title: "Error",
			subtitle: "Something went wrong.",
			allowUserDismiss: true,
			dismissText: "Dismiss",
		}),
	);

	assert.match(alertHtml, /role="alert"/);
	assert.match(alertHtml, /dismissible/);
	assert.match(alertHtml, /aria-label="Dismiss"/);

	const inlineHtml = renderToStaticMarkup(
		React.createElement(
			AtlMessage,
			{
				kind: "success",
				inline: true,
			},
			"Saved",
		),
	);

	assert.match(inlineHtml, /class="atl-message success color-success inline"/);
	assert.match(inlineHtml, /Saved/);
});

test("AtlMessage returns null when open is false", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlMessage, {
			open: false,
			subtitle: "Hidden",
		}),
	);

	assert.equal(html, "");
});
