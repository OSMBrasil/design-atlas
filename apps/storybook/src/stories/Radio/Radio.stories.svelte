<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import AtlRadio from "@atlas/Radio/AtlRadio.svelte";
  import AtlField from "@atlas/Field/AtlField.svelte";

  const { Story } = defineMeta({
    title: "Components/Radio",
    component: AtlRadio,
    tags: ["!autodocs"],
    render: template,
    args: {
      checked: false,
      disabled: false,
      readonly: false,
      required: false,
      error: false,
      errorMessage: "",
      label: "Standard map",
      description: "",
      labelPosition: "end",
      hideLabel: false,
    },
    argTypes: {
      label: {
        control: "text",
        description: "Label text for the radio option.",
        table: { category: "Content" },
      },
      description: {
        control: "text",
        description: "Helper description displayed below the radio option.",
        table: { category: "Content" },
      },
      errorMessage: {
        control: "text",
        description: "Validation error message displayed when error is true.",
        table: { category: "Content" },
      },
      labelPosition: {
        control: "inline-radio",
        options: ["end", "start"],
        description: "Placement of the label relative to the radio circle.",
        table: { category: "Appearance" },
      },
      checked: {
        control: "boolean",
        description: "Checked state for standalone usage.",
        table: { category: "State" },
      },
      disabled: {
        control: "boolean",
        description: "Disables interaction.",
        table: { category: "State" },
      },
      readonly: {
        control: "boolean",
        description: "Focusable read-only guard preventing selection.",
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
  let mapStyle = $state("standard");
  let errorPlan = $state("free");
</script>

{#snippet template(args: ComponentProps<typeof AtlRadio>)}
  <AtlRadio {...args} />
{/snippet}

<Story
  name="BasicUsage"
  play={async ({ canvas, userEvent }) => {
    const radio = canvas.getByRole("radio", { name: "Standard map" });
    await expect(radio).not.toBeChecked();
    await userEvent.click(radio);
    await expect(radio).toBeChecked();
  }}
/>

<Story name="Checked" args={{ checked: true }} />

<Story
  name="LabelStart"
  args={{ labelPosition: "start", label: "Label before radio" }}
/>

<Story
  name="WithDescription"
  args={{
    label: "Vector tiles",
    description: "Crisp labels at every zoom level with lower bandwidth.",
  }}
/>

<Story name="Disabled" args={{ disabled: true, checked: true }} />

<Story
  name="Readonly"
  args={{ readonly: true, checked: true, label: "Locked option" }}
/>

<Story
  name="Error"
  args={{
    error: true,
    errorMessage: "Select a valid projection.",
    label: "Custom projection",
  }}
/>

<Story
  name="GroupedWithField"
  parameters={{
    docs: {
      description: {
        story:
          "Group `<AtlRadio>` options inside `<AtlField isFieldset>` using `bind:group` and a shared `name` for native single-tab-stop Arrow-key cycling, shared `<legend>`, and description.",
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const standard = canvas.getByRole("radio", { name: "Standard" });
    const satellite = canvas.getByRole("radio", { name: "Satellite" });
    await expect(standard).toBeChecked();
    await expect(satellite).not.toBeChecked();
    await userEvent.click(satellite);
    await expect(satellite).toBeChecked();
    await expect(standard).not.toBeChecked();
  }}
>
  {#snippet template()}
    <AtlField
      isFieldset
      label="Base map style"
      labelDescription="Choose the default basemap for this project."
    >
      <AtlRadio
        bind:group={mapStyle}
        name="base-map-style"
        value="standard"
        label="Standard"
      />
      <AtlRadio
        bind:group={mapStyle}
        name="base-map-style"
        value="satellite"
        label="Satellite"
      />
      <AtlRadio
        bind:group={mapStyle}
        name="base-map-style"
        value="terrain"
        label="Terrain"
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
          'Wrapping `<AtlRadio>` options in `<AtlField isFieldset status="error">` propagates error styling to enabled options and displays the inline validation message.',
      },
    },
  }}
>
  {#snippet template()}
    <AtlField
      isFieldset
      label="Plan"
      status="error"
      messages={{ error: "Select a plan compatible with your workspace." }}
    >
      <AtlRadio
        bind:group={errorPlan}
        name="error-plan"
        value="free"
        label="Free"
      />
      <AtlRadio
        bind:group={errorPlan}
        name="error-plan"
        value="pro"
        label="Pro"
      />
      <AtlRadio
        bind:group={errorPlan}
        name="error-plan"
        value="enterprise"
        label="Enterprise (disabled)"
        disabled
      />
    </AtlField>
  {/snippet}
</Story>
