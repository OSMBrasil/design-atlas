<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import AtlCheckbox from "@atlas/Checkbox/AtlCheckbox.svelte";
  import AtlField from "@atlas/Field/AtlField.svelte";

  const { Story } = defineMeta({
    title: "Components/Checkbox",
    component: AtlCheckbox,
    tags: ["!autodocs"],
    render: template,
    args: {
      checked: false,
      indeterminate: false,
      disabled: false,
      readonly: false,
      required: false,
      error: false,
      errorMessage: "",
      label: "Receive map updates",
      description: "",
      hideLabel: false,
    },
    argTypes: {
      label: {
        control: "text",
        description: "Label text for the checkbox.",
        table: { category: "Content" },
      },
      description: {
        control: "text",
        description: "Helper description displayed below the checkbox.",
        table: { category: "Content" },
      },
      errorMessage: {
        control: "text",
        description: "Validation error message displayed when error is true.",
        table: { category: "Content" },
      },
      checked: {
        control: "boolean",
        description: "Checked state (bindable via bind:checked).",
        table: { category: "State" },
      },
      indeterminate: {
        control: "boolean",
        description: "Mixed/indeterminate visual and DOM state.",
        table: { category: "State" },
      },
      disabled: {
        control: "boolean",
        description: "Disables interaction.",
        table: { category: "State" },
      },
      readonly: {
        control: "boolean",
        description: "Focusable read-only guard preventing toggles.",
        table: { category: "State" },
      },
      error: {
        control: "boolean",
        description: "Applies error styling and aria-invalid.",
        table: { category: "State" },
      },
      hideLabel: {
        control: "boolean",
        description: "Visually hides the label with .sr-only.",
        table: { category: "Accessibility" },
      },
    },
  });
</script>

<script lang="ts">
  let fieldSelected = $state(["roads", "buildings"]);
  let errorSelected = $state<string[]>([]);
</script>

{#snippet template(args: ComponentProps<typeof AtlCheckbox>)}
  <AtlCheckbox {...args} />
{/snippet}

<Story
  name="BasicUsage"
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Receive map updates",
    });
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  }}
/>

<Story name="Checked" args={{ checked: true }} />

<Story
  name="Indeterminate"
  args={{ indeterminate: true, label: "Select all layers" }}
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(checkbox.indeterminate).toBe(true);
    await userEvent.click(checkbox);
    await expect(checkbox.indeterminate).toBe(false);
    await expect(checkbox).toBeChecked();
  }}
/>

<Story
  name="WithDescription"
  args={{
    label: "Enable offline tiles",
    description: "Stores vector map tiles locally for offline navigation.",
  }}
/>

<Story name="Disabled" args={{ disabled: true, checked: true }} />

<Story
  name="Readonly"
  args={{ readonly: true, checked: true, label: "Locked preference" }}
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox");
    await expect(checkbox).toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  }}
/>

<Story
  name="Error"
  args={{
    error: true,
    errorMessage: "You must accept the terms to continue.",
    label: "Accept terms of service",
  }}
/>

<Story
  name="GroupedWithField"
  parameters={{
    docs: {
      description: {
        story:
          "Group multiple `<AtlCheckbox>` options inside `<AtlField isFieldset>` using `bind:group` for shared legend, description, and disabled/error propagation.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const roads = canvas.getByRole("checkbox", { name: "Roads" });
    const waterways = canvas.getByRole("checkbox", { name: "Waterways" });
    await expect(roads).toBeChecked();
    await expect(waterways).not.toBeChecked();
    await userEvent.click(waterways);
    await expect(waterways).toBeChecked();
  }}
>
  {#snippet template()}
    <AtlField
      isFieldset
      label="Map layers"
      labelDescription="Select the overlays to display on the map."
    >
      <AtlCheckbox bind:group={fieldSelected} value="roads" label="Roads" />
      <AtlCheckbox
        bind:group={fieldSelected}
        value="buildings"
        label="Buildings"
      />
      <AtlCheckbox
        bind:group={fieldSelected}
        value="waterways"
        label="Waterways"
      />
    </AtlField>
  {/snippet}
</Story>

<Story
  name="GroupedFieldError"
  parameters={{
    docs: {
      description: {
        story:
          'Wrapping `<AtlCheckbox>` items in `<AtlField isFieldset status="error">` propagates error styling to enabled checkboxes and displays the inline validation message.',
      },
    },
  }}
>
  {#snippet template()}
    <AtlField
      isFieldset
      label="Required permissions"
      status="error"
      messages={{ error: "Select at least one permission." }}
    >
      <AtlCheckbox bind:group={errorSelected} value="read" label="Read maps" />
      <AtlCheckbox
        bind:group={errorSelected}
        value="write"
        label="Edit features"
      />
      <AtlCheckbox
        bind:group={errorSelected}
        value="admin"
        label="Admin (disabled)"
        disabled
      />
    </AtlField>
  {/snippet}
</Story>
