<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import AtlTextInput from "@atlas/TextInput/AtlTextInput.svelte";

  const { Story } = defineMeta({
    title: "Components/TextInput",
    component: AtlTextInput,
    tags: ["!autodocs"],
    render: template,
    args: {
      placeholder: "Enter text",
      value: "",
      status: "default",
      invalid: false,
      disabled: false,
      readonly: false,
      clearable: false,
      type: "text",
      startIcon: "",
      endIcon: "",
      "aria-label": "Text input",
    },
    argTypes: {
      status: {
        control: "select",
        options: ["default", "error", "success"],
      },
      type: {
        control: "select",
        options: ["text", "email", "password", "search", "url"],
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlTextInput>)}
  <AtlTextInput {...args} />
{/snippet}

<Story name="Default" />

<Story name="Error" args={{ invalid: true }} />

<Story name="Success" args={{ status: "success" }} />

<Story
  name="Clearable"
  args={{ clearable: true, value: "Sample text" }}
  play={async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox");
    await expect(input).toHaveValue("Sample text");
    const clearButton = canvas.getByRole("button", { name: /clear/i });
    await userEvent.click(clearButton);
    await expect(input).toHaveValue("");
  }}
/>

<Story
  name="MaxCount"
  args={{ maxCount: 20, value: "Atlas", placeholder: "Max 20 characters" }}
  play={async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox");
    await expect(canvas.getByText("5/20")).toBeVisible();
    await userEvent.type(input, "!");
    await expect(canvas.getByText("6/20")).toBeVisible();
  }}
/>

<Story
  name="WithIcons"
  args={{
    startIcon: "person",
    endIcon: "info",
    placeholder: "Username",
  }}
/>

<Story
  name="ClearableWithEndIcon"
  args={{
    startIcon: "person",
    endIcon: "info",
    clearable: true,
    value: "OpenStreetMap",
  }}
/>

<Story name="Disabled" args={{ disabled: true }} />

<Story name="Readonly" args={{ readonly: true, value: "Read-only value" }} />
