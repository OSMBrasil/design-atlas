import test from "node:test";
import assert from "node:assert/strict";
import { renderSsr } from "./helpers/compile-svelte.mjs";

test("ARIA & restProps forwarding across scoped components", async () => {
  const cases = [
    ["Accordion/AtlAccordion.svelte", { class: "custom-acc", "data-testid": "acc" }],
    ["Button/AtlButton.svelte", { class: "custom-btn", "data-testid": "btn", "aria-label": "Save" }],
    ["Button/AtlButtonGroup.svelte", { class: "custom-grp", "data-testid": "grp", ariaLabel: "Actions" }],
    ["Button/AtlIconButton.svelte", { class: "custom-ibtn", "data-testid": "ibtn", icon: "edit-fill", label: "Edit" }],
    ["Button/AtlCloseButton.svelte", { class: "custom-close", "data-testid": "close" }],
    ["Checkbox/AtlCheckbox.svelte", { class: "custom-chk", "data-testid": "chk", label: "Accept" }],
    ["Checkbox/AtlCheckboxGroup.svelte", { class: "custom-chkg", "data-testid": "chkg", ariaLabel: "Options" }],
    ["Container/AtlContainer.svelte", { class: "custom-cnt", "data-testid": "cnt" }],
    ["Field/AtlField.svelte", { class: "custom-fld", "data-testid": "fld", label: "Email" }],
    ["Icon/AtlIcon.svelte", { class: "custom-icn", "data-testid": "icn", icon: "info-fill" }],
    ["Label/AtlLabel.svelte", { class: "custom-lbl", "data-testid": "lbl", label: "Name" }],
    ["Link/AtlLink.svelte", { class: "custom-lnk", "data-testid": "lnk", href: "https://example.com" }],
    ["LocaleProvider/AtlLocaleProvider.svelte", { class: "custom-loc", "data-testid": "loc", locale: "pt-BR" }],
    ["Menu/AtlMenu.svelte", { class: "custom-mnu", "data-testid": "mnu", items: [{ label: "Map", href: "#" }] }],
    ["Menu/AtlMenuItem.svelte", { class: "custom-mi", "data-testid": "mi", label: "Edit" }],
    ["Menu/AtlMenuDivider.svelte", { class: "custom-md", "data-testid": "md" }],
    ["Menu/AtlMenuButton.svelte", { class: "custom-mb", "data-testid": "mb", label: "Actions" }],
    ["Message/AtlMessage.svelte", { class: "custom-msg", "data-testid": "msg", subtitle: "Saved" }],
    ["MultiSelect/AtlMultiSelect.svelte", { class: "custom-ms", "data-testid": "ms", label: "Tags" }],
    ["Radio/AtlRadio.svelte", { class: "custom-rad", "data-testid": "rad", label: "Yes" }],
    ["Radio/AtlRadioGroup.svelte", { class: "custom-radg", "data-testid": "radg", ariaLabel: "Choices" }],
    ["Select/AtlSelect.svelte", { class: "custom-sel", "data-testid": "sel", label: "Country" }],
    ["Tabs/AtlTabs.svelte", { class: "custom-tabs", "data-testid": "tabs", items: [{ label: "General", href: "#" }] }],
    ["Tabs/AtlTab.svelte", { class: "custom-tab", "data-testid": "tab", label: "General" }],
    ["Tabs/AtlTabContent.svelte", { class: "custom-panel", "data-testid": "panel" }],
    ["TextArea/AtlTextArea.svelte", { class: "custom-ta", "data-testid": "ta", label: "Bio" }],
    ["TextInput/AtlTextInput.svelte", { class: "custom-ti", "data-testid": "ti", "aria-label": "Search" }],
    ["ToggleSwitch/AtlToggleSwitch.svelte", { class: "custom-tgl", "data-testid": "tgl", label: "Dark mode" }],
    ["Tooltip/AtlTooltip.svelte", { class: "custom-tip", "data-testid": "tip", text: "Help info" }],
    ["Truncate/AtlTruncate.svelte", { class: "custom-trc", "data-testid": "trc" }],
  ];

  for (const [componentPath, props] of cases) {
    const { body } = await renderSsr(componentPath, props);
    assert.match(body, new RegExp(props.class), `${componentPath} should forward class`);
    assert.match(
      body,
      new RegExp(`data-testid="${props["data-testid"]}"`),
      `${componentPath} should forward restProps`,
    );
  }
});

test("Field contract: label, description, error message, and aria-describedby", async () => {
  const { body } = await renderSsr("Field/AtlField.svelte", {
    id: "email-field",
    label: "Email address",
    description: "We will never share your email.",
    status: "error",
    messages: { error: "Invalid email format" },
    isFieldset: true,
  });

  assert.match(body, /<fieldset\b/);
  assert.match(body, /<legend\b/);
  assert.match(body, /Email address/);
  assert.match(body, /We will never share your email\./);
  assert.match(body, /Invalid email format/);
  assert.match(body, /aria-describedby="email-field-description email-field-message"/);
});

