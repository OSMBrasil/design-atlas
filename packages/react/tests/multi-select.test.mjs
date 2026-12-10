import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlMultiSelect, AtlLocaleProvider } from "../dist/index.js";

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
	assert.match(html, /class="value" title="Roads">Roads<\/span>/);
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
	assert.match(all, /class="value" title="All \(2\)">All \(2\)</);

	const some = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, { options: ["A", "B", "C"], defaultValue: ["A", "C"] }),
	);
	assert.match(some, /class="value" title="A, C">A, C</);
});

test("AtlMultiSelect keeps the clear button outside the trigger button", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, {
			options: ["A", "B"],
			defaultValue: ["A"],
			clearable: true,
		}),
	);
	const trigger = html.match(/<button[^>]*class="trigger[^"]*"[^>]*>[\s\S]*?<\/button>/)[0];
	assert.match(trigger, /class="trigger clearable"/);
	assert.doesNotMatch(trigger, /atl-close-button/);
	assert.match(html, /class="control">[\s\S]*atl-close-button clear/);
});

test("AtlMultiSelect uses allText, then the locale default, for the All (n) summary", () => {
	const custom = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, { options: ["A", "B"], defaultValue: ["A", "B"], allText: "Every layer" }),
	);
	assert.match(custom, />Every layer \(2\)</);

	const localized = renderToStaticMarkup(
		React.createElement(
			AtlLocaleProvider,
			{ messages: { multiSelect: { all: "Todos" } } },
			React.createElement(AtlMultiSelect, { options: ["A", "B"], defaultValue: ["A", "B"] }),
		),
	);
	assert.match(localized, />Todos \(2\)</);
});

test("AtlMultiSelect lists labels when a selected option is disabled", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, {
			options: [
				{ value: "a", label: "A" },
				{ value: "b", label: "B" },
				{ value: "c", label: "C", disabled: true },
			],
			defaultValue: ["a", "b", "c"],
		}),
	);
	assert.match(html, /class="value" title="A, B, C">A, B, C</);
	assert.doesNotMatch(html, /All \(/);
});

test("AtlMultiSelect exposes disabled and error styling hooks", () => {
	const disabled = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, { options: ["A"], disabled: true }),
	);
	assert.match(disabled, /class="atl-multiselect disabled"/);
	assert.match(disabled, /<button[^>]*disabled=""[^>]*class="trigger"/);

	const error = renderToStaticMarkup(
		React.createElement(AtlMultiSelect, { options: ["A"], error: true }),
	);
	assert.match(error, /class="trigger error"/);
});
