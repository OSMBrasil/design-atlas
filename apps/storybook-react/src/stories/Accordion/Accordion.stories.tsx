import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { AtlAccordion, AtlAccordionItem } from "@atlas/Accordion";

const meta: Meta<typeof AtlAccordion> = {
  title: "Components/Accordion",
  component: AtlAccordion,
  tags: ["!autodocs"],
  args: {
    type: "multiple",
    align: "end",
    outline: true,
    disabled: false,
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["multiple", "single"],
      description: "Whether one or several items can be open at the same time.",
      table: { category: "State" },
    },
    align: {
      control: "inline-radio",
      options: ["start", "end"],
      description: "Horizontal alignment of the chevron icon.",
      table: { category: "Content" },
    },
    outline: {
      control: "boolean",
      description: "Renders an outer border with rounded corners.",
      table: { category: "Content" },
    },
    disabled: {
      control: "boolean",
      description: "Disables every item in the accordion.",
      table: { category: "State" },
    },
  },
  render: (args) => (
    <AtlAccordion {...args}>
      <AtlAccordionItem value="one" title="Map layers">
        <p>Choose which layers are visible on the map.</p>
      </AtlAccordionItem>
      <AtlAccordionItem value="two" title="Export options">
        <p>Export the current view as PNG, SVG or GeoJSON.</p>
      </AtlAccordionItem>
      <AtlAccordionItem value="three" title="Sharing">
        <p>Share the map with your team through a public link.</p>
      </AtlAccordionItem>
    </AtlAccordion>
  ),
};

export default meta;
type Story = StoryObj<typeof AtlAccordion>;

export const BasicUsage: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Map layers" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("region", { name: "Map layers" })).toBeVisible();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const DefaultOpen: Story = {
  args: { defaultValue: ["two"] },
};

export const Single: Story = {
  args: { type: "single", defaultValue: "one" },
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("button", { name: "Map layers" });
    const second = canvas.getByRole("button", { name: "Export options" });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(second);
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
  },
};

export const AlignStart: Story = {
  args: { align: "start" },
};

export const NoOutline: Story = {
  args: { outline: false },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const DisabledItem: Story = {
  render: (args) => (
    <AtlAccordion {...args}>
      <AtlAccordionItem value="one" title="Available section">
        <p>This section can be toggled.</p>
      </AtlAccordionItem>
      <AtlAccordionItem value="two" title="Unavailable section" disabled>
        <p>This section is disabled.</p>
      </AtlAccordionItem>
    </AtlAccordion>
  ),
};