test("Checkbox and Radio contract: invalid/invalidText and deprecated error/errorMessage aliases", async () => {
  const chkCanonical = await renderSsr("Checkbox/AtlCheckbox.svelte", {
    label: "Terms",
    invalid: true,
    invalidText: "You must accept the terms",
  });
  assert.match(chkCanonical.body, /aria-invalid="true"/);
  assert.match(chkCanonical.body, /You must accept the terms/);

  const chkAlias = await renderSsr("Checkbox/AtlCheckbox.svelte", {
    label: "Terms",
    error: true,
    errorMessage: "Legacy error message",
  });
  assert.match(chkAlias.body, /aria-invalid="true"/);
  assert.match(chkAlias.body, /Legacy error message/);

  const radCanonical = await renderSsr("Radio/AtlRadio.svelte", {
    label: "Option A",
    invalid: true,
    invalidText: "Selection required",
  });
  assert.match(radCanonical.body, /aria-invalid="true"/);
  assert.match(radCanonical.body, /Selection required/);
});

test("SSR IDs are deterministic across separate renders (no module counter drift)", async () => {
  const first = await renderSsr("Checkbox/AtlCheckbox.svelte", { label: "One" });
  const second = await renderSsr("Checkbox/AtlCheckbox.svelte", { label: "One" });

  const id1 = first.body.match(/id="([^"]+)"/)?.[1];
  const id2 = second.body.match(/id="([^"]+)"/)?.[1];

  assert.ok(id1, "Checkbox should generate an id");
  assert.equal(id1, id2, "Separate SSR renders should produce identical deterministic IDs");
});

test("No hardcoded English defaults in AtlLabel and localized *Text props work", async () => {
  const emptyLabel = await renderSsr("Label/AtlLabel.svelte", {});
  assert.doesNotMatch(emptyLabel.body, />Label</, "AtlLabel must not default to hardcoded 'Label'");

  const customOptional = await renderSsr("Label/AtlLabel.svelte", {
    label: "Telefone",
    optional: true,
    optionalText: "(opcional)",
  });
  assert.match(customOptional.body, /\(opcional\)/);

  const customClose = await renderSsr("Button/AtlCloseButton.svelte", {
    closeText: "Fechar alerta",
  });
  assert.match(customClose.body, /aria-label="Fechar alerta"/);

  const customMulti = await renderSsr("MultiSelect/AtlMultiSelect.svelte", {
    placeholder: "Escolha",
    clearText: "Limpar tudo",
    selectAllText: "Selecionar todos",
    options: ["A", "B"],
    value: ["A"],
  });
  assert.match(customMulti.body, /aria-label="Limpar tudo"/);
  assert.doesNotMatch(customMulti.body, /Clear selection/);
  assert.doesNotMatch(customMulti.body, /Select options/);
});

test("TextInput and TextArea contract: maxCount, invalid, and no hardcoded English defaults", async () => {
  const ti = await renderSsr("TextInput/AtlTextInput.svelte", {
    value: "Hello",
    maxCount: 20,
    invalid: true,
  });
  assert.match(ti.body, /maxlength="20"/);
  assert.match(ti.body, /5\/20/);
  assert.match(ti.body, /aria-invalid="true"/);
  assert.doesNotMatch(ti.body, /placeholder="Placeholder"/);

  const ta = await renderSsr("TextArea/AtlTextArea.svelte", {
    value: "Note",
    maxCount: 100,
    invalid: true,
  });
  assert.match(ta.body, /maxlength="100"/);
  assert.match(ta.body, /4\/100/);
  assert.match(ta.body, /aria-invalid="true"/);
  assert.doesNotMatch(ta.body, />Label</);
  assert.doesNotMatch(ta.body, /placeholder="Placeholder"/);
});

test("Select and MultiSelect native form submission: hidden inputs, form, disabled, and aria-required", async () => {
  const sel = await renderSsr("Select/AtlSelect.svelte", {
    label: "Country",
    name: "country",
    form: "profile-form",
    required: true,
    options: ["Brazil", "Argentina"],
    index: 0,
  });
  assert.match(sel.body, /aria-required="true"/);
  assert.match(sel.body, /<input\b[^>]*type="hidden"[^>]*name="country"[^>]*value="Brazil"[^>]*form="profile-form"/);

  const ms = await renderSsr("MultiSelect/AtlMultiSelect.svelte", {
    label: "Interests",
    name: "interests",
    form: "profile-form",
    required: true,
    options: ["OSM", "GIS", "Maps"],
    value: ["OSM", "Maps"],
  });
  assert.match(ms.body, /aria-required="true"/);
  assert.match(ms.body, /<input\b[^>]*type="hidden"[^>]*name="interests"[^>]*value="OSM"[^>]*form="profile-form"/);
  assert.match(ms.body, /<input\b[^>]*type="hidden"[^>]*name="interests"[^>]*value="Maps"[^>]*form="profile-form"/);

  const selDisabled = await renderSsr("Select/AtlSelect.svelte", {
    label: "Country",
    name: "country",
    disabled: true,
    options: ["Brazil"],
    index: 0,
  });
  assert.match(selDisabled.body, /<input\b[^>]*type="hidden"[^>]*disabled/);
});
