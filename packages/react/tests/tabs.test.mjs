import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { info } from "@design-atlas/ms-icons";
import { AtlTabs, AtlTabList, AtlTab, AtlTabContent } from "../dist/index.js";

const h = React.createElement;

test("renders tablist, tabs, and active tabpanel", () => {
	const html = renderToStaticMarkup(
		h(
			AtlTabs,
			{ defaultValue: "overview" },
			h(
				AtlTabList,
				{ ariaLabel: "Sections" },
				h(AtlTab, { value: "overview" }, "Overview"),
				h(AtlTab, { value: "details" }, "Details"),
			),
			h(AtlTabContent, { value: "overview" }, "Overview content"),
			h(AtlTabContent, { value: "details" }, "Details content"),
		),
	);
	assert.match(html, /class="atl-tabs"/);
	assert.match(html, /role="tablist"/);
	assert.match(html, /aria-label="Sections"/);
	assert.match(html, /role="tab"/);
	assert.match(html, /data-state="active"/);
	assert.match(html, /role="tabpanel"/);
	assert.match(html, /Overview content/);
	assert.doesNotMatch(html, /Details content/);
});

test("renders icon inside tab using AtlIcon", () => {
	const html = renderToStaticMarkup(
		h(
			AtlTabs,
			{ defaultValue: "info" },
			h(
				AtlTabList,
				null,
				h(AtlTab, { value: "info", icon: info, label: "Info" }),
			),
			h(AtlTabContent, { value: "info" }, "Panel"),
		),
	);
	assert.match(html, /class="icon"/);
	assert.match(html, /class="atl-icon"/);
	assert.match(html, /width="20px"/);
	assert.match(html, /Info/);
});

test("supports disabled tab and flush panel", () => {
	const html = renderToStaticMarkup(
		h(
			AtlTabs,
			{ defaultValue: "a" },
			h(
				AtlTabList,
				null,
				h(AtlTab, { value: "a" }, "Active"),
				h(AtlTab, { value: "b", disabled: true }, "Disabled"),
			),
			h(AtlTabContent, { value: "a", flush: true }, "Flush content"),
		),
	);
	assert.match(html, /disabled=""/);
	assert.match(html, /class="panel flush"/);
});
