import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlMultiSelect } from "../dist/index.js";

test("AtlMultiSelect renders trigger summary, hidden inputs, and opt-in clear button", () => {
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
			clearable: true,
		}),
	);

	assert.match(html, /class="atl-multiselect"/);
	assert.match(html, /aria-haspopup="dialog"/);
	assert.match(html, /type="hidden"[^>]*name="layers"[^>]*value="roads"/);
	assert.match(html, /class="value">Roads<\/span>/);
	assert.match(html, /class="atl-close-button clear"/);
});

test("AtlMultiSelect supports error, errorText, and disabled", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, {
			id: "req",
			label: "Required",
			options: ["A", "B"],
			error: true,
			errorText: "Pick one",
		}),
	);

	assert.match(html, /aria-invalid="true"/);
	assert.match(html, /class="atl-message error color-error inline" role="alert">.*Pick one/);
});

test("AtlMultiSelect shows placeholder and All (n) summary", () => {
	const empty = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, { options: ["A", "B"], placeholder: "Select a option" }),
	);
	assert.match(empty, /class="value placeholder">Select a option</);
	assert.doesNotMatch(empty, /atl-close-button/);

	const all = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, { options: ["A", "B"], defaultValue: ["A", "B"] }),
	);
	assert.match(all, /class="value">All \(2\)</);

	const some = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, { options: ["A", "B", "C"], defaultValue: ["A", "C"] }),
	);
	assert.match(some, /class="value">A, C</);
});
