import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlField, AtlTextArea } from "../dist/index.js";

test("AtlTextArea renders only the box and the counter", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlTextArea, {
			id: "bio",
			"aria-label": "Biography",
			defaultValue: "Hello",
			maxCount: 100,
			rows: 4,
		}),
	);

	assert.match(html, /class="atl-textarea"/);
	assert.match(html, /id="bio"/);
	assert.match(html, /aria-label="Biography"/);
	assert.doesNotMatch(html, /<label/);
	assert.match(html, />5\/100<\/span>/);
	assert.match(html, /rows="4"/);
	assert.match(html, /maxLength="100"/);
	assert.match(html, /aria-describedby="bio-counter"/);
});

test("AtlTextArea takes id, description, disabled and error state from AtlField", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlField,
			{
				id: "notes",
				label: "Notes",
				description: "Optional context",
				status: "error",
				messages: { error: "Required" },
				disabled: true,
			},
			React.createElement(AtlTextArea, null),
		),
	);

	assert.match(html, /<textarea[^>]*id="notes"/);
	assert.match(html, /for="notes"/);
	assert.match(html, /<textarea[^>]*aria-invalid="true"/);
	assert.match(html, /<textarea[^>]*aria-describedby="[^"]+"/);
	assert.match(html, /<textarea[^>]*disabled=""/);
	assert.match(html, /class="atl-textarea error"/);
});

test("AtlTextArea supports invalid, autosize, and disabled", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlTextArea, {
			id: "notes",
			invalid: true,
			autosize: true,
			disabled: true,
		}),
	);

	assert.match(html, /class="atl-textarea error"/);
	assert.match(html, /class="input error autosize"/);
	assert.match(html, /aria-invalid="true"/);
	assert.match(html, /disabled=""/);
	assert.doesNotMatch(html, /role="alert"/);
});
