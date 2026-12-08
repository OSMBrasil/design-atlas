import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlAvatar } from "@atlas/Avatar";
import avatarExample from "./avatar-example.png";

const meta = {
	title: "Components/Avatar",
	component: AtlAvatar,
	tags: ["autodocs"],
	args: {
		name: "Rick Astley",
		src: avatarExample,
		size: "md",
	},
	argTypes: {
		size: { control: "inline-radio", options: ["sm", "md", "lg"] },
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
			<AtlAvatar aria-label="Guest" />
		</div>
	),
};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: "grid", gridTemplateColumns: "repeat(3, max-content)", alignItems: "center", gap: "24px" }}>
			<AtlAvatar size="lg" aria-label="Guest" />
			<AtlAvatar size="md" aria-label="Guest" />
			<AtlAvatar size="sm" aria-label="Guest" />
			<AtlAvatar size="lg" name="Gustavo Soares" />
			<AtlAvatar size="md" name="Gustavo Soares" />
			<AtlAvatar size="sm" name="Gustavo Soares" />
			<AtlAvatar size="lg" name="Rick Astley" src={avatarExample} />
			<AtlAvatar size="md" name="Rick Astley" src={avatarExample} />
			<AtlAvatar size="sm" name="Rick Astley" src={avatarExample} />
		</div>
	),
};
