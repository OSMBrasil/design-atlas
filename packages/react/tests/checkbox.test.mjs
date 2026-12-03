import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  AtlCheckbox,
  AtlCheckboxGroup,
  getNextTristate,
} from "../dist/index.js";

test("controlled: renders checked, unchecked, and indeterminate states", () => {
  const checkedHtml = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      id: "cb-checked",
      label: "Accept",
      checked: true,
      onCheckedChange: () => {},
    })
  );
  assert.match(checkedHtml, /role="checkbox"/);
  assert.match(checkedHtml, /aria-checked="true"/);
  assert.match(checkedHtml, /data-state="checked"/);
  assert.match(checkedHtml, /for="cb-checked"/);

  const uncheckedHtml = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      id: "cb-unchecked",
      label: "Accept",
      checked: false,
      onCheckedChange: () => {},
    })
  );
  assert.match(uncheckedHtml, /aria-checked="false"/);
  assert.match(uncheckedHtml, /data-state="unchecked"/);

  const indetHtml = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      id: "cb-indet",
      label: "Select all",
      checked: "indeterminate",
      onCheckedChange: () => {},
    })
  );
  assert.match(indetHtml, /aria-checked="mixed"/);
  assert.match(indetHtml, /data-state="indeterminate"/);
});

test("uncontrolled: respects defaultChecked boolean and indeterminate", () => {
  const defaultTrueHtml = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      label: "Remember me",
      defaultChecked: true,
    })
  );
  assert.match(defaultTrueHtml, /aria-checked="true"/);
  assert.match(defaultTrueHtml, /data-state="checked"/);

  const defaultIndetHtml = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      label: "Partial",
      defaultChecked: "indeterminate",
    })
  );
  assert.match(defaultIndetHtml, /aria-checked="mixed"/);
  assert.match(defaultIndetHtml, /data-state="indeterminate"/);
});

test("tristate: getNextTristate cycles false -> indeterminate -> true -> false", () => {
  assert.equal(getNextTristate(false), "indeterminate");
  assert.equal(getNextTristate("indeterminate"), true);
  assert.equal(getNextTristate(true), false);

  const tristateHtml = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      label: "Tri-state filter",
      tristate: true,
      defaultChecked: "indeterminate",
    })
  );
  assert.match(tristateHtml, /aria-checked="mixed"/);
  assert.match(tristateHtml, /data-state="indeterminate"/);
});

test("readonly: sets aria-readonly and readonly class", () => {
  const html = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      label: "Read-only option",
      checked: true,
      readonly: true,
    })
  );
  assert.match(html, /aria-readonly="true"/);
  assert.match(html, /class="atl-checkbox readonly"/);
});

test("disabled + invalid: renders disabled, aria-invalid, aria-live='polite', and aria-describedby without role='alert'", () => {
  const html = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      id: "cb-err",
      label: "Terms",
      disabled: true,
      invalid: true,
      invalidText: "This field is required.",
    })
  );
  assert.match(html, /disabled=""/);
  assert.match(html, /class="atl-checkbox disabled error"/);
  assert.match(html, /aria-invalid="true"/);
  assert.match(html, /aria-describedby="cb-err-error"/);
  assert.match(html, /id="cb-err-error"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /This field is required\./);
  assert.doesNotMatch(html, /role="alert"/);
});

test("hideLabel: applies sr-only class to label", () => {
  const html = renderToStaticMarkup(
    React.createElement(AtlCheckbox, {
      label: "Hidden label",
      hideLabel: true,
    })
  );
  assert.match(html, /class="label regular sr-only"/);
});

test("AtlCheckboxGroup: renders group role, orientation, and selected children", () => {
  const html = renderToStaticMarkup(
    React.createElement(
      AtlCheckboxGroup,
      {
        name: "layers",
        orientation: "horizontal",
        defaultSelected: ["roads"],
      },
      React.createElement(AtlCheckbox, { value: "roads", label: "Roads" }),
      React.createElement(AtlCheckbox, { value: "water", label: "Water" }),
    )
  );
  assert.match(html, /class="atl-checkbox-group horizontal"/);
  assert.match(html, /role="group"/);
  assert.match(html, /aria-checked="true"/);
  assert.match(html, /aria-checked="false"/);
});
