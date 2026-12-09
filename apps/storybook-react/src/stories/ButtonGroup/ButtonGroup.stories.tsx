import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlButtonGroup } from "@atlas/ButtonGroup";
import { AtlButton } from "@atlas/Button";

const meta = {
	title: "Components/ButtonGroup",
	component: AtlButtonGroup,
	tags: ["!autodocs", "alpha"],
	args: { size: "md", attached: false, ariaLabel: "Form actions" },
	argTypes: {
		size: { control: "inline-radio", options: ["sm", "md", "lg"] },
	},
	render: (args) => (
		<AtlButtonGroup {...args}>
			<AtlButton kind="outline" tone="neutral">Cancel</AtlButton>
			<AtlButton>Save</AtlButton>
		</AtlButtonGroup>
	),
} satisfies Meta<typeof AtlButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Attached: Story = {
	args: { attached: true, ariaLabel: "Clipboard" },
	render: (args) => (
		<AtlButtonGroup {...args}>
			<AtlButton kind="outline" tone="neutral">Copy</AtlButton>
			<AtlButton kind="outline" tone="neutral">Paste</AtlButton>
			<AtlButton kind="outline" tone="neutral">Cut</AtlButton>
		</AtlButtonGroup>
	),
};

export const AttachedIconOnly: Story = {
	args: { attached: true, size: "sm", ariaLabel: "Zoom" },
	render: (args) => (
		<AtlButtonGroup {...args}>
			<AtlButton kind="outline" tone="neutral" icon="add" aria-label="Zoom in" />
			<AtlButton kind="outline" tone="neutral" icon="remove" aria-label="Zoom out" />
		</AtlButtonGroup>
	),
};
