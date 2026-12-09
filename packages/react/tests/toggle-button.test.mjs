import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
	AtlToggleButton,
	AtlToggleGroup,
	AtlToggleGroupItem,
} from "../dist/index.js";

const h = React.createElement;

test("AtlToggleButton reflects pressed state", () => {
	const html = renderToStaticMarkup(
		h(AtlToggleButton, { defaultPressed: true, icon: "map" }, "Follow"),
	);
	assert.match(html, /class="atl-toggle-button md"/);
	assert.match(html, /aria-pressed="true"/);
	assert.match(html, /data-state="on"/);
});

test("AtlToggleGroup renders single selection with sized items", () => {
	const html = renderToStaticMarkup(
		h(
			AtlToggleGroup,
			{ defaultValue: "map", size: "sm", ariaLabel: "Base layer" },
			h(AtlToggleGroupItem, { value: "map" }, "Map"),
			h(AtlToggleGroupItem, { value: "satellite" }, "Satellite"),
		),
	);
	assert.match(html, /class="atl-toggle-group sm"/);
	assert.match(html, /role="radiogroup"/);
	assert.match(html, /aria-label="Base layer"/);
	assert.match(html, /class="item sm"[^>]*data-state="on"|data-state="on"[^>]*class="item sm"/);
	assert.equal((html.match(/data-state="on"/g) || []).length, 1);
});
