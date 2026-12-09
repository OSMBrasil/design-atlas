import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlLabel } from "../dist/index.js";

const h = React.createElement;

test("renders div with label and htmlFor", () => {
	const html = renderToStaticMarkup(
		h(AtlLabel, { htmlFor: "email", label: "Email address" }),
	);
	assert.match(html, /^<div class="atl-label">/);
	assert.match(html, /<label class="text" for="email">Email address<\/label>/);
});

test("renders optional text, icon, and description", () => {
	const html = renderToStaticMarkup(
		h(
			AtlLabel,
			{
				inputId: "bio",
				icon: "info",
				optional: true,
				description: "Short bio about yourself.",
				descriptionId: "bio-desc",
			},
			"Biography",
		),
	);
	assert.match(html, /for="bio"/);
	assert.match(html, /class="icon"/);
	assert.match(html, /class="atl-icon"/);
	assert.match(html, /class="optional">\(optional\)<\/span>/);
	assert.match(
		html,
		/<div id="bio-desc" class="description">Short bio about yourself\.<\/div>/,
	);
});

test("renders semantic legend when isLegend is true", () => {
	const html = renderToStaticMarkup(
		h(AtlLabel, {
			isLegend: true,
			label: "Notification preferences",
			description: "Choose how we contact you.",
		}),
	);
	assert.match(html, /^<legend class="atl-label">/);
	assert.match(html, /<span class="text">Notification preferences<\/span>/);
	assert.match(
		html,
		/<span class="description">Choose how we contact you\.<\/span>/,
	);
	assert.doesNotMatch(html, /<label/);
});

test("supports disabled and visuallyHidden modifiers", () => {
	const html = renderToStaticMarkup(
		h(AtlLabel, { label: "Hidden", disabled: true, visuallyHidden: true }),
	);
	assert.match(html, /class="atl-label disabled sr-only"/);
});
