import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as AtlAvatarGroupModule from "../dist/index.js";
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
	assert.match(html, /class="atl-avatar sm"/);
	assert.match(html, />\?</);
});

test("AtlAvatar shows a person icon without name or fallback", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlAvatar, { "aria-label": "Guest" }),
	);
	assert.match(html, /class="atl-avatar sm"/);
	assert.match(html, /<svg[^>]*class="[^"]*person/);
});

test("AtlAvatarGroup applies size and collapses extra avatars into +N", () => {
	const { AtlAvatarGroup } = AtlAvatarGroupModule;
	const html = renderToStaticMarkup(
		React.createElement(
			AtlAvatarGroup,
			{ size: "sm", max: 2, "aria-label": "Team" },
			React.createElement(AtlAvatar, { name: "Ada Lovelace" }),
			React.createElement(AtlAvatar, { name: "Alan Turing" }),
			React.createElement(AtlAvatar, { name: "Grace Hopper" }),
			React.createElement(AtlAvatar, { name: "Linus Torvalds" }),
		),
	);
	assert.match(html, /class="atl-avatar-group sm"/);
	assert.match(html, /role="group"/);
	assert.equal((html.match(/class="atl-avatar sm/g) || []).length, 3);
	assert.match(html, /class="atl-avatar sm overflow"/);
	assert.match(html, /aria-label="2 more"/);
	assert.match(html, />\+2</);
	assert.doesNotMatch(html, /GH|LT/);
});

test("AtlAvatar is a named image while no picture has loaded", () => {
	for (const props of [{ name: "Ada Lovelace", src: "/a.png" }, { "aria-label": "Guest" }]) {
		const html = renderToStaticMarkup(React.createElement(AtlAvatar, props));
		assert.match(html, /role="img"/);
		assert.match(html, /aria-label="(Ada Lovelace|Guest)"/);
	}
});
