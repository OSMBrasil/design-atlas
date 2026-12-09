import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlPagination, getHiddenPages, getPaginationRange } from "../dist/index.js";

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

test("getHiddenPages lists the pages between an ellipsis and its neighbours", () => {
	const items = getPaginationRange(10, 20);
	assert.deepEqual(getHiddenPages(items, 1), [2, 3, 4, 5, 6, 7, 8]);
	assert.deepEqual(getHiddenPages(items, 5), [12, 13, 14, 15, 16, 17, 18, 19]);
	assert.deepEqual(getHiddenPages(items, 0), []);
});

test("AtlPagination renders a hidden-pages select on each ellipsis", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlPagination, { totalPages: 20, defaultPage: 10 }),
	);
	const selects = html.match(/<select[^>]*aria-label="Select page number"/g) ?? [];
	assert.equal(selects.length, 2);
	assert.match(html, /<option value="2">2<\/option>/);
	assert.match(html, /<option value="19">19<\/option>/);
	assert.doesNotMatch(html, /<option value="10">/);
});
