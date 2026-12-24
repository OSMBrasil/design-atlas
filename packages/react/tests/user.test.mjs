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
	assert.match(html, /class="atl-user md"/);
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

test("AtlUser shows stats at lg and hides the caption at sm", () => {
	const lg = renderToStaticMarkup(
		h(AtlUser, {
			name: "Rick Astley",
			caption: "@rick_astley",
			size: "lg",
			stats: [
				{ value: 42, label: "Edits" },
				{ value: 42, label: "Followers" },
			],
		}),
	);
	assert.match(lg, /class="atl-user lg"/);
	assert.match(lg, /class="count">42<\/span><span class="stat-name">Edits</);
	assert.match(lg, /Followers/);

	const sm = renderToStaticMarkup(
		h(AtlUser, { name: "Rick Astley", caption: "@rick_astley", size: "sm" }),
	);
	assert.match(sm, /class="atl-user sm"/);
	assert.doesNotMatch(sm, /class="caption"/);
});

test("AtlUser chip with href is a link with a small avatar and no caption", () => {
	const html = renderToStaticMarkup(
		h(AtlUser, { variant: "chip", href: "/u/maria", name: "Maria Silva", caption: "@maria" }),
	);
	assert.match(html, /^<a [^>]*href="\/u\/maria"/);
	assert.match(html, /class="atl-user chip"/);
	assert.match(html, /class="atl-avatar xs"/);
	assert.doesNotMatch(html, /class="caption"/);
});

test("AtlUser without href is not a link", () => {
	const html = renderToStaticMarkup(h(AtlUser, { variant: "chip", name: "Maria Silva" }));
	assert.doesNotMatch(html, /<a /);
});

test("AtlUser chip shows a decorative icon", () => {
	const html = renderToStaticMarkup(
		h(AtlUser, { variant: "chip", name: "Maria Silva", icon: "arrow_drop_down" }),
	);
	assert.match(html, /class="icon" aria-hidden="true"/);
});

test("AtlUserMenu chip variant opens from a chip with the account name", () => {
	const html = renderToStaticMarkup(
		h(AtlUserMenu, { variant: "chip", accounts: [{ id: "m", name: "Maria Silva" }] }),
	);
	assert.match(html, /class="atl-user-menu chip"/);
	assert.match(html, /aria-label="Maria Silva: account menu"/);
	assert.match(html, /class="atl-user chip"/);
});

test("AtlUser passes target and rel to the link", () => {
	const html = renderToStaticMarkup(
		h(AtlUser, { name: "Maria Silva", href: "/u/maria", target: "_blank", rel: "noreferrer" }),
	);
	assert.match(html, /target="_blank"/);
	assert.match(html, /rel="noreferrer"/);
});
