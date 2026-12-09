import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlBadge } from "@atlas/Badge";

const meta = {
	title: "Components/Badge",
	component: AtlBadge,
	tags: ["!autodocs"],
	args: {
		kind: "info",
		count: 120,
		max: 99,
	},
	argTypes: {
		kind: {
			control: "inline-radio",
			options: ["info", "dot"],
		},
	},
} satisfies Meta<typeof AtlBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Variants: Story = {
	render: () => (
		<div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
			<AtlBadge count={5} />
			<AtlBadge count={42} />
			<AtlBadge count={120} />
			<AtlBadge kind="dot" aria-label="Unread notifications" />
		</div>
	),
};
