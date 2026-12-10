import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlSelect, AtlSelectItem } from "../dist/index.js";

test("AtlSelect renders combobox trigger, label, description, and placeholder", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlSelect, {
			id: "country",
			label: "Country",
			description: "Select your country",
			placeholder: "Choose a country",
			options: ["Brazil", "Portugal"],
		}),
	);

	assert.match(html, /class="atl-select"/);
	assert.match(html, /role="combobox"/);
	assert.match(html, /id="country"/);
	assert.match(html, /for="country"/);
	assert.match(html, /Country/);
	assert.match(html, /Select your country/);
	assert.match(html, /Choose a country/);
	assert.match(html, /aria-describedby="country-description"/);
});

test("AtlSelect supports error, errorText, icon, variant, and disabled", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlSelect,
			{
				id: "role",
				icon: "person",
				variant: "active",
				error: true,
				errorText: "Role is required",
				disabled: true,
			},
			React.createElement(AtlSelectItem, { value: "admin" }, "Admin"),
		),
	);

	assert.match(html, /class="trigger active error"/);
	assert.match(html, /class="icon"/);
	assert.match(html, /aria-invalid="true"/);
	assert.match(html, /disabled=""/);
	assert.match(html, /id="role-error"/);
	assert.match(html, /role="alert"/);
	assert.match(html, /Role is required/);
});
