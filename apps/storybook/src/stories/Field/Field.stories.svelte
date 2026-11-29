<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import AtlField from "@atlas/Field/AtlField.svelte";
  import AtlTextInput from "@atlas/AtlTextInput.svelte";
  import AtlTextArea from "@atlas/AtlTextArea.svelte";
  import AtlSelect from "@atlas/AtlSelect.svelte";
  import AtlToggleSwitch from "@atlas/ToggleSwitch/AtlToggleSwitch.svelte";
  import AtlRadioGroup from "@atlas/Radio/AtlRadioGroup.svelte";
  import AtlRadio from "@atlas/Radio/AtlRadio.svelte";

  const { Story } = defineMeta({
    title: "Components/Field",
    component: AtlField,
    tags: ["!autodocs"],
    render: template,
    args: {
      label: "Username",
      labelDescription: "",
      labelIcon: "",
      optional: false,
      optionalLabel: "",
      hideLabel: false,
      isFieldset: false,
      disabled: false,
      required: false,
      status: "default",
      messages: {},
      id: "",
    },
    argTypes: {
      label: {
        control: "text",
        description:
          "Plain-text label rendered via <AtlLabel> when the label slot is not provided.",
        table: { category: "Content" },
      },
      labelDescription: {
        control: "text",
        description:
          "Helper description below the label, linked to the control via aria-describedby.",
        table: { category: "Content" },
      },
      optionalLabel: {
        control: "text",
        description:
          'Custom optional indicator text (falls back to the locale default "(optional)").',
        table: { category: "Content" },
      },
      messages: {
        control: "object",
        description:
          "Validation message text keyed by status ({ error, warning, success }). The message matching status is shown.",
        table: { category: "Content" },
      },
      labelIcon: {
        control: "text",
        description:
          "Decorative icon from @design-atlas/ms-icons before the label text. Avoid when the control already has a start icon.",
        table: { category: "Appearance" },
      },
      optional: {
        control: "boolean",
        description:
          "Displays the localized optional indicator. Fields are assumed required by default.",
        table: { category: "Appearance" },
      },
      isFieldset: {
        control: "boolean",
        description:
          "Wraps the field in a semantic <fieldset> + <legend> for a group of inputs.",
        table: { category: "Behavior" },
      },
      hideLabel: {
        control: "boolean",
        description:
          "Visually hides the label and description (.sr-only) while keeping them accessible.",
        table: { category: "Accessibility" },
      },
      disabled: {
        control: "boolean",
        description:
          "Disables the whole field and propagates disabled state to descendant controls and nested fields.",
        table: { category: "State" },
      },
      required: {
        control: "boolean",
        description:
          "Propagates required to descendant controls for native validation. No visual asterisk.",
        table: { category: "State" },
      },
      status: {
        control: "inline-radio",
        options: ["default", "error", "warning", "success"],
        description:
          "Validation status. Controls which message shows and propagates error styling to controls.",
        table: { category: "State" },
      },
      id: {
        control: "text",
        description:
          "Unique ID base for the field (auto-generated via createIdScope when omitted).",
        table: { category: "Accessibility" },
      },
      ref: {
        control: false,
        description: "Bindable reference to the root <div> (or <fieldset>).",
        table: { category: "Accessibility" },
      },
    },
  });
</script>

<script lang="ts">
  let username = $state("");
  let bio = $state("");
  let country = $state(undefined);
  let notifications = $state(false);
  let plan = $state("free");
  let nestedFirst = $state("");
  let nestedLast = $state("");
</script>

