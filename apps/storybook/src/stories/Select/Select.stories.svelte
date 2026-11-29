<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import { publicIcon } from "@design-atlas/ms-icons";
  import AtlSelect from "@atlas/Select/AtlSelect.svelte";

  const { Story } = defineMeta({
    title: "Components/Select",
    component: AtlSelect,
    tags: ["!autodocs"],
    render: template,
    args: {
      label: "Country",
      options: ["Brazil", "Argentina", "Chile"],
      placeholder: "Select an option",
      disabled: false,
      invalid: false,
      optional: false,
      description: "",
      variant: "default",
      visuallyHidden: false,
      isLegend: false,
    },
    argTypes: {
      variant: {
        control: "select",
        options: ["default", "active", "icon"],
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlSelect>)}
  <AtlSelect {...args} />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const combobox = canvas.getByRole("combobox");
    await expect(combobox).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(combobox);
    await expect(combobox).toHaveAttribute("aria-expanded", "true");
    const option = canvas.getByRole("option", { name: /brazil/i });
    await userEvent.click(option);
    await expect(combobox).toHaveAttribute("aria-expanded", "false");
    await expect(combobox).toHaveTextContent(/brazil/i);
  }}
/>

<Story name="Invalid" args={{ invalid: true }} />

<Story name="Disabled" args={{ disabled: true }} />

<Story
  name="WithIcon"
  args={{
    icon: publicIcon,
    variant: "icon",
  }}
/>

<Story
  name="WithDescription"
  args={{
    description: "Select the country for your regional settings",
  }}
/>
