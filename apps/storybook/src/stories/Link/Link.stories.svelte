<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import { download } from "@design-atlas/ms-icons";
  import AtlLink from "@atlas/Link/AtlLink.svelte";

  const { Story } = defineMeta({
    title: "Components/Link",
    component: AtlLink,
    tags: ["!autodocs"],
    render: template,
    args: {
      href: "#",
      variant: "underline",
      size: "md",
      external: false,
      disabled: false,
      inline: false,
      leftIcon: false,
    },
    argTypes: {
      variant: {
        control: "inline-radio",
        options: ["underline", "basic"],
      },
      size: {
        control: "inline-radio",
        options: ["md", "sm"],
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlLink>)}
  <AtlLink {...args}>
    {#if args.children}
      {@render args.children()}
    {:else}
      Example link
    {/if}
  </AtlLink>
{/snippet}

<Story name="Default" />

<Story name="Basic" args={{ variant: "basic" }} />

<Story name="Small" args={{ size: "sm" }}>Small link</Story>

<Story
  name="External"
  args={{ href: "https://www.openstreetmap.org", external: true }}
  play={async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: /openstreetmap/i });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }}
>
  OpenStreetMap
</Story>

<Story name="WithIcon" args={{ icon: download, leftIcon: true }}>
  Download map data
</Story>

<Story
  name="Disabled"
  args={{ href: "https://www.openstreetmap.org", disabled: true }}
  play={async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: /disabled link/i });
    await expect(link).toHaveAttribute("aria-disabled", "true");
    await expect(link).not.toHaveAttribute("href");
  }}
>
  Disabled link
</Story>
