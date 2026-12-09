import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { info } from "@design-atlas/ms-icons";
import { AtlIcon } from "../dist/index.js";

const h = React.createElement;

test("renders decorative SVG from icon name", () => {
	const html = renderToStaticMarkup(h(AtlIcon, { icon: "info" }));
	assert.match(html, /^<svg /);
	assert.match(html, /class="atl-icon"/);
	assert.match(html, /width="1\.5rem"/);
	assert.match(html, /height="1\.5rem"/);
	assert.match(html, /aria-hidden="true"/);
	assert.match(html, /focusable="false"/);
	assert.doesNotMatch(html, /role="img"/);
});

test("renders SVG from IconDefinition with accessible label and custom size", () => {
	const html = renderToStaticMarkup(
		h(AtlIcon, {
			icon: info,
			size: "2rem",
			label: "Information",
			className: "custom-icon",
		}),
	);
	assert.match(html, /class="atl-icon custom-icon"/);
	assert.match(html, /width="2rem"/);
	assert.match(html, /height="2rem"/);
	assert.match(html, /role="img"/);
	assert.match(html, /aria-label="Information"/);
	assert.doesNotMatch(html, /aria-hidden="true"/);
});

test("adds atl-icon--mirror when rtlMirror is true", () => {
	const html = renderToStaticMarkup(
		h(AtlIcon, {
			icon: { name: "arrow", viewBox: "0 0 24 24", body: "<path/>", rtlMirror: true },
		}),
	);
	assert.match(html, /class="atl-icon atl-icon--mirror"/);
});

test("renders legacy span for raw HTML string", () => {
	const html = renderToStaticMarkup(
		h(AtlIcon, { icon: "<svg><circle/></svg>", size: "20px" }),
	);
	assert.match(html, /^<span /);
	assert.match(html, /class="atl-icon atl-icon--legacy"/);
	assert.match(html, /width:20px;height:20px/);
});

test("renders nothing when icon is null or unknown", () => {
	assert.equal(renderToStaticMarkup(h(AtlIcon, { icon: null })), "");
	assert.equal(renderToStaticMarkup(h(AtlIcon, { icon: "non-existent-icon" })), "");
});
