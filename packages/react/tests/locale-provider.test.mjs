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
	defaultMessagesEn,
	exampleMessagesPtBr,
	mergeMessages,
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

test("locale catalogs provide the AtlDialog step counter", () => {
	assert.equal(defaultMessagesEn.dialog.step(2, 3, "License"), "Step 2 of 3: License");
	assert.equal(exampleMessagesPtBr.dialog.step(2, 3, "Licença"), "Etapa 2 de 3: Licença");
	assert.equal(mergeMessages({}).dialog.step(1, 2, "Area"), "Step 1 of 2: Area");
});
