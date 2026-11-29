<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import { tune, layers, refresh, visibilityOff } from "@design-atlas/ms-icons";
  import AtlTabs from "@atlas/Tabs/AtlTabs.svelte";
  import AtlTab from "@atlas/Tabs/AtlTab.svelte";
  import AtlTabContent from "@atlas/Tabs/AtlTabContent.svelte";

  const { Story } = defineMeta({
    title: "Components/Tabs",
    component: AtlTabs,
    tags: ["!autodocs"],
    render: template,
    args: {
      ariaLabel: "Tabs navigation",
      items: [
        { label: "General", href: "#", selected: true },
        { label: "Layers", href: "#" },
        { label: "History", href: "#" },
        { label: "Disabled", href: "#", disabled: true },
      ],
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlTabs>)}
  <AtlTabs {...args} />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const layersTab = canvas.getByRole("tab", { name: /layers/i });
    const historyTab = canvas.getByRole("tab", { name: /history/i });
    await userEvent.click(layersTab);
    await expect(layersTab).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowRight}");
    await expect(historyTab).toHaveFocus();
  }}
/>

<Story
  name="WithIcons"
  args={{
    ariaLabel: "Tabs navigation",
    items: [
      { label: "General", href: "#", icon: tune, selected: true },
      { label: "Layers", href: "#", icon: layers },
      { label: "History", href: "#", icon: refresh },
      { label: "Disabled", href: "#", icon: visibilityOff, disabled: true },
    ],
  }}
/>

<Story
  name="CompositionalWithPanels"
  asChild
  play={async ({ canvas, userEvent }) => {
    await expect(canvas.getByText(/general settings panel/i)).toBeVisible();
    const layersTab = canvas.getByRole("tab", { name: /layers/i });
    await userEvent.click(layersTab);
    await expect(layersTab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText(/map layers panel/i)).toBeVisible();
  }}
>
  <AtlTabs ariaLabel="Map settings">
    <AtlTab label="General" icon={tune} />
    <AtlTab label="Layers" icon={layers} />
    <AtlTab label="History" icon={refresh} />
    {#snippet content()}
      <AtlTabContent>General settings panel</AtlTabContent>
      <AtlTabContent>Map layers panel</AtlTabContent>
      <AtlTabContent>Edit history panel</AtlTabContent>
    {/snippet}
  </AtlTabs>
</Story>
