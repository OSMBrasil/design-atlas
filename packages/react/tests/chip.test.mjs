import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlChip } from "../dist/index.js";

test("AtlChip renders default, semantic, and disabled variants", () => {
	const defaultHtml = renderToStaticMarkup(
		React.createElement(AtlChip, { label: "Tags" }),
	);
	assert.match(defaultHtml, /class="atl-chip default"/);
	assert.match(defaultHtml, /Tags/);

	const infoHtml = renderToStaticMarkup(
		React.createElement(AtlChip, { kind: "info", label: "Info" }),
	);
	assert.match(infoHtml, /class="atl-chip info border-color-info"/);

	const disabledHtml = renderToStaticMarkup(
		React.createElement(AtlChip, { disabled: true, label: "Disabled" }),
	);
	assert.match(disabledHtml, /class="atl-chip default disabled"/);
	assert.match(disabledHtml, /aria-disabled="true"/);
});

test("AtlChip renders interactive button and removable cancel button", () => {
	const interactiveHtml = renderToStaticMarkup(
		React.createElement(AtlChip, {
			label: "Filter",
			selected: true,
			onClick: () => {},
		}),
	);
	assert.match(interactiveHtml, /<button[^>]*class="atl-chip selected interactive"/);
	assert.match(interactiveHtml, /aria-pressed="true"/);

	const removableHtml = renderToStaticMarkup(
		React.createElement(AtlChip, {
			label: "Roads",
			selected: true,
			removable: true,
			removeText: "Remove Roads",
		}),
	);
	assert.match(removableHtml, /class="atl-chip selected"/);
	assert.match(removableHtml, /class="remove"/);
	assert.match(removableHtml, /aria-label="Remove Roads"/);
});

test("AtlChip renders startIcon and endIcon, but ignores endIcon when removable", () => {
	const iconsHtml = renderToStaticMarkup(
		React.createElement(AtlChip, { label: "Map", startIcon: "map", endIcon: "check" }),
	);
	assert.equal((iconsHtml.match(/class="icon"/g) ?? []).length, 2);

	const removableHtml = renderToStaticMarkup(
		React.createElement(AtlChip, {
			label: "Map",
			startIcon: "map",
			endIcon: "check",
			removable: true,
		}),
	);
	assert.equal((removableHtml.match(/class="icon"/g) ?? []).length, 1);
	assert.match(removableHtml, /class="remove"/);
});
