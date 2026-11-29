<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import type { ComponentProps } from "svelte";
  import { expect } from "storybook/test";
  import AtlContainer from "@atlas/Container/AtlContainer.svelte";

  const { Story } = defineMeta({
    title: "Components/Container",
    component: AtlContainer,
    tags: ["!autodocs"],
    render: template,
    args: {
      size: "md",
      variant: "default",
    },
    argTypes: {
      size: {
        control: "inline-radio",
        options: ["sm", "md", "lg", "xl"],
      },
      variant: {
        control: "inline-radio",
        options: ["default", "close", "sheet"],
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlContainer>)}
  <AtlContainer {...args}>
    <div style="padding: 16px; border: 1px solid var(--border-color-subtle); border-radius: 4px;">
      Container content
    </div>
  </AtlContainer>
{/snippet}

<Story name="Default" />

<Story
  name="Closable"
  args={{ variant: "close" }}
  play={async ({ canvas, userEvent }) => {
    const closeBtn = canvas.getByRole("button", { name: /close/i });
    await expect(closeBtn).toBeVisible();
    await userEvent.click(closeBtn);
    await expect(canvas.queryByText(/container content/i)).toBeNull();
  }}
/>

<Story
  name="Sheet"
  args={{ variant: "sheet" }}
  play={async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("button", { name: /toggle sheet/i });
    await expect(handle).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(handle);
    await expect(handle).toHaveAttribute("aria-expanded", "false");
  }}
/>

<Story name="Large" args={{ size: "lg" }} />
