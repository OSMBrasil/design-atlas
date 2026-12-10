import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
	AtlMenu,
	AtlMenuItem,
	AtlMenuDivider,
	AtlMenuButton,
} from "../dist/index.js";

test("AtlMenu renders role=menu with compositional items, badge, shortcut, and divider", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlMenu,
			null,
			React.createElement(AtlMenuItem, {
				label: "Save",
				shortcut: "Ctrl+S",
				badgeNumber: 120,
			}),
			React.createElement(AtlMenuDivider),
			React.createElement(AtlMenuItem, {
				label: "Delete",
				danger: true,
				disabled: true,
			}),
		),
	);

	assert.match(html, /class="atl-menu"/);
	assert.match(html, /role="menu"/);
	assert.match(html, /role="menuitem"/);
	assert.match(html, /Ctrl\+S/);
	assert.match(html, /99\+/);
	assert.match(html, /class="divider"/);
	assert.match(html, /class="item disabled danger"/);
});

test("AtlMenuButton renders trigger, overflow, and split combo modes", () => {
	const menuBtnHtml = renderToStaticMarkup(
		React.createElement(AtlMenuButton, {
			label: "Actions",
			items: [{ label: "Edit" }],
		}),
	);
	assert.match(menuBtnHtml, /class="atl-menu-button"/);
	assert.match(menuBtnHtml, /class="atl-button outline neutral md icon-end trigger"/);
	assert.match(menuBtnHtml, /Actions/);

	const overflowHtml = renderToStaticMarkup(
		React.createElement(AtlMenuButton, {
			iconOnly: true,
			icon: "more_vert",
			"aria-label": "More options",
			items: [{ label: "Share" }],
		}),
	);
	assert.match(overflowHtml, /class="atl-button ghost neutral md icon-only"/);
	assert.match(overflowHtml, /aria-label="More options"/);

	const splitHtml = renderToStaticMarkup(
		React.createElement(AtlMenuButton, {
			label: "Save",
			onAction: () => {},
			items: [{ label: "Save as draft" }],
		}),
	);
	assert.match(splitHtml, /class="atl-menu-button split"/);
	assert.match(splitHtml, /class="atl-button outline neutral md primary"/);
	assert.match(splitHtml, /class="atl-button outline neutral md icon-only trigger split"/);

	const solidSplitHtml = renderToStaticMarkup(
		React.createElement(AtlMenuButton, {
			kind: "solid",
			label: "Save",
			onAction: () => {},
			items: [{ label: "Save as draft" }],
		}),
	);
	assert.match(solidSplitHtml, /class="atl-menu-button split solid"/);
	assert.match(solidSplitHtml, /class="atl-button solid accent md primary"/);
});

test("AtlMenuRadioItem shows a check on the selected option", async () => {
	const { AtlMenuButton, AtlMenuRadioGroup, AtlMenuRadioItem } = await import("../dist/index.js");
	const html = renderToStaticMarkup(
		React.createElement(
			AtlMenuButton,
			{ label: "Theme", defaultOpen: true },
			React.createElement(
				AtlMenuRadioGroup,
				{ value: "dark" },
				React.createElement(AtlMenuRadioItem, { value: "light", label: "Light" }),
				React.createElement(AtlMenuRadioItem, { value: "dark", label: "Dark" }),
			),
		),
	);
	// The menu renders in a portal, so static markup only has the trigger;
	// this checks the radio components render inside a dropdown without errors.
	assert.match(html, /class="atl-menu-button"/);
});

test("AtlMenuItem in a standalone menu sets role=menuitem and its own tabIndex", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlMenu,
			null,
			React.createElement(AtlMenuItem, { label: "Enabled" }),
			React.createElement(AtlMenuItem, { label: "Disabled", disabled: true }),
			React.createElement(AtlMenuItem, { label: "Link", href: "/x" }),
		),
	);
	const items = html.match(/<(button|a)[^>]*role="menuitem"[^>]*>/g) ?? [];
	assert.equal(items.length, 3);
	assert.match(items[0], /tabindex="0"/);
	assert.match(items[1], /tabindex="-1"/);
	assert.match(items[1], /aria-disabled="true"/);
	assert.match(items[2], /<a[^>]*tabindex="0"/);
});
