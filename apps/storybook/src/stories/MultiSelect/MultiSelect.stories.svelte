<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import { publicIcon } from "@design-atlas/ms-icons";
  import AtlMultiSelect from "@atlas/MultiSelect/AtlMultiSelect.svelte";

  const { Story } = defineMeta({
    title: "Components/MultiSelect",
    component: AtlMultiSelect,
    tags: ["!autodocs"],
    render: template,
    args: {
      label: "Countries",
      options: ["Brazil", "Argentina", "Chile", "Uruguay"],
      value: [],
      placeholder: "Select options",
      disabled: false,
      invalid: false,
      clearable: true,
      optional: false,
      description: "",
      visuallyHidden: false,
      isLegend: false,
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlMultiSelect>)}
  <AtlMultiSelect {...args} />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const combobox = canvas.getByRole("combobox");
    await expect(combobox).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(combobox);
    await expect(combobox).toHaveAttribute("aria-expanded", "true");

    const brazil = canvas.getByRole("option", { name: /brazil/i });
    const chile = canvas.getByRole("option", { name: /chile/i });
    await userEvent.click(brazil);
    await userEvent.click(chile);

    await expect(brazil).toHaveAttribute("aria-selected", "true");
    await expect(chile).toHaveAttribute("aria-selected", "true");
    await expect(combobox).toHaveTextContent(/brazil, chile/i);

    const clearButton = canvas.getByRole("button", { name: /clear/i });
    await userEvent.click(clearButton);
    await expect(combobox).toHaveTextContent(/select options/i);
  }}
/>

<Story name="Preselected" args={{ value: ["Brazil", "Argentina"] }} />

<Story name="Invalid" args={{ invalid: true }} />

<Story name="Disabled" args={{ disabled: true, value: ["Brazil"] }} />

<Story
  name="WithIcon"
  args={{
    icon: publicIcon,
    value: ["Brazil"],
  }}
/>
