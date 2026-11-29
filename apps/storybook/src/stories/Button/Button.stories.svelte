<script module lang="ts">
  import type { ComponentProps } from "svelte";
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { icons } from "@design-atlas/ms-icons";
  import AtlButton from "@atlas/Button/AtlButton.svelte";
  import AtlIconButton from "@atlas/Button/AtlIconButton.svelte";

  const fillIconNames = Object.keys(icons).filter((name) =>
    name.endsWith("-fill"),
  );
  const outlineIconNames = Object.keys(icons).filter(
    (name) => !name.endsWith("-fill"),
  );
  const iconOptions = ["", ...fillIconNames, ...outlineIconNames];

  const { Story } = defineMeta({
    title: "Components/Button",
    component: AtlButton,
    tags: ["!autodocs"],
    render: template,
    args: {
      kind: "primary",
      type: "button",
      disabled: false,
      icon: "",
      iconPosition: "start",
      iconOnly: false,
      iconDescription: "",
    },
    argTypes: {
      kind: {
        control: "select",
        options: ["primary", "outline", "ghost", "danger"],
        description: "Visual style variant of the button.",
        table: { category: "Appearance" },
      },
      icon: {
        control: {
          type: "select",
          labels: { "": "None" },
        },
        options: iconOptions,
        description:
          "Optional icon from @design-atlas/ms-icons (IconDefinition or icon name).",
        table: { category: "Appearance" },
      },
      iconPosition: {
        control: "inline-radio",
        options: ["start", "end"],
        description:
          "Placement of the icon relative to the label (adapts automatically in RTL).",
        table: { category: "Appearance" },
      },
      iconOnly: {
        control: "boolean",
        description:
          "Renders a square icon-only button. Always pair with iconDescription.",
        table: { category: "Appearance" },
      },
      iconDescription: {
        control: "text",
        description:
          "Accessible label (aria-label and tooltip) used when iconOnly is true.",
        table: { category: "Accessibility" },
      },
      href: {
        control: "text",
        description:
          "When provided, renders an <a> element styled as a button.",
        table: { category: "Behavior" },
      },
      type: {
        control: "inline-radio",
        options: ["button", "submit", "reset"],
        description: "Native HTML button type (ignored when href is provided).",
        table: { category: "Behavior" },
      },
      disabled: {
        control: "boolean",
        description: "Disables interaction on the button.",
        table: { category: "State" },
      },
    },
  });
</script>

{#snippet template(args: ComponentProps<typeof AtlButton>)}
  <AtlButton {...args}>Button</AtlButton>
{/snippet}

<Story
  name="BasicUsage"
  parameters={{
    docs: {
      description: {
        story: 'Default primary action button (`kind="primary"`).',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Button" });
    await expect(button).toBeVisible();
    await expect(button).toBeEnabled();
    await userEvent.click(button);
  }}
/>

<Story
  name="Outline"
  args={{ kind: "outline" }}
  parameters={{
    docs: {
      description: {
        story:
          'Secondary bordered action button (`kind="outline"`) for medium-emphasis actions.',
      },
    },
  }}
/>

<Story
  name="Ghost"
  args={{ kind: "ghost" }}
  parameters={{
    docs: {
      description: {
        story:
          'Low-emphasis transparent button (`kind="ghost"`) for subtle inline actions.',
      },
    },
  }}
/>

<Story
  name="Danger"
  args={{ kind: "danger" }}
  parameters={{
    docs: {
      description: {
        story:
          'Destructive action button (`kind="danger"`) for irreversible operations such as deleting data.',
      },
    },
  }}
>
  {#snippet template(args)}
    <AtlButton {...args}>Delete</AtlButton>
  {/snippet}
</Story>

<Story
  name="WithIcon"
  args={{ icon: "add", iconPosition: "start" }}
  parameters={{
    docs: {
      description: {
        story:
          'Button with a leading icon from `@design-atlas/ms-icons` (`icon="add"`).',
      },
    },
  }}
>
  {#snippet template(args)}
    <AtlButton {...args}>Add feature</AtlButton>
  {/snippet}
</Story>

<Story
  name="IconEnd"
  args={{ icon: "arrow_forward", iconPosition: "end" }}
  parameters={{
    docs: {
      description: {
        story:
          'Button with a trailing directional icon (`iconPosition="end"`), automatically mirrored in RTL layouts.',
      },
    },
  }}
>
  {#snippet template(args)}
    <AtlButton {...args}>Continue</AtlButton>
  {/snippet}
</Story>

<Story
  name="IconOnly"
  asChild
  parameters={{
    docs: {
      description: {
        story:
          "Dedicated square icon-only button (`AtlIconButton`). Always provide `label` (or `aria-label`) so screen readers announce an accessible name.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Edit feature" });
    await expect(button).toBeVisible();
  }}
>
  <AtlIconButton icon="edit-fill" label="Edit feature" />
</Story>

<Story
  name="AsLink"
  args={{
    kind: "outline",
    href: "https://www.openstreetmap.org",
    icon: "open_in_new",
    iconPosition: "end",
  }}
  parameters={{
    docs: {
      description: {
        story:
          "Passing `href` renders a native `<a>` element styled identically to `AtlButton`.",
      },
    },
  }}
  play={async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: /openstreetmap/i });
    await expect(link).toHaveAttribute("href", "https://www.openstreetmap.org");
  }}
>
  {#snippet template(args)}
    <AtlButton {...args} target="_blank" rel="noopener noreferrer">
      OpenStreetMap
    </AtlButton>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true }}
  parameters={{
    docs: {
      description: {
        story: "Disabled button state (`disabled={true}`).",
      },
    },
  }}
  play={async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Button" });
    await expect(button).toBeDisabled();
  }}
/>
