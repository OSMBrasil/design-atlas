import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlTable } from "../dist/index.js";

const data = [
	{ name: "Roads", count: 120 },
	{ name: "Water", count: 45 },
	{ name: "Parks", count: 18 },
];

const columns = [
	{ accessorKey: "name", header: "Layer" },
	{ accessorKey: "count", header: "Features" },
];

test("AtlTable renders semantic table, sortable headers, selection checkboxes, search, and pagination", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlTable, {
			data,
			columns,
			caption: "Layers",
			selectable: true,
			searchable: true,
			pageSize: 2,
			striped: true,
		}),
	);

	assert.match(html, /class="atl-table striped"/);
	assert.match(html, /<caption[^>]*>Layers<\/caption>/);
	assert.match(html, /aria-sort="none"/);
	assert.match(html, /class="atl-text-input"/);
	assert.match(html, /class="atl-checkbox"/);
	assert.match(html, /class="atl-pagination"/);
	assert.match(html, /Roads/);
	assert.match(html, /Water/);
	assert.doesNotMatch(html, /Parks/);
});

test("AtlTable renders empty state when data is empty", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlTable, {
			data: [],
			columns,
			emptyText: "Nothing here",
		}),
	);

	assert.match(html, /Nothing here/);
});
