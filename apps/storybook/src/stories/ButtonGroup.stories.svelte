<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import AtlButton from "@atlas/Button/AtlButton.svelte";
  import AtlButtonGroup from "@atlas/Button/AtlButtonGroup.svelte";

  const { Story } = defineMeta({
    title: "Components/ButtonGroup",
    component: AtlButtonGroup,
    tags: ["!autodocs"],
    render: template,
    args: {
      stacked: false,
      ariaLabel: "Map view actions",
    },
    argTypes: {
      stacked: {
        control: "boolean",
        description:
          "Stacks the grouped buttons vertically instead of side-by-side.",
        table: { category: "Appearance" },
      },
      ariaLabel: {
        control: "text",
        description: 'Accessible label for the button group (`role="group"`).',
        table: { category: "Accessibility" },
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlButtonGroup>)}
  <AtlButtonGroup {...args}>
    <AtlButton>First</AtlButton>
    <AtlButton>Second</AtlButton>
    <AtlButton>Third</AtlButton>
  </AtlButtonGroup>
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story:
          "Default connected horizontal button group (`stacked={false}`) with outer rounded corners and internal dividers.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Map view actions" });
    await expect(group).toBeVisible();
    await expect(canvas.getAllByRole("button")).toHaveLength(3);
  }}
/>

<Story
  name="Stacked"
  args={{ stacked: true, ariaLabel: "Vertical map controls" }}
  parameters={{
    docs: {
      description: {
        story:
          "Vertically stacked button group (`stacked={true}`) for narrow panels, toolbars, or compact layouts.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Vertical map controls" });
    await expect(group).toHaveClass("atl-button-group--stacked");
  }}
/>

<Story
  name="WithIcons"
  args={{ ariaLabel: "History actions" }}
  parameters={{
    docs: {
      description: {
        story:
          "Grouping `AtlButton` components with icons from `@design-atlas/ms-icons`.",
      },
    },
  }}
>
  {#snippet template(args)}
    <AtlButtonGroup {...args}>
      <AtlButton icon="undo">Undo</AtlButton>
      <AtlButton icon="redo">Redo</AtlButton>
      <AtlButton icon="save-fill">Save</AtlButton>
    </AtlButtonGroup>
  {/snippet}
</Story>

<Story
  name="OutlineGroup"
  args={{ ariaLabel: "Layer selection" }}
  parameters={{
    docs: {
      description: {
        story: 'Connected group composed of `kind="outline"` buttons.',
      },
    },
  }}
>
  {#snippet template(args)}
    <AtlButtonGroup {...args}>
      <AtlButton kind="outline">Standard</AtlButton>
      <AtlButton kind="outline">Satellite</AtlButton>
      <AtlButton kind="outline">Terrain</AtlButton>
    </AtlButtonGroup>
  {/snippet}
</Story>

<Story
  name="IconOnlyToolbar"
  args={{ ariaLabel: "Zoom controls" }}
  parameters={{
    docs: {
      description: {
        story:
          "Compact segmented toolbar composed of `iconOnly` buttons with accessible `iconDescription` labels.",
      },
    },
  }}
>
  {#snippet template(args)}
    <AtlButtonGroup {...args}>
      <AtlButton icon="zoom_in" iconOnly iconDescription="Zoom in" />
      <AtlButton icon="zoom_out" iconOnly iconDescription="Zoom out" />
      <AtlButton
        icon="my_location-fill"
        iconOnly
        iconDescription="Center on my location"
      />
    </AtlButtonGroup>
  {/snippet}
</Story>
