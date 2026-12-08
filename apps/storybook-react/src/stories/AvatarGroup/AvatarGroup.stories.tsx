import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlAvatarGroup } from "@atlas/AvatarGroup";
import { AtlAvatar } from "@atlas/Avatar";
import avatarExample from "../Avatar/avatar-example.png";

const people = (
	<>
		<AtlAvatar name="Rick Astley" src={avatarExample} />
		<AtlAvatar name="Rick Astley" src={avatarExample} />
		<AtlAvatar name="Rick Astley" src={avatarExample} />
		<AtlAvatar name="Rick Astley" src={avatarExample} />
		<AtlAvatar name="Gustavo Soares" />
		<AtlAvatar name="Ada Lovelace" />
		<AtlAvatar name="Alan Turing" />
	</>
);

const meta = {
	title: "Components/AvatarGroup",
	component: AtlAvatarGroup,
	tags: ["autodocs"],
	args: { size: "md", max: 4, "aria-label": "Contributors", children: people },
	argTypes: {
		size: { control: "inline-radio", options: ["sm", "md", "lg"] },
		max: { control: "number" },
		children: { control: false },
	},
} satisfies Meta<typeof AtlAvatarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: "grid", gap: "32px", justifyItems: "start" }}>
			<AtlAvatarGroup size="lg" max={4} aria-label="Contributors">{people}</AtlAvatarGroup>
			<AtlAvatarGroup size="md" max={4} aria-label="Contributors">{people}</AtlAvatarGroup>
			<AtlAvatarGroup size="sm" max={4} aria-label="Contributors">{people}</AtlAvatarGroup>
		</div>
	),
};

export const WithoutMax: Story = {
	args: { max: undefined },
};
