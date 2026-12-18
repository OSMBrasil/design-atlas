import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlWizardDialog, AtlButton } from "../dist/index.js";

test("AtlWizardDialog renders only the trigger while closed", () => {
	const html = renderToStaticMarkup(
		React.createElement(AtlWizardDialog, {
			title: "New project",
			steps: ["Area", "License"],
			step: 0,
			onNext: () => {},
			trigger: React.createElement(AtlButton, null, "Open"),
		}),
	);
	assert.match(html, /aria-haspopup="dialog"/);
	assert.doesNotMatch(html, /New project/);
});

// The open dialog is portaled, which server rendering skips: the steps are
// covered by the play function of the WizardDialog story.
