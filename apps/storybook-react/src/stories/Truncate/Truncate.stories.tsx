import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlTruncate } from "@atlas/Truncate";

const meta = {
	title: "Components/Truncate",
	component: AtlTruncate,
	tags: ["!autodocs"],
	args: {
		clamp: "end",
		lines: 1,
		reveal: "none",
		children:
			"This is a very long sentence that will be truncated with an ellipsis when it overflows its container width.",
	},
	argTypes: {
		clamp: {
			control: "inline-radio",
			options: ["end", "front"],
		},
		reveal: {
			control: "inline-radio",
			options: ["none", "tooltip", "expand"],
		},
	},
	decorators: [
		(Story) => (
			<div style={{ maxWidth: "260px" }}>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof AtlTruncate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const FrontClamp: Story = {
	args: {
		clamp: "front",
		children: "/Users/gustavo/Documents/GitHub/design-atlas/packages/react/src/Truncate/AtlTruncate.tsx",
	},
};

export const MultiLine: Story = {
	args: {
		lines: 2,
		children:
			"Design Atlas provides accessible, token-driven UI components built for both Svelte and React with consistent styling and behavior.",
	},
};

export const RevealWithTooltip: Story = {
	args: {
		reveal: "tooltip",
		tooltipAlign: "top",
	},
};

export const RevealWithExpand: Story = {
	args: {
		lines: 2,
		reveal: "expand",
		expandText: "Show more",
		collapseText: "Show less",
		children:
			"Design Atlas provides accessible, token-driven UI components built for both Svelte and React with consistent styling and behavior across applications.",
	},
};
