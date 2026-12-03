import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { AtlCheckbox, AtlCheckboxGroup } from "@atlas/Checkbox";
import { AtlLabel } from "@atlas/Label";

const meta: Meta<typeof AtlCheckbox> = {
  title: "Components/Checkbox",
  component: AtlCheckbox,
  tags: ["!autodocs"],
  args: {
    defaultChecked: false,
    tristate: false,
    disabled: false,
    readonly: false,
    required: false,
    invalid: false,
    invalidText: "",
    label: "Receive map updates",
    description: "",
    hideLabel: false,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Label text for the checkbox.",
      table: { category: "Content" },
    },
    description: {
      control: "text",
      description: "Helper description displayed below the checkbox.",
      table: { category: "Content" },
    },
    invalidText: {
      control: "text",
      description: "Validation error message displayed when invalid is true.",
      table: { category: "Content" },
    },
    checked: {
      control: "select",
      options: [undefined, false, true, "indeterminate"],
      description: "Controlled checked state (true | false | 'indeterminate').",
      table: { category: "State" },
    },
    defaultChecked: {
      control: "select",
      options: [false, true, "indeterminate"],
      description: "Initial uncontrolled state (true | false | 'indeterminate').",
      table: { category: "State" },
    },
    tristate: {
      control: "boolean",
      description: "Cycles through unchecked -> indeterminate -> checked -> unchecked.",
      table: { category: "State" },
    },
    disabled: {
      control: "boolean",
      description: "Disables pointer and keyboard interaction.",
      table: { category: "State" },
    },
    readonly: {
      control: "boolean",
      description: "Focusable read-only guard preventing toggles.",
      table: { category: "State" },
    },
    required: {
      control: "boolean",
      description: "Marks the checkbox as required.",
      table: { category: "State" },
    },
    invalid: {
      control: "boolean",
      description: "Applies invalid styling and aria-invalid='true'.",
      table: { category: "State" },
    },
    hideLabel: {
      control: "boolean",
      description: "Visually hides the label with .sr-only.",
      table: { category: "Accessibility" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof AtlCheckbox>;

export const BasicUsage: Story = {
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Receive map updates",
    });
    await expect(checkbox).toHaveAttribute("aria-checked", "false");
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
  },
};

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
};

export const Indeterminate: Story = {
  args: {
    defaultChecked: "indeterminate",
    tristate: true,
    label: "Select all layers",
  },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Select all layers" });
    await expect(checkbox).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "false");
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "mixed");
  },
};

export const Tristate: Story = {
  args: {
    tristate: true,
    label: "Tri-state filter",
  },
};

export const WithDescription: Story = {
  args: {
    label: "Subscribe to newsletter",
    description: "You can unsubscribe at any time in your account settings.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Unavailable option",
    disabled: true,
  },
};

export const Readonly: Story = {
  args: {
    label: "Locked preference",
    defaultChecked: true,
    readonly: true,
  },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Locked preference" });
    await expect(checkbox).toHaveAttribute("aria-readonly", "true");
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
  },
};

export const Error: Story = {
  args: {
    label: "Accept terms of service",
    invalid: true,
    invalidText: "You must accept the terms to continue.",
  },
};

export const DisabledAndError: Story = {
  args: {
    label: "Accept terms of service",
    disabled: true,
    invalid: true,
    invalidText: "This option is currently unavailable.",
  },
};

export const HiddenLabel: Story = {
  args: {
    label: "Select row",
    hideLabel: true,
  },
};

export const CheckboxGroup: Story = {
  render: () => {
    const [selected, setSelected] = useState<string[]>(["roads", "buildings"]);

    return (
      <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
        <AtlLabel
          isLegend
          label="Map layers"
          description="Select which layers are visible on the map."
        />
        <AtlCheckboxGroup
          name="map-layers"
          selected={selected}
          onSelectedChange={setSelected}
        >
          <AtlCheckbox value="roads" label="Roads" />
          <AtlCheckbox value="buildings" label="Buildings" />
          <AtlCheckbox value="water" label="Waterways" />
          <AtlCheckbox value="parks" label="Parks and green areas" />
        </AtlCheckboxGroup>
      </fieldset>
    );
  },
};
