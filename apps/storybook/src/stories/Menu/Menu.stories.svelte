<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import { map, notifications, settings, layers, moreVert } from "@design-atlas/ms-icons";
  import AtlMenu from "@atlas/Menu/AtlMenu.svelte";
  import AtlMenuItem from "@atlas/Menu/AtlMenuItem.svelte";
  import AtlMenuDivider from "@atlas/Menu/AtlMenuDivider.svelte";
  import AtlMenuButton from "@atlas/Menu/AtlMenuButton.svelte";

  const { Story } = defineMeta({
    title: "Components/Menu",
    component: AtlMenu,
    tags: ["!autodocs"],
    render: template,
    args: {
      items: [
        { label: "Map", href: "#" },
        { label: "Notifications", href: "#", badgeNumber: 3 },
        { label: "Settings", href: "#", chevron: true },
        { label: "Unavailable", href: "#", disabled: true },
      ],
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlMenu>)}
  <AtlMenu {...args} />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole("menu");
    await expect(menu).toBeVisible();
    const mapItem = canvas.getByRole("menuitem", { name: /map/i });
    const notificationsItem = canvas.getByRole("menuitem", { name: /notifications/i });
    mapItem.focus();
    await expect(mapItem).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(notificationsItem).toHaveFocus();
  }}
/>

<Story
  name="WithIconsAndBadgeCap"
  args={{
    items: [
      { label: "Map", href: "#", icon: map },
      { label: "Notifications", href: "#", icon: notifications, badgeNumber: 120 },
      { label: "Settings", href: "#", icon: settings, chevron: true },
      { label: "Unavailable", href: "#", icon: layers, disabled: true },
    ],
  }}
/>

<Story name="Compositional" asChild>
  <AtlMenu>
    <AtlMenuItem label="Map" icon={map} shortcut="Ctrl+M" />
    <AtlMenuItem label="Notifications" icon={notifications} badgeNumber={5} />
    <AtlMenuDivider />
    <AtlMenuItem label="Delete layer" danger />
  </AtlMenu>
</Story>

<Story
  name="MenuButton"
  asChild
  play={async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /actions/i });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const editItem = canvas.getByRole("menuitem", { name: /edit/i });
    await expect(editItem).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toHaveFocus();
  }}
>
  <AtlMenuButton label="Actions">
    <AtlMenuItem label="Edit" />
    <AtlMenuItem label="Duplicate" />
    <AtlMenuDivider />
    <AtlMenuItem label="Delete" danger />
  </AtlMenuButton>
</Story>

<Story name="OverflowMenu" asChild>
  <AtlMenuButton iconOnly icon={moreVert} aria-label="More options">
    <AtlMenuItem label="View details" />
    <AtlMenuItem label="Export GeoJSON" />
    <AtlMenuDivider />
    <AtlMenuItem label="Remove" danger />
  </AtlMenuButton>
</Story>

<Story name="ComboButton" asChild>
  <AtlMenuButton label="Save changes" onaction={() => {}}>
    <AtlMenuItem label="Save as draft" />
    <AtlMenuItem label="Save and publish" />
  </AtlMenuButton>
</Story>
