import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
	AtlNavigationMenu,
	AtlNavigationMenuList,
	AtlNavigationMenuItem,
	AtlNavigationMenuTrigger,
	AtlNavigationMenuLink,
	AtlNavigationMenuContent,
	AtlMenuItem,
	AtlMenuDivider,
} from "../dist/index.js";

test("AtlNavigationMenu renders nav landmark, trigger, active link, and open AtlMenu content", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlNavigationMenu,
			{ defaultValue: "maps", "aria-label": "Main navigation" },
			React.createElement(
				AtlNavigationMenuList,
				null,
				React.createElement(
					AtlNavigationMenuItem,
					{ value: "maps" },
					React.createElement(
						AtlNavigationMenuTrigger,
						{ icon: "map" },
						"Maps",
					),
					React.createElement(
						AtlNavigationMenuContent,
						null,
						React.createElement(AtlMenuItem, {
							label: "Layers",
							href: "#layers",
							badgeNumber: 5,
						}),
						React.createElement(AtlMenuDivider),
						React.createElement(AtlMenuItem, {
							label: "Export",
							danger: true,
						}),
					),
				),
				React.createElement(
					AtlNavigationMenuItem,
					null,
					React.createElement(
						AtlNavigationMenuLink,
						{ href: "#docs", active: true },
						"Documentation",
					),
				),
			),
		),
	);

	assert.match(html, /class="atl-navigation-menu"/);
	assert.match(html, /aria-label="Main navigation"/);
	assert.match(html, /class="list"/);
	assert.match(html, /class="trigger"/);
	assert.match(html, /Maps/);
	assert.match(html, /class="content"/);
	assert.match(html, /class="atl-menu"/);
	assert.match(html, /Layers/);
	assert.match(html, /class="divider"/);
	assert.match(html, /class="link"/);
	assert.match(html, /aria-current="page"/);
	assert.match(html, /Documentation/);
});

test("AtlNavigationMenu supports end-aligned content and declarative AtlMenu items", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlNavigationMenu,
			{ defaultValue: "community" },
			React.createElement(
				AtlNavigationMenuList,
				null,
				React.createElement(
					AtlNavigationMenuItem,
					{ value: "community" },
					React.createElement(AtlNavigationMenuTrigger, null, "Community"),
					React.createElement(AtlNavigationMenuContent, {
						align: "end",
						items: [
							{ label: "Forum", href: "#forum" },
							{ label: "Wiki", href: "#wiki" },
						],
					}),
				),
			),
		),
	);

	assert.match(html, /class="atl-navigation-menu"/);
	assert.match(html, /aria-orientation="horizontal"|data-orientation="horizontal"/);
	assert.match(html, /class="content end"/);
	assert.match(html, /Forum/);
	assert.match(html, /Wiki/);
});
