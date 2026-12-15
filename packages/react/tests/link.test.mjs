import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlLink } from "../dist/index.js";

const h = React.createElement;

test("renders default underline md link", () => {
	const html = renderToStaticMarkup(
		h(AtlLink, { href: "/docs" }, "Documentation"),
	);
	assert.match(html, /^<a /);
	assert.match(html, /href="\/docs"/);
	assert.match(html, /class="atl-link atl-link--underline atl-link--md"/);
	assert.match(html, />Documentation<\/a>$/);
	assert.doesNotMatch(html, /target="_blank"/);
});

test("showVisited adds the visited class", () => {
	const html = renderToStaticMarkup(
		h(AtlLink, { href: "/docs", showVisited: true }, "Documentation"),
	);
	assert.match(html, /class="[^"]*\batl-link--visited\b/);
});

test("showVisited works with the basic kind", () => {
	const html = renderToStaticMarkup(
		h(AtlLink, { href: "/docs", kind: "basic", showVisited: true }, "Documentation"),
	);
	assert.match(html, /class="[^"]*\batl-link--basic\b[^"]*\batl-link--visited\b/);
});

test("visited styling is off by default", () => {
	const html = renderToStaticMarkup(h(AtlLink, { href: "/docs" }, "Documentation"));
	assert.doesNotMatch(html, /atl-link--visited/);
});

test("renders basic sm inline link", () => {
	const html = renderToStaticMarkup(
		h(
			AtlLink,
			{ href: "/about", kind: "basic", size: "sm", inline: true },
			"About",
		),
	);
	assert.match(
		html,
		/class="atl-link atl-link--basic atl-link--sm atl-link--inline"/,
	);
});

test("external link sets target, rel, sr-only hint and default icon", () => {
	const html = renderToStaticMarkup(
		h(AtlLink, { href: "https://example.com", external: true }, "Example"),
	);
	assert.match(html, /target="_blank"/);
	assert.match(html, /rel="noopener noreferrer"/);
	assert.match(html, /class="atl-link__sr-only"> \(opens in a new tab\)<\/span>/);
	assert.match(html, /class="atl-link__icon"/);
	assert.match(html, /<svg /);
});

test("iconPosition start places icon before children", () => {
	const html = renderToStaticMarkup(
		h(AtlLink, { href: "/info", icon: "info", iconPosition: "start" }, "More info"),
	);
	const iconIdx = html.indexOf('class="atl-link__icon"');
	const textIdx = html.indexOf("More info");
	assert.ok(iconIdx !== -1 && textIdx !== -1 && iconIdx < textIdx);
});
