import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlUser, AtlUserMenu } from "@atlas/User";
import { AtlMenuItem, AtlMenuSub } from "@atlas/Menu";
import { AtlLink } from "@atlas/Link";
import avatarExample from "../Avatar/avatar-example.png";

const meta = {
	title: "Components/User",
	component: AtlUser,
	tags: ["autodocs"],
	args: { name: "Rick Astley", caption: "@rick_astley", src: avatarExample, size: "md" },
	argTypes: {
		size: { control: "inline-radio", options: ["sm", "md", "lg"] },
	},
} satisfies Meta<typeof AtlUser>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const WithInitials: Story = {
	args: { src: undefined, name: "Never Gonna", caption: "@never_gonna" },
};

const accounts = [
	{ id: "rick", name: "Rick Astley", caption: "@rick_astley", src: avatarExample },
	{ id: "never", name: "Never Gonna", caption: "@never_gonna", src: avatarExample },
	{ id: "give", name: "Give you up", caption: "@give-you-up", src: avatarExample },
];

export const UserMenu: Story = {
	render: () => {
		const [current, setCurrent] = useState("rick");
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
						<AtlMenuItem label="Light" />
						<AtlMenuItem label="Dark" />
						<AtlMenuItem label="System" />
					</AtlMenuSub>
					<AtlMenuItem label="Log out" />
				</AtlUserMenu>
			</div>
		);
	},
};
