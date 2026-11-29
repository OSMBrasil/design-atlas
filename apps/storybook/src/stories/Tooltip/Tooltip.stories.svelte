<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import { info } from "@design-atlas/ms-icons";
  import AtlTooltip from "@atlas/Tooltip/AtlTooltip.svelte";

  const { Story } = defineMeta({
    title: "Components/Tooltip",
    component: AtlTooltip,
    tags: ["!autodocs"],
    render: template,
    args: {
      text: "Tooltip text",
      direction: "bottom",
      variant: "default",
      disabled: false,
    },
    argTypes: {
      variant: {
        control: "inline-radio",
        options: ["default", "definition", "icon"],
      },
      direction: {
        control: "select",
        options: [
          "top",
          "top-start",
          "top-end",
          "bottom",
          "bottom-start",
          "bottom-end",
          "left",
          "left-start",
          "left-end",
          "right",
          "right-start",
          "right-end",
        ],
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlTooltip>)}
  <div style="padding: 48px; display: flex; justify-content: center;">
    <AtlTooltip {...args}>
      {#if args.children}
        {@render args.children()}
      {:else}
        Hover me
      {/if}
    </AtlTooltip>
  </div>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const trigger = canvas.getByText(/hover me/i);
    await userEvent.hover(trigger);
    const tooltip = await canvas.findByRole("tooltip");
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveTextContent("Tooltip text");
    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByRole("tooltip")).toBeNull();
  }}
/>

<Story
  name="Definition"
  args={{
    variant: "definition",
    text: "OpenStreetMap is a collaborative project to create a free editable geographic database of the world.",
  }}
>
  OpenStreetMap
</Story>

<Story
  name="Icon"
  args={{
    variant: "icon",
    icon: info,
    text: "More information about this layer",
  }}
/>

<Story name="Top" args={{ direction: "top" }} />

<Story name="Right" args={{ direction: "right" }} />

<Story name="Left" args={{ direction: "left" }} />

<Story
  name="LongText"
  args={{
    text: "This is a longer tooltip description that wraps cleanly across multiple lines when it exceeds the maximum width.",
  }}
/>
