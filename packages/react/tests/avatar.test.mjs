import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlAvatar, getAvatarInitials } from "../dist/index.js";

test("getAvatarInitials derives up to two initials", () => {
	assert.equal(getAvatarInitials("Ada Lovelace"), "AL");
	assert.equal(getAvatarInitials("  maria da silva "), "MS");
	assert.equal(getAvatarInitials("Ada"), "A");
	assert.equal(getAvatarInitials(""), "");
	assert.equal(getAvatarInitials(undefined), "");
});

test("AtlAvatar renders initials fallback with size class", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlAvatar, { name: "Ada Lovelace", size: "lg" }),
	);
	assert.match(html, /class="atl-avatar lg"/);
	assert.match(html, /role="img"/);
	assert.match(html, /aria-label="Ada Lovelace"/);
	assert.match(html, />AL</);
});

test("AtlAvatar renders custom fallback content", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlAvatar, { fallback: "?" }),
	);
	assert.match(html, /class="atl-avatar md"/);
	assert.match(html, />\?</);
});

test("AtlAvatar shows a person icon without name or fallback", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlAvatar, { "aria-label": "Guest" }),
	);
	assert.match(html, /class="atl-avatar md"/);
	assert.match(html, /<svg[^>]*class="[^"]*person/);
});
