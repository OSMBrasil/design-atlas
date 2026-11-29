<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import AtlTextArea from "@atlas/TextArea/AtlTextArea.svelte";

  const { Story } = defineMeta({
    title: "Components/TextArea",
    component: AtlTextArea,
    tags: ["!autodocs"],
    render: template,
    args: {
      label: "Description",
      placeholder: "Write here",
      value: "",
      status: "default",
      invalid: false,
      rows: 3,
      disabled: false,
      readonly: false,
      required: false,
      autosize: false,
      description: "",
    },
    argTypes: {
      status: {
        control: "select",
        options: ["default", "error", "success"],
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlTextArea>)}
  <AtlTextArea {...args} />
{/snippet}

<Story name="Default" />

<Story name="Success" args={{ status: "success" }} />

<Story name="Error" args={{ invalid: true }} />

<Story
  name="MaxCount"
  args={{
    label: "Bio",
    maxCount: 120,
    value: "OpenStreetMap contributor",
    placeholder: "Tell us about yourself",
  }}
  play={async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox");
    await expect(canvas.getByText("25/120")).toBeVisible();
    await userEvent.type(textarea, "!");
    await expect(canvas.getByText("26/120")).toBeVisible();
  }}
/>

<Story
  name="Autosize"
  args={{
    autosize: true,
    placeholder: "Type multiple lines to grow automatically",
    value: "Line 1\nLine 2\nLine 3\nLine 4",
  }}
/>

<Story name="Disabled" args={{ disabled: true }} />

<Story name="Readonly" args={{ readonly: true, value: "Read-only value" }} />