{#snippet template(args: ComponentProps<typeof AtlField>)}
  <AtlField {...args}>
    <AtlTextInput placeholder="Enter your username" bind:value={username} />
  </AtlField>
{/snippet}

<Story
  name="BasicUsage"
  args={{ labelDescription: "Choose a unique public name." }}
  parameters={{
    docs: {
      description: {
        story:
          "Field wraps a control with an accessible label and description. The control picks up the field `id` and `aria-describedby` automatically through context.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const input = canvas.getByRole("textbox");
    const label = canvas.getByText("Username");
    await expect(label).toHaveAttribute("for", input.id);
    await expect(input).toHaveAccessibleDescription(
      "Choose a unique public name.",
    );
  }}
/>

<Story
  name="Optional"
  args={{ label: "Middle name", optional: true }}
  parameters={{
    docs: {
      description: {
        story:
          "Fields are assumed required by default. Set `optional={true}` to flag an optional field with the localized `(optional)` indicator (no asterisk is used).",
      },
    },
  }}
  play={async ({ canvas }) => {
    await expect(canvas.getByText("(optional)")).toBeVisible();
  }}
/>

<Story
  name="HelpText"
  args={{ label: "Bio" }}
  parameters={{
    docs: {
      description: {
        story:
          "The `help-text` slot adds supplementary guidance below the control and accepts markup (for example a character counter). It is linked via `aria-describedby`.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox");
    await expect(textarea).toHaveAccessibleDescription(/0 \/ 160 characters/);
  }}
>
  {#snippet template()}
    <AtlField label="Bio">
      <AtlTextArea label="" rows={3} bind:value={bio} />
      {#snippet helpText()}
        <span>{bio.length} / 160 characters</span>
      {/snippet}
    </AtlField>
  {/snippet}
</Story>

<Story
  name="ValidationError"
  args={{
    status: "error",
    messages: { error: "Username must be at least 2 characters." },
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Set `status=\"error\"` and `messages.error` to show an inline error message (`role=\"alert\"`). The wrapped control receives error styling automatically.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const alert = canvas.getByRole("alert");
    await expect(alert).toHaveTextContent(
      "Username must be at least 2 characters.",
    );
    const input = canvas.getByRole("textbox");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription(
      "Username must be at least 2 characters.",
    );
  }}
/>

<Story
  name="ValidationWarning"
  args={{
    status: "warning",
    messages: { warning: "Usernames are case-sensitive." },
  }}
  parameters={{
    docs: {
      description: {
        story:
          "A warning shows only the message—inputs do not display a visual warning state.",
      },
    },
  }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Usernames are case-sensitive.",
    );
    await expect(canvas.getByRole("textbox")).not.toHaveAttribute(
      "aria-invalid",
      "true",
    );
  }}
/>

<Story
  name="ValidationSuccess"
  args={{
    status: "success",
    messages: { success: "This username is available." },
  }}
  parameters={{
    docs: {
      description: {
        story:
          "A success message uses `role=\"status\"`. Inputs do not display a visual success state from the field.",
      },
    },
  }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "This username is available.",
    );
  }}
/>

<Story
  name="RichErrorMessage"
  args={{ status: "error" }}
  parameters={{
    docs: {
      description: {
        story:
          "The `error` slot overrides `messages.error` with rich markup (links, emphasis). `warning` and `success` slots work the same way.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const alert = canvas.getByRole("alert");
    await expect(alert).toHaveTextContent("Read the naming rules");
    await expect(alert.querySelector("a")).not.toBeNull();
  }}
>
  {#snippet template()}
    <AtlField label="Username" status="error">
      <AtlTextInput placeholder="Enter your username" />
      {#snippet error()}
        Invalid name. <a href="#rules">Read the naming rules</a>.
      {/snippet}
    </AtlField>
  {/snippet}
</Story>

<Story
  name="FieldsetRadioGroup"
  args={{ isFieldset: true, label: "Plan" }}
  parameters={{
    docs: {
      description: {
        story:
          "Set `isFieldset={true}` for a group of inputs: the wrapper becomes a `<fieldset>` with a `<legend>`. The group inherits disabled and error state from the field.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const labelText = canvas.getByText("Plan");
    await expect(labelText.closest("legend")).not.toBeNull();
    await expect(canvas.getByRole("radio", { name: "Free" })).toBeVisible();
    await expect(canvas.getByRole("radio", { name: "Pro" })).toBeVisible();
  }}
>
  {#snippet template()}
    <AtlField isFieldset label="Plan">
      <AtlRadioGroup label="" bind:selected={plan}>
        <AtlRadio value="free">Free</AtlRadio>
        <AtlRadio value="pro">Pro</AtlRadio>
      </AtlRadioGroup>
    </AtlField>
  {/snippet}
</Story>

<Story
  name="NestedFields"
  args={{ isFieldset: true, label: "Full name" }}
  parameters={{
    docs: {
      description: {
        story:
          "Nest fields inside a fieldset when each input needs its own label and validation. Nested labels use a regular font weight and inherit `disabled` from the parent.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const first = canvas.getByRole("textbox", { name: "First name" });
    const last = canvas.getByRole("textbox", { name: "Last name" });
    await expect(first).toBeVisible();
    await expect(last).toBeVisible();
    const outer = first.closest("fieldset");
    await expect(outer).not.toBeNull();
  }}
>
  {#snippet template()}
    <AtlField isFieldset label="Full name">
      <AtlField label="First name">
        <AtlTextInput bind:value={nestedFirst} />
      </AtlField>
      <AtlField label="Last name">
        <AtlTextInput bind:value={nestedLast} />
      </AtlField>
    </AtlField>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true, labelDescription: "Managed by your administrator." }}
  parameters={{
    docs: {
      description: {
        story:
          "`disabled={true}` disables the whole field and propagates to the wrapped control (and nested fields).",
      },
    },
  }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole("textbox")).toBeDisabled();
  }}
/>

<Story
  name="HiddenLabel"
  args={{ hideLabel: true }}
  parameters={{
    docs: {
      description: {
        story:
          "`hideLabel={true}` visually hides the label and description while keeping the accessible name for screen readers.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const input = canvas.getByRole("textbox");
    await expect(input).toHaveAccessibleName("Username");
  }}
/>

<Story
  name="WithSelect"
  args={{ label: "Country" }}
  parameters={{
    docs: {
      description: {
        story:
          "Field wraps any control. Here a Select inherits the field id and description; its own label is suppressed inside the field.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const combobox = canvas.getByRole("combobox");
    await expect(combobox).toHaveAccessibleName("Country");
  }}
>
  {#snippet template()}
    <AtlField label="Country" labelDescription="Used for regional settings.">
      <AtlSelect
        label=""
        options={["Brazil", "Argentina", "Chile"]}
        bind:value={country}
      />
    </AtlField>
  {/snippet}
</Story>

<Story
  name="WithToggleSwitch"
  args={{ label: "Notifications" }}
  parameters={{
    docs: {
      description: {
        story:
          "A ToggleSwitch inside Field takes the field label as its accessible name and inherits disabled state.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const toggle = canvas.getByRole("switch", { name: "Notifications" });
    await expect(toggle).toBeVisible();
  }}
>
  {#snippet template()}
    <AtlField label="Notifications">
      <AtlToggleSwitch bind:toggled={notifications} />
    </AtlField>
  {/snippet}
</Story>