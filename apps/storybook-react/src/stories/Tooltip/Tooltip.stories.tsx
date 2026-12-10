import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlTooltip } from "@atlas/Tooltip";

const meta = {
	title: "Components/Tooltip",
	component: AtlTooltip,
	tags: ["!autodocs"],
	args: {
		text: "Helpful tooltip message",
		direction: "bottom",
		kind: "default",
		disabled: false,
		enterDelayMs: 300,
		children: "Hover or focus me",
	},
	argTypes: {
		icon: { control: "select" },
		direction: {
			control: "select",
			options: [
				"top",
				"top-start",
				"top-end",
				"bottom",
				"bottom-start",
				"bottom-end",
				"left",
				"left-start",
				"left-end",
				"right",
				"right-start",
				"right-end",
			],
		},
		kind: {
			control: "inline-radio",
			options: ["default", "definition", "icon"],
		},
	},
} satisfies Meta<typeof AtlTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Definition: Story = {
	args: {
		kind: "definition",
		text: "Application Programming Interface",
		children: "API",
	},
};

export const IconTrigger: Story = {
	args: {
		kind: "icon",
		icon: "info",
		text: "Additional information",
		children: undefined,
	},
};
