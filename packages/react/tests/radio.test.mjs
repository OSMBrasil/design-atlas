import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlRadio, AtlRadioGroup } from "../dist/index.js";

test("AtlRadioGroup renders radiogroup role, shared name, and selected option", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlRadioGroup,
			{
				name: "plan",
				defaultValue: "pro",
				orientation: "horizontal",
				"aria-label": "Choose plan",
			},
			React.createElement(AtlRadio, { value: "free", label: "Free" }),
			React.createElement(AtlRadio, { value: "pro", label: "Pro" }),
		),
	);

	assert.match(html, /class="atl-radio-group horizontal"/);
	assert.match(html, /role="radiogroup"/);
	assert.match(html, /aria-orientation="horizontal"/);
	assert.match(html, /name="plan"/);
	assert.match(html, /class="atl-radio checked"/);
	assert.match(html, /checked=""/);
});

test("AtlRadio supports description, invalidText, disabled, readOnly, and hideLabel", () => {
	const invalidHtml = renderToStaticMarkup(
		React.createElement(AtlRadio, {
			id: "opt-a",
			label: "Option A",
			description: "Helper text",
			invalid: true,
			invalidText: "Selection required",
		}),
	);

	assert.match(invalidHtml, /class="atl-radio error"/);
	assert.match(invalidHtml, /aria-invalid="true"/);
	assert.match(
		invalidHtml,
		/aria-describedby="opt-a-description opt-a-error"/,
	);
	assert.match(invalidHtml, /Helper text/);
	assert.match(invalidHtml, /Selection required/);

	const disabledHtml = renderToStaticMarkup(
		React.createElement(AtlRadio, {
			label: "Hidden disabled",
			disabled: true,
			readOnly: true,
			hideLabel: true,
		}),
	);

	assert.match(disabledHtml, /class="atl-radio disabled readonly"/);
	assert.match(disabledHtml, /disabled=""/);
	assert.match(disabledHtml, /aria-readonly="true"/);
	assert.match(disabledHtml, /sr-only/);
});
