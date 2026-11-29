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
      kind: "primary",
      selectionMode: "none",
      stacked: false,
      ariaLabel: "Map view actions",
    },
    argTypes: {
      kind: {
        control: "inline-radio",
        options: ["primary", "outline", "ghost"],
        description:
          "Visual style applied to the group and inherited by child AtlButton elements.",
        table: { category: "Appearance" },
      },
      selectionMode: {
        control: "inline-radio",
        options: ["none", "single", "multiple"],
        description:
          'Selection mode: "none" (action bar), "single" (segmented switch), or "multiple" (multi-toggle).',
        table: { category: "Behavior" },
      },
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

<script lang="ts">
  let outlineLayer = $state("standard");
  let ghostView = $state("map");
  let multiLayers = $state(["roads", "buildings"]);
  let stackedMode = $state("walk");
  let activeTool = $state("pan");
</script>

{#snippet template(args: ComponentProps<typeof AtlButtonGroup>)}
  <AtlButtonGroup {...args}>
    <AtlButton value="first">First</AtlButton>
    <AtlButton value="second">Second</AtlButton>
    <AtlButton value="third">Third</AtlButton>
  </AtlButtonGroup>
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story:
          'Default connected primary button group (`kind="primary"`, `selectionMode="none"`).',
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
  name="Outline"
  args={{ kind: "outline", ariaLabel: "Layer actions" }}
  parameters={{
    docs: {
      description: {
        story:
          'Connected `kind="outline"` button group with a single outer accent border and crisp 1px internal dividers.',
      },
    },
  }}
/>

<Story
  name="Ghost"
  args={{ kind: "ghost", ariaLabel: "Subtle actions" }}
  parameters={{
    docs: {
      description: {
        story:
          'Segmented `kind="ghost"` button group inside a subtle neutral track.',
      },
    },
  }}
/>

<Story
  name="SingleSwitchOutline"
  parameters={{
    docs: {
      description: {
        story:
          'Interactive segmented switch (`kind="outline"`, `selectionMode="single"`, `bind:selected`). Clicking an option selects it with `aria-pressed="true"` and deselects the others.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const standard = canvas.getByRole("button", { name: "Standard" });
    const satellite = canvas.getByRole("button", { name: "Satellite" });

    await expect(standard).toHaveAttribute("aria-pressed", "true");
    await expect(satellite).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(satellite);
    await expect(satellite).toHaveAttribute("aria-pressed", "true");
    await expect(standard).toHaveAttribute("aria-pressed", "false");
  }}
>
  {#snippet template()}
    <AtlButtonGroup
      kind="outline"
      selectionMode="single"
      bind:selected={outlineLayer}
      ariaLabel="Base map layer"
    >
      <AtlButton value="standard">Standard</AtlButton>
      <AtlButton value="satellite">Satellite</AtlButton>
      <AtlButton value="terrain">Terrain</AtlButton>
    </AtlButtonGroup>
  {/snippet}
</Story>

<Story
  name="SingleSwitchGhost"
  parameters={{
    docs: {
      description: {
        story:
          'Segmented switch using `kind="ghost"` and `selectionMode="single"`, highlighting the active option on a subtle track.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const mapBtn = canvas.getByRole("button", { name: "Map" });
    const listBtn = canvas.getByRole("button", { name: "List" });

    await expect(mapBtn).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(listBtn);
    await expect(listBtn).toHaveAttribute("aria-pressed", "true");
    await expect(mapBtn).toHaveAttribute("aria-pressed", "false");
  }}
>
  {#snippet template()}
    <AtlButtonGroup
      kind="ghost"
      selectionMode="single"
      bind:selected={ghostView}
      ariaLabel="Display mode"
    >
      <AtlButton value="map" icon="map-fill">Map</AtlButton>
      <AtlButton value="list" icon="layers-fill">List</AtlButton>
      <AtlButton value="explore" icon="explore-fill">Explore</AtlButton>
    </AtlButtonGroup>
  {/snippet}
</Story>

<Story
  name="MultipleSelect"
  parameters={{
    docs: {
      description: {
        story:
          'Multi-selection toggle group (`selectionMode="multiple"`, `bind:selected` array) allowing any combination of options to stay active simultaneously.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const roads = canvas.getByRole("button", { name: "Roads" });
    const waterways = canvas.getByRole("button", { name: "Waterways" });

    await expect(roads).toHaveAttribute("aria-pressed", "true");
    await expect(waterways).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(waterways);
    await expect(waterways).toHaveAttribute("aria-pressed", "true");
    await expect(roads).toHaveAttribute("aria-pressed", "true");
  }}
>
  {#snippet template()}
    <AtlButtonGroup
      kind="outline"
      selectionMode="multiple"
      bind:selected={multiLayers}
      ariaLabel="Visible map overlays"
    >
      <AtlButton value="roads">Roads</AtlButton>
      <AtlButton value="buildings">Buildings</AtlButton>
      <AtlButton value="waterways">Waterways</AtlButton>
    </AtlButtonGroup>
  {/snippet}
</Story>

<Story
  name="Stacked"
  parameters={{
    docs: {
      description: {
        story:
          'Vertically stacked selectable button group (`stacked={true}`, `kind="outline"`, `selectionMode="single"`). Use `ArrowUp` / `ArrowDown` to move focus.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Routing profile" });
    await expect(group).toHaveClass("atl-button-group--stacked");
  }}
>
  {#snippet template()}
    <AtlButtonGroup
      kind="outline"
      selectionMode="single"
      stacked
      bind:selected={stackedMode}
      ariaLabel="Routing profile"
    >
      <AtlButton value="walk" icon="directions-fill">Walking</AtlButton>
      <AtlButton value="route" icon="route-fill">Driving</AtlButton>
      <AtlButton value="explore" icon="navigation-fill">Navigation</AtlButton>
    </AtlButtonGroup>
  {/snippet}
</Story>

<Story
  name="IconOnlyToolbar"
  parameters={{
    docs: {
      description: {
        story:
          'Compact icon-only segmented toolbar (`kind="outline"`, `selectionMode="single"`) with accessible `iconDescription` labels.',
      },
    },
  }}
>
  {#snippet template()}
    <AtlButtonGroup
      kind="outline"
      selectionMode="single"
      bind:selected={activeTool}
      ariaLabel="Map editing tools"
    >
      <AtlButton
        value="pan"
        icon="explore-fill"
        iconOnly
        iconDescription="Explore map"
      />
      <AtlButton
        value="pin"
        icon="pin_drop-fill"
        iconOnly
        iconDescription="Drop pin"
      />
      <AtlButton
        value="edit"
        icon="edit-fill"
        iconOnly
        iconDescription="Edit feature"
      />
    </AtlButtonGroup>
  {/snippet}
</Story>
