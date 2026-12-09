import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlField } from "../dist/index.js";

test("AtlField renders label, description, help text, and validation message", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlField,
			{
				id: "email",
				label: "Email",
				description: "Work email",
				helpText: "Never shared.",
				status: "error",
				messages: { error: "Email is required." },
			},
			({ fieldId, describedBy }) =>
				React.createElement("input", {
					id: fieldId,
					"aria-describedby": describedBy,
				}),
		),
	);

	assert.match(html, /class="atl-field"/);
	assert.match(html, /for="email"/);
	assert.match(html, /id="email-description"/);
	assert.match(html, /id="email-help-text"/);
	assert.match(html, /id="email-message"/);
	assert.match(
		html,
		/aria-describedby="email-description email-help-text email-message"/,
	);
	assert.match(html, /Email is required\./);
});

test("AtlField supports isFieldset, disabled propagation, and nested fields", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlField,
			{
				id: "coords",
				isFieldset: true,
				disabled: true,
				label: "Coordinates",
			},
			React.createElement(
				AtlField,
				{
					id: "lat",
					label: "Latitude",
				},
				React.createElement("input", { id: "lat" }),
			),
		),
	);

	assert.match(html, /<fieldset[^>]*class="atl-fieldset disabled"/);
	assert.match(html, /<legend[^>]*class="atl-label disabled"/);
	assert.match(html, /class="atl-field nested disabled"/);
});
