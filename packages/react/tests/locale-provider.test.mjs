import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
	AtlLocaleProvider,
	AtlCloseButton,
	AtlLabel,
	AtlTextInput,
	AtlMessage,
	exampleMessagesPtBr,
} from "../dist/index.js";

test("AtlLocaleProvider applies lang, dir, and localized component defaults", () => {
	const html = renderToStaticMarkup(
		React.createElement(
			AtlLocaleProvider,
			{
				locale: "pt-BR",
				dir: "ltr",
				messages: exampleMessagesPtBr,
			},
			React.createElement(AtlLabel, { label: "Nome", optional: true }),
			React.createElement(AtlCloseButton),
			React.createElement(AtlTextInput, {
				clearable: true,
				defaultValue: "Ada",
			}),
			React.createElement(AtlMessage, {
				allowUserDismiss: true,
				subtitle: "Aviso",
			}),
		),
	);

	assert.match(html, /lang="pt-BR"/);
	assert.match(html, /dir="ltr"/);
	assert.match(html, /\(opcional\)/);
	assert.match(html, /aria-label="Fechar"/);
	assert.match(html, /aria-label="Limpar"/);
});
