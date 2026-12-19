import React, { useState } from "react";
import { addons } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlUser, AtlUserMenu } from "@atlas/User";
import {
	AtlMenuItem,
	AtlMenuRadioGroup,
	AtlMenuRadioItem,
	AtlMenuSub,
} from "@atlas/Menu";
import { AtlLink } from "@atlas/Link";
import avatarExample from "../Avatar/avatar-example.png";

const meta = {
	title: "Components/User",
	component: AtlUser,
	tags: ["!autodocs", "alpha"],
	args: { name: "Rick Astley", caption: "@rick_astley", src: avatarExample, size: "md" },
	argTypes: {
		size: { control: "inline-radio", options: ["sm", "md", "lg"] },
		variant: { control: "inline-radio", options: ["plain", "chip"] },
		endIcon: { control: "select" },
	},
} satisfies Meta<typeof AtlUser>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const WithInitials: Story = {
	args: { src: undefined, name: "Never Gonna", caption: "@never_gonna" },
};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: "grid", gap: "24px", justifyItems: "start" }}>
			<AtlUser
				size="lg"
				name="Rick Astley"
				caption="@rick_astley"
				src={avatarExample}
				stats={[
					{ value: 42, label: "Edits" },
					{ value: 42, label: "Followers" },
					{ value: 42, label: "Following" },
				]}
			/>
			<AtlUser size="md" name="Rick Astley" caption="@rick_astley" src={avatarExample} />
			<AtlUser size="sm" name="Rick Astley" src={avatarExample} />
		</div>
	),
};

export const Chip: Story = {
	args: { variant: "chip", href: "https://www.openstreetmap.org/" },
};

const accounts = [
	{ id: "rick", name: "Rick Astley", caption: "@rick_astley", src: avatarExample },
	{ id: "never", name: "Never Gonna", caption: "@never_gonna", src: avatarExample },
	{ id: "give", name: "Give you up", caption: "@give-you-up", src: avatarExample },
];

export const ChipWithoutLink: Story = {
	render: () => {
		const [current, setCurrent] = useState("rick");
		return (
			<AtlUserMenu
				variant="chip"
				align="start"
				accounts={accounts}
				currentAccountId={current}
				onAccountSelect={setCurrent}
			/>
		);
	},
};

export const UserMenu: Story = {
	render: () => {
		const [current, setCurrent] = useState("rick");
		// Start from the theme in use ("system" follows the OS preference).
		const [theme, setTheme] = useState(
			() => document.documentElement.dataset.atlTheme ?? "system",
		);

		// Applies the theme to the story the same way the toolbar's theme switch does.
		function changeTheme(next: string) {
			setTheme(next);
			addons.getChannel().emit("atlas/preview-state", { theme: next });
		}

		return (
			<div style={{ display: "flex", justifyContent: "flex-end", width: "320px" }}>
				<AtlUserMenu
					accounts={accounts}
					currentAccountId={current}
					onAccountSelect={setCurrent}
					actions={
						<>
							<AtlMenuItem icon="person_add" label="Add another account" />
							<AtlMenuItem icon="logout" label="Log out of all accounts" />
						</>
					}
					links={
						<>
							<AtlLink href="#" size="sm">Terms of use</AtlLink>
							<AtlLink href="#" size="sm">Privacy policy</AtlLink>
							<AtlLink href="#" size="sm">Contributor terms</AtlLink>
						</>
					}
				>
					<AtlMenuItem label="Profile" />
					<AtlMenuItem label="Settings" />
					<AtlMenuSub label="Theme">
						<AtlMenuRadioGroup value={theme} onValueChange={changeTheme}>
							<AtlMenuRadioItem value="light" label="Light" />
							<AtlMenuRadioItem value="dark" label="Dark" />
							<AtlMenuRadioItem value="system" label="System" />
						</AtlMenuRadioGroup>
					</AtlMenuSub>
					<AtlMenuItem label="Log out" />
				</AtlUserMenu>
			</div>
		);
	},
};
