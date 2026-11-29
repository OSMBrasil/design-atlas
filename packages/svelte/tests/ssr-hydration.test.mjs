import test from "node:test";
import assert from "node:assert/strict";
import { renderSsr, compileClient } from "./helpers/compile-svelte.mjs";

const SSR_COMPONENTS = [
  {
    name: "AtlButton",
    path: "Button/AtlButton.svelte",
    props: { kind: "primary", "aria-label": "Submit" },
    expectedMarkup: /<button\b[^>]*class="[^"]*atl-button--primary/,
  },
  {
    name: "AtlIconButton",
    path: "Button/AtlIconButton.svelte",
    props: { kind: "primary", icon: "edit-fill", label: "Edit" },
    expectedMarkup: /<button\b[^>]*class="[^"]*atl-icon-button--primary/,
  },
  {
    name: "AtlCheckbox",
    path: "Checkbox/AtlCheckbox.svelte",
    props: { label: "Remember me", checked: true },
    expectedMarkup: /<input\b[^>]*type="checkbox"/,
  },
  {
    name: "AtlField",
    path: "Field/AtlField.svelte",
    props: { label: "Username", helpText: "3-20 characters" },
    expectedMarkup: /class="[^"]*atl-field/,
  },
  {
    name: "AtlAccordion",
    path: "Accordion/AtlAccordion.svelte",
    props: { outline: true, type: "single" },
    expectedMarkup: /<ul\b[^>]*class="[^"]*atl-accordion/,
  },
  {
    name: "AtlToggleSwitch",
    path: "ToggleSwitch/AtlToggleSwitch.svelte",
    props: { label: "Notifications", toggled: true },
    expectedMarkup: /<button\b[^>]*role="switch"/,
  },
  {
    name: "AtlTextInput",
    path: "TextInput/AtlTextInput.svelte",
    props: { value: "Atlas", maxCount: 20, clearable: true },
    expectedMarkup: /<input\b[^>]*class="[^"]*atl-text-input__input/,
  },
  {
    name: "AtlTextArea",
    path: "TextArea/AtlTextArea.svelte",
    props: { label: "Bio", value: "Hello", maxCount: 120 },
    expectedMarkup: /<textarea\b[^>]*class="[^"]*atl-textarea__input/,
  },
  {
    name: "AtlSelect",
    path: "Select/AtlSelect.svelte",
    props: { label: "Country", options: ["Brazil", "Argentina"], index: 0 },
    expectedMarkup: /<button\b[^>]*role="combobox"/,
  },
  {
    name: "AtlMultiSelect",
    path: "MultiSelect/AtlMultiSelect.svelte",
    props: { label: "Tags", options: ["OSM", "GIS"], value: ["OSM"] },
    expectedMarkup: /<button\b[^>]*role="combobox"/,
  },
  {
    name: "AtlCheckboxGroup",
    path: "Checkbox/AtlCheckboxGroup.svelte",
    props: { ariaLabel: "Options" },
    expectedMarkup: /class="[^"]*atl-checkbox-group/,
  },
  {
    name: "AtlRadio",
    path: "Radio/AtlRadio.svelte",
    props: { label: "Option A", value: "a" },
    expectedMarkup: /<input\b[^>]*type="radio"/,
  },
  {
    name: "AtlRadioGroup",
    path: "Radio/AtlRadioGroup.svelte",
    props: { ariaLabel: "Choices" },
    expectedMarkup: /class="[^"]*atl-radio-group/,
  },
  {
    name: "AtlLabel",
    path: "Label/AtlLabel.svelte",
    props: { label: "Email" },
    expectedMarkup: /<label\b[^>]*class="[^"]*atl-label__text/,
  },
  {
    name: "AtlMessage",
    path: "Message/AtlMessage.svelte",
    props: { kind: "info", subtitle: "Saved" },
    expectedMarkup: /class="[^"]*atl-message/,
  },
  {
    name: "AtlIcon",
    path: "Icon/AtlIcon.svelte",
    props: { icon: "info-fill", label: "Information" },
    expectedMarkup: /<svg\b[^>]*class="[^"]*atl-icon/,
  },
  {
    name: "AtlLink",
    path: "Link/AtlLink.svelte",
    props: { href: "https://openstreetmap.org", external: true },
    expectedMarkup: /<a\b[^>]*class="[^"]*atl-link/,
  },
  {
    name: "AtlMenu",
    path: "Menu/AtlMenu.svelte",
    props: { items: [{ label: "Map", href: "#" }] },
    expectedMarkup: /role="menu"/,
  },
  {
    name: "AtlMenuButton",
    path: "Menu/AtlMenuButton.svelte",
    props: { label: "Actions", items: [{ label: "Edit" }] },
    expectedMarkup: /aria-haspopup="menu"/,
  },
  {
    name: "AtlTooltip",
    path: "Tooltip/AtlTooltip.svelte",
    props: { text: "Helpful hint", open: true },
    expectedMarkup: /role="tooltip"/,
  },
  {
    name: "AtlTabs",
    path: "Tabs/AtlTabs.svelte",
    props: { items: [{ label: "General", href: "#", selected: true }, { label: "Layers", href: "#" }] },
    expectedMarkup: /role="tablist"/,
  },
  {
    name: "AtlContainer",
    path: "Container/AtlContainer.svelte",
    props: { size: "md", variant: "close" },
    expectedMarkup: /class="[^"]*atl-container/,
  },
  {
    name: "AtlLocaleProvider",
    path: "LocaleProvider/AtlLocaleProvider.svelte",
    props: { locale: "pt-BR", dir: "ltr" },
    expectedMarkup: /class="[^"]*atl-locale-provider/,
  },
];

for (const { name, path, props, expectedMarkup } of SSR_COMPONENTS) {
  test(`${name}: renders on server with deterministic output and compiles cleanly for client hydration`, async () => {
    const render1 = await renderSsr(path, props);
    const render2 = await renderSsr(path, props);

    assert.match(render1.body, expectedMarkup, `${name} should emit expected SSR markup`);
    assert.equal(
      render1.body,
      render2.body,
      `${name} SSR output must be deterministic for hydration`,
    );

    const client = compileClient(path);
    assert.ok(client.js.code.length > 0, `${name} should compile cleanly for client hydration`);
    assert.equal(
      client.warnings.filter((w) => w.code.startsWith("state_")).length,
      0,
      `${name} should have no Svelte 5 state warnings on client compile`,
    );
  });
}
