import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
	AtlHeader,
	AtlNavigationMenu,
	AtlNavigationMenuList,
	AtlNavigationMenuItem,
	AtlNavigationMenuLink,
} from "../dist/index.js";

test("AtlHeader renders brand, navigation, and actions in desktop mode", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlHeader, {
			title: "OpenHistoricMap",
			brandHref: "#home",
			size: "desktop",
			navigation: React.createElement(
				AtlNavigationMenu,
				{ "aria-label": "Main navigation" },
				React.createElement(
					AtlNavigationMenuList,
					null,
					React.createElement(
						AtlNavigationMenuItem,
						null,
						React.createElement(
							AtlNavigationMenuLink,
							{ href: "#home", active: true },
							"Home",
						),
					),
					React.createElement(
						AtlNavigationMenuItem,
						null,
						React.createElement(
							AtlNavigationMenuLink,
							{ href: "#about" },
							"About",
						),
					),
				),
			),
			actions: React.createElement("button", { type: "button" }, "Login"),
		}),
	);

	assert.match(html, /<header[^>]*class="atl-header desktop"/);
	assert.match(html, /class="brand"/);
	assert.match(html, /OpenHistoricMap/);
	assert.match(html, /class="atl-navigation-menu"/);
	assert.match(html, /class="actions"/);
	assert.match(html, /Login/);
});

test("AtlHeader renders mobile toggle and open mobile panel", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlHeader, {
			title: "OpenHistoricMap",
			size: "mobile",
			defaultMobileMenuOpen: true,
			menuToggleLabel: "Open menu",
			navigation: React.createElement("nav", null, "Mobile nav"),
		}),
	);

	assert.match(html, /class="atl-header mobile"/);
	assert.match(html, /aria-label="Open menu"/);
	assert.match(html, /aria-expanded="true"/);
	assert.match(html, /class="mobile-panel"/);
	assert.match(html, /Mobile nav/);
});
