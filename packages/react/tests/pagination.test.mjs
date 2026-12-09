import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlPagination, getPaginationRange } from "../dist/index.js";

test("getPaginationRange computes full range and ellipsis boundaries", () => {
	assert.deepEqual(getPaginationRange(2, 3), [1, 2, 3]);
	assert.deepEqual(getPaginationRange(5, 10), [
		1,
		"ellipsis-start",
		4,
		5,
		6,
		"ellipsis-end",
		10,
	]);
	assert.deepEqual(getPaginationRange(1, 10), [1, 2, 3, 4, 5, "ellipsis-end", 10]);
	assert.deepEqual(getPaginationRange(10, 10), [
		1,
		"ellipsis-start",
		6,
		7,
		8,
		9,
		10,
	]);
});

test("AtlPagination renders nav landmark, active page, and boundary disabled states", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlPagination, {
			totalPages: 3,
			defaultPage: 1,
		}),
	);

	assert.match(html, /<nav[^>]*aria-label="Pagination"/);
	assert.match(html, /class="atl-pagination"/);
	assert.match(html, /aria-current="page"/);
	assert.match(html, /aria-label="Previous page"[^>]*disabled=""|disabled=""[^>]*aria-label="Previous page"/);
});
