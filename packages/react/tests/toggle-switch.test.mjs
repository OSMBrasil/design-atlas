import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlToggleSwitch } from "../dist/index.js";

test("AtlToggleSwitch renders switch role, label, and description", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlToggleSwitch, {
			id: "notif-switch",
			label: "Notifications",
			description: "Receive email alerts",
		}),
	);

	assert.match(html, /class="atl-toggle-switch md"/);
	assert.match(html, /role="switch"/);
	assert.match(html, /id="notif-switch"/);
	assert.match(html, /aria-checked="false"/);
	assert.match(html, /aria-describedby="notif-switch-description"/);
	assert.match(html, /for="notif-switch"/);
	assert.match(html, /Notifications/);
	assert.match(html, /Receive email alerts/);
});

test("AtlToggleSwitch supports checked, size, state labels, and hidden input", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlToggleSwitch, {
			checked: true,
			size: "sm",
			label: "Background sync",
			labelA: "Off",
			labelB: "On",
			name: "bg_sync",
		}),
	);

	assert.match(html, /class="atl-toggle-switch sm checked"/);
	assert.match(html, /aria-checked="true"/);
	assert.match(html, /data-state="checked"/);
	assert.match(html, /<span class="state" aria-hidden="true">On<\/span>/);
	assert.match(
		html,
		/<input type="hidden" name="bg_sync" value="on"\/>/,
	);
});

test("AtlToggleSwitch supports disabled, readOnly, and hideLabel", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlToggleSwitch, {
			label: "Audit logging",
			disabled: true,
			readOnly: true,
			hideLabel: true,
		}),
	);

	assert.match(html, /class="atl-toggle-switch md disabled readonly"/);
	assert.match(html, /disabled=""/);
	assert.match(html, /aria-readonly="true"/);
	assert.match(html, /sr-only/);
});

test("AtlToggleSwitch forwards aria-label without rendering AtlLabel", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlToggleSwitch, {
			"aria-label": "Mute audio",
		}),
	);

	assert.match(html, /aria-label="Mute audio"/);
	assert.doesNotMatch(html, /class="atl-label/);
});
