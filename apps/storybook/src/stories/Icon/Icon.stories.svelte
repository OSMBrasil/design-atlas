<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import AtlIcon from "@atlas/Icon/AtlIcon.svelte";

  const { Story } = defineMeta({
    title: "Components/Icon",
    component: AtlIcon,
    tags: ["!autodocs"],
    render: template,
    args: {
      icon: "info-fill",
      size: "1.5rem",
      label: "",
    },
    argTypes: {
      icon: {
        control: "select",
        options: [
          "info",
          "info-fill",
          "check_circle",
          "check_circle-fill",
          "warning",
          "warning-fill",
          "report",
          "report-fill",
          "close",
          "person",
          "keyboard_arrow_down",
          "keyboard_arrow_up",
          "chevron_right",
          "arrow_forward",
          "arrow_back",
          "open_in_new",
          "map",
          "location_on",
          "layers",
        ],
      },
      size: { control: "text" },
      label: { control: "text" },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlIcon>)}
  <AtlIcon {...args} />
{/snippet}

<Story name="Default" />

<Story name="DirectionalRTL" args={{ icon: "arrow_forward" }} />

<Story
  name="Informative"
  args={{ icon: "warning-fill", label: "Warning" }}
  play={async ({ canvas }) => {
    const img = canvas.getByRole("img", { name: "Warning" });
    await expect(img).toBeVisible();
  }}
/>
