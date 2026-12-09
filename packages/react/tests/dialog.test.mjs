import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlDialog, AtlButton } from "../dist/index.js";

test("AtlDialog renders only the trigger while closed", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlDialog, {
			title: "Dialog title",
			trigger: React.createElement(AtlButton, null, "Open"),
		}),
	);
	assert.match(html, /Open/);
	assert.match(html, /aria-haspopup="dialog"/);
	assert.doesNotMatch(html, /Dialog title/);
});

test("AtlDialog exports a forwardRef component", () => {
	assert.equal(typeof AtlDialog, "object");
	assert.equal(typeof AtlDialog.render, "function");
});
