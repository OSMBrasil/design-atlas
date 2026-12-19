import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlAvatar, AtlAvatarGroup } from "@atlas/Avatar";
import { AtlTooltip } from "@atlas/Tooltip";
import avatarExample from "./avatar-example.png";

const meta = {
	title: "Components/Avatar",
	component: AtlAvatar,
	tags: ["autodocs", "alpha"],
	args: {
		name: "Rick Astley",
		src: avatarExample,
		size: "md",
	},
	argTypes: {
		size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl"] },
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
		<div style={{ display: "grid", gridTemplateColumns: "repeat(5, max-content)", alignItems: "center", gap: "24px" }}>
			<AtlAvatar size="xl" aria-label="Guest" />
			<AtlAvatar size="lg" aria-label="Guest" />
			<AtlAvatar size="md" aria-label="Guest" />
			<AtlAvatar size="sm" aria-label="Guest" />
			<AtlAvatar size="xs" aria-label="Guest" />
			<AtlAvatar size="xl" name="Gustavo Soares" />
			<AtlAvatar size="lg" name="Gustavo Soares" />
			<AtlAvatar size="md" name="Gustavo Soares" />
			<AtlAvatar size="sm" name="Gustavo Soares" />
			<AtlAvatar size="xs" name="Gustavo Soares" />
			<AtlAvatar size="xl" name="Rick Astley" src={avatarExample} />
			<AtlAvatar size="lg" name="Rick Astley" src={avatarExample} />
			<AtlAvatar size="md" name="Rick Astley" src={avatarExample} />
			<AtlAvatar size="sm" name="Rick Astley" src={avatarExample} />
			<AtlAvatar size="xs" name="Rick Astley" src={avatarExample} />
		</div>
	),
};

export const WithTooltip: Story = {
	render: () => (
		<AtlTooltip text="@rick_astley" direction="bottom">
			<AtlAvatar name="Rick Astley" src={avatarExample} />
		</AtlTooltip>
	),
};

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

export const Group: Story = {
	render: () => (
		<div style={{ display: "grid", gap: "32px", justifyItems: "start" }}>
			<AtlAvatarGroup size="xl" max={4} aria-label="Contributors">{people}</AtlAvatarGroup>
			<AtlAvatarGroup size="lg" max={4} aria-label="Contributors">{people}</AtlAvatarGroup>
			<AtlAvatarGroup size="md" max={4} aria-label="Contributors">{people}</AtlAvatarGroup>
			<AtlAvatarGroup size="sm" max={4} aria-label="Contributors">{people}</AtlAvatarGroup>
			<AtlAvatarGroup size="xs" max={4} aria-label="Contributors">{people}</AtlAvatarGroup>
		</div>
	),
};

export const GroupWithoutMax: Story = {
	render: () => <AtlAvatarGroup aria-label="Contributors">{people}</AtlAvatarGroup>,
};
