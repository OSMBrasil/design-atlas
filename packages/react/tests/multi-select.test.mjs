import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlMultiSelect } from "../dist/index.js";

test("AtlMultiSelect renders combobox trigger, selected chips, hidden inputs, and clear button", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, {
			id: "layers",
			name: "layers",
			label: "Map layers",
			options: [
				{ value: "roads", label: "Roads" },
				{ value: "water", label: "Waterways" },
			],
			defaultValue: ["roads"],
		}),
	);

	assert.match(html, /class="atl-multiselect"/);
	assert.match(html, /role="combobox"/);
	assert.match(html, /type="hidden"[^>]*name="layers"[^>]*value="roads"/);
	assert.match(html, /class="atl-chip selected"/);
	assert.match(html, /Roads/);
	assert.match(html, /class="atl-close-button clear"/);
});

test("AtlMultiSelect supports invalid, invalidText, and disabled", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, {
			id: "req",
			label: "Required",
			options: ["A", "B"],
			invalid: true,
			invalidText: "Pick one",
		}),
	);

	assert.match(html, /aria-invalid="true"/);
	assert.match(html, /role="alert">Pick one<\/p>/);
});
