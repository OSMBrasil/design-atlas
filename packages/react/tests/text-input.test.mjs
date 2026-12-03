import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlTextInput } from "../dist/index.js";

test("AtlTextInput renders input with icons, counter, and clear button", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlTextInput, {
			id: "username",
			defaultValue: "ada",
			startIcon: "person",
			endIcon: "info",
			clearable: true,
			maxCount: 10,
		}),
	);

	assert.match(html, /class="atl-text-input"/);
	assert.match(html, /id="username"/);
	assert.match(html, /value="ada"/);
	assert.match(html, /maxLength="10"/);
	assert.match(html, /class="icon start"/);
	assert.match(html, /class="icon end"/);
	assert.match(html, /class="atl-close-button clear"/);
	assert.match(html, />3\/10<\/span>/);
	assert.match(html, /aria-describedby="username-counter"/);
});

test("AtlTextInput supports invalid, invalidText, success, disabled, and readOnly", () => {
	const errorHtml = renderToStaticMarkup(
		React.createElement(AtlTextInput, {
			id: "email",
			invalid: true,
			invalidText: "Invalid email",
		}),
	);

	assert.match(errorHtml, /class="atl-text-input error"/);
	assert.match(errorHtml, /aria-invalid="true"/);
	assert.match(errorHtml, /aria-describedby="email-error"/);
	assert.match(errorHtml, /role="alert">Invalid email<\/p>/);

	const disabledHtml = renderToStaticMarkup(
		React.createElement(AtlTextInput, {
			status: "success",
			disabled: true,
			readOnly: true,
		}),
	);

	assert.match(disabledHtml, /class="atl-text-input success disabled readonly"/);
	assert.match(disabledHtml, /disabled=""/);
	assert.match(disabledHtml, /readonly=""/);
});
