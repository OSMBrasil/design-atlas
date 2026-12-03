import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckboxNative } from "@atlas/CheckboxNative";

const meta: Meta<typeof CheckboxNative> = {
  title: "Components/CheckboxNative",
  component: CheckboxNative,
  args: {
    defaultChecked: false,
    error: false,
    children: "Checkbox native",
  },
  argTypes: {
    checked: { control: "boolean", table: { category: "State" } },
    defaultChecked: { control: "boolean", table: { category: "State" } },
    error: { control: "boolean", table: { category: "State" } },
    children: { control: "text", table: { category: "Content" } },
  },
};

export default meta;
type Story = StoryObj<typeof CheckboxNative>;

export const BasicUsage: Story = {};

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
};

export const Error: Story = {
  args: {
    error: true,
  },
};

export const CheckedError: Story = {
  args: {
    defaultChecked: true,
    error: true,
  },
};
