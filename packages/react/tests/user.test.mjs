import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlUser, AtlUserMenu } from "../dist/index.js";

const h = React.createElement;

test("AtlUser renders avatar, name and caption", () => {
	const html = renderToStaticMarkup(
		h(AtlUser, { name: "Rick Astley", caption: "@rick_astley" }),
	);
	assert.match(html, /class="atl-user"/);
	assert.match(html, /class="atl-avatar md"/);
	assert.match(html, /class="name">Rick Astley</);
	assert.match(html, /class="caption">@rick_astley</);
});

test("AtlUser omits the caption when not given", () => {
	const html = renderToStaticMarkup(h(AtlUser, { name: "Rick Astley" }));
	assert.doesNotMatch(html, /class="caption"/);
});

test("AtlUserMenu renders an avatar trigger with a dropdown arrow", () => {
	const html = renderToStaticMarkup(
		h(AtlUserMenu, {
			accounts: [
				{ id: "rick", name: "Rick Astley", caption: "@rick_astley" },
				{ id: "never", name: "Never Gonna", caption: "@never_gonna" },
			],
			currentAccountId: "never",
		}),
	);
	assert.match(html, /class="atl-user-menu"/);
	assert.match(html, /<button[^>]*class="trigger"/);
	assert.match(html, /aria-haspopup="menu"/);
	assert.match(html, /aria-label="Never Gonna: account menu"/);
	assert.match(html, />NG</);
});
