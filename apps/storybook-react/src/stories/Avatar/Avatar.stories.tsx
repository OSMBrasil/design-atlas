import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlAvatar } from "@atlas/Avatar";

const meta = {
	title: "Components/Avatar",
	component: AtlAvatar,
	tags: ["autodocs"],
	args: {
		name: "Ada Lovelace",
		src: "https://avatars.githubusercontent.com/u/9919?v=4",
		size: "md",
		shape: "circle",
	},
	argTypes: {
		size: { control: "inline-radio", options: ["sm", "md", "lg"] },
		shape: { control: "inline-radio", options: ["circle", "square"] },
	},
} satisfies Meta<typeof AtlAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Fallback: Story = {
	render: () => (
		<div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
			<AtlAvatar name="Ada Lovelace" />
			<AtlAvatar name="Broken image" src="https://invalid.example/x.png" />
			<AtlAvatar fallback="?" aria-label="Unknown user" />
		</div>
	),
};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
			<AtlAvatar name="Ada Lovelace" size="sm" />
			<AtlAvatar name="Ada Lovelace" size="md" />
			<AtlAvatar name="Ada Lovelace" size="lg" />
			<AtlAvatar name="Ada Lovelace" size="lg" shape="square" />
		</div>
	),
};
