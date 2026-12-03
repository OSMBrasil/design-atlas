import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlTextArea } from "../dist/index.js";

test("AtlTextArea renders label, description, counter, and textarea", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlTextArea, {
			id: "bio",
			label: "Biography",
			description: "Tell us about yourself",
			defaultValue: "Hello",
			maxCount: 100,
			rows: 4,
		}),
	);

	assert.match(html, /class="atl-textarea"/);
	assert.match(html, /id="bio"/);
	assert.match(html, /for="bio"/);
	assert.match(html, /Biography/);
	assert.match(html, /Tell us about yourself/);
	assert.match(html, />5\/100<\/span>/);
	assert.match(html, /rows="4"/);
	assert.match(html, /maxLength="100"/);
	assert.match(html, /aria-describedby="bio-description bio-counter"/);
});

test("AtlTextArea supports invalid, invalidText, autosize, and disabled", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlTextArea, {
			id: "notes",
			invalid: true,
			invalidText: "Notes are required",
			autosize: true,
			disabled: true,
		}),
	);

	assert.match(html, /class="atl-textarea error"/);
	assert.match(html, /class="input error autosize"/);
	assert.match(html, /aria-invalid="true"/);
	assert.match(html, /disabled=""/);
	assert.match(html, /role="alert">Notes are required<\/p>/);
});
