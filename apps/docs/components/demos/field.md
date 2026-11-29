# Field

A form field wrapper that adds a label, description, help text, and validation message around any form control.

::: warning Working in progress
This component is still under development. It is not yet available in releases of Atlas.
:::

## Overview

### When to use Field

Use Field to build form layouts that collect user input with a variety of controls:

* TextInput and TextArea
* Select
* Checkbox and Radio groups
* ToggleSwitch

Field is a pure wrapper: it does not render an input itself. If you do not need to collect user input, do not use Field. For example, a search box that triggers an action rather than collecting a form value does not need Field.

### When not to use Field

* Do not use Field for non-input actions (for example a standalone search trigger).
* Do not use a fieldset (`isFieldset`) merely for layout or to group unrelated inputs.

## About Field

Field includes the following elements.

#### Label

A precise, informative title for the control. Keep it short, clear, and easy to scan. Labels are bold by default; nested-field labels use a regular font weight for hierarchy. You can add a start icon with `labelIcon`, but avoid it when the control already shows an icon.

#### Optional indicator

Fields are assumed required by default. Flag optional fields with `optional={true}`, which shows the full localized word "(optional)". Required fields are not marked with an asterisk.

#### Description (optional)

Extra information below the label, via `labelDescription` or the `description` snippet. It can include plain text and links, and is linked to the control with `aria-describedby`.

#### Input(s)

The control or group of controls, placed in the `children` snippet. Field shares its `id`, `aria-describedby`, `disabled`, `required`, and validation `status` with wired controls through context, so they pick it up automatically.

#### Help text (optional)

Supplementary guidance below the control via the `helpText` snippet. It accepts markup (for example a character counter) and is linked with `aria-describedby`.

#### Validation message

An inline message reflecting the current `status` (`error`, `warning`, or `success`), from `messages` or the matching snippet. Inputs do not display a visual warning or success state—only the message appears. Error styling is propagated to the control.

## Examples

### Single control

```svelte
<script>
  import { AtlField, AtlTextInput } from "@design-atlas/svelte";
  let username = "";
</script>

<AtlField label="Username" labelDescription="Choose a unique public name.">
  <AtlTextInput placeholder="Enter your username" bind:value={username} />
</AtlField>
```

### Validation

Set `status` and the matching `messages` entry. Validation timing (input, change, or blur) is up to you.

```svelte
<AtlField
  label="Username"
  status="error"
  messages={{ error: "Username must be at least 2 characters." }}
>
  <AtlTextInput bind:value={username} />
</AtlField>
```

### Help text with a character counter

```svelte
<AtlField label="Bio">
  <AtlTextArea label="" rows={3} bind:value={bio} />
  {#snippet helpText()}
    <span>{bio.length} / 160 characters</span>
  {/snippet}
</AtlField>
```

### Fieldset with a radio group

```svelte
<AtlField isFieldset label="Plan">
  <AtlRadioGroup label="" bind:selected={plan}>
    <AtlRadio value="free">Free</AtlRadio>
    <AtlRadio value="pro">Pro</AtlRadio>
  </AtlRadioGroup>
</AtlField>
```

### Nested fields

Nest fields inside a fieldset when each input needs its own label and validation. Nested fields inherit `disabled` from the parent.

```svelte
<AtlField isFieldset label="Full name">
  <AtlField label="First name">
    <AtlTextInput bind:value={firstName} />
  </AtlField>
  <AtlField label="Last name">
    <AtlTextInput bind:value={lastName} />
  </AtlField>
</AtlField>
```

## Variants and states

| Variant | Props | Behavior |
| :---- | :---- | :---- |
| Single control | default | `<div>` + `<label for>`; control inherits id/description. |
| Fieldset | `isFieldset={true}` | `<fieldset>` + `<legend>` for a group of inputs. |
| Optional | `optional={true}` | Localized "(optional)" indicator; no asterisk. |
| Error | `status="error"` | Inline `role="alert"` message; control gets error styling. |
| Warning | `status="warning"` | Inline message only; no visual input state. |
| Success | `status="success"` | Inline `role="status"` message; no visual input state. |
| Disabled | `disabled={true}` | Disables the field and propagates to controls/nested fields. |
| Hidden label | `hideLabel={true}` | `.sr-only` label/description, still accessible. |

## Styling

Field uses the following `@design-atlas/css` tokens:

- Layout: `--spacing-8`, `--size-272`, `--size-416`.
- Help text: `--font-size-12`, `--font-weight-regular`, `--line-height-paragraph`, `--color-base`.
- Disabled: `--opacity-50`.
- Nested label weight: `--font-weight-regular`.

The validation message inherits all `AtlMessage` inline tokens.

## Content guidelines

- Keep the label short, clear, and scannable.
- Use the placeholder to illustrate the expected input, never to replace the label.
- Error messages: tell the reader exactly how to fix the issue; do not offer multiple options.
- Warning messages: short and precise; do not cause panic.
- Success messages: clear, positive, and short.

* **Do:** Use a fieldset for groups of binary inputs or multiple inputs that form a single value.
* **Do:** Use nested fields when each input needs its own label and validation.
* **Don't:** Mark required fields with an asterisk; flag optional fields instead.
* **Don't:** Use a fieldset to group separate inputs or for layout.

## Technical implementation

See the [Field Storybook page](http://localhost:6006/?path=/docs/components-field--docs) for the full props, snippets, context wiring, and accessibility tables (run `pnpm --filter @design-atlas/storybook dev` locally). Source code lives in [`packages/svelte/src/lib/Field/`](https://github.com/OSMBrasil/design-atlas/tree/main/packages/svelte/src/lib/Field).

## Keyboard navigation

| Key | Function |
| :---- | :---- |
| <kbd>Tab</kbd> | Moves focus to the next interactive element in tab order (the wrapped control). |
| <kbd>Shift</kbd> \+ <kbd>Tab</kbd> | Moves focus to the previous interactive element. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Activates the focused control within the Field (native control behavior). |