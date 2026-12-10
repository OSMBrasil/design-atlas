import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlHeader } from "@atlas/Header";
import { AtlButton } from "@atlas/Button";
import {
	AtlNavigationMenu,
	AtlNavigationMenuList,
	AtlNavigationMenuItem,
	AtlNavigationMenuTrigger,
	AtlNavigationMenuLink,
	AtlNavigationMenuContent,
} from "@atlas/NavigationMenu";
import { AtlMenuItem, AtlMenuDivider } from "@atlas/Menu";
import { AtlUserMenu } from "@atlas/User";
import { AtlLink } from "@atlas/Link";
import avatarExample from "../Avatar/avatar-example.png";
import { AtlIcon } from "@atlas/Icon";

const meta = {
	title: "Components/Header",
	component: AtlHeader,
	tags: ["autodocs", "alpha"],
	parameters: {
		layout: "fullscreen",
		// Tall enough canvas on the docs page so an open dropdown does not add a scrollbar.
		docs: { story: { inline: true, height: "360px" } },
	},
	args: {
		title: "OpenHistoricMap",
		brandHref: "#home",
		size: "responsive",
	},
	argTypes: {
		size: {
			control: "inline-radio",
			options: ["responsive", "desktop", "mobile"],
		},
	},
} satisfies Meta<typeof AtlHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const brandLogo = (
	<span
		style={{
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			width: "36px",
			height: "36px",
			borderRadius: "50%",
			backgroundColor: "var(--bgn-accent-hover, #2f4528)",
			color: "var(--color-inverse, #ffffff)",
		}}
		aria-hidden="true"
	>
		<AtlIcon icon="account_balance" size="20px" />
	</span>
);

const headerActions = (
	<>
		<AtlButton kind="ghost" tone="neutral">
			Sign In
		</AtlButton>
		<AtlButton>Login</AtlButton>
	</>
);

export const Desktop: Story = {
	args: {
		size: "desktop",
	},
	render: (args) => (
		<AtlHeader
			{...args}
			logo={brandLogo}
			navigation={
				<AtlNavigationMenu aria-label="Main navigation">
					<AtlNavigationMenuList>
						<AtlNavigationMenuItem>
							<AtlNavigationMenuLink href="#home" active>
								Home
							</AtlNavigationMenuLink>
						</AtlNavigationMenuItem>
						<AtlNavigationMenuItem>
							<AtlNavigationMenuTrigger>About</AtlNavigationMenuTrigger>
							<AtlNavigationMenuContent>
								<AtlMenuItem icon="info" label="Mission" href="#mission" />
								<AtlMenuItem icon="history" label="Timeline" href="#timeline" />
								<AtlMenuDivider />
								<AtlMenuItem icon="menu_book" label="Documentation" href="#docs" />
							</AtlNavigationMenuContent>
						</AtlNavigationMenuItem>
						<AtlNavigationMenuItem>
							<AtlNavigationMenuLink href="#team">Team</AtlNavigationMenuLink>
						</AtlNavigationMenuItem>
					</AtlNavigationMenuList>
				</AtlNavigationMenu>
			}
			actions={headerActions}
		/>
	),
};

export const Mobile: Story = {
	args: {
		size: "mobile",
	},
	render: (args) => (
		<div style={{ maxWidth: "436px" }}>
			<AtlHeader
				{...args}
				logo={brandLogo}
				navigation={
					<AtlNavigationMenu orientation="vertical" aria-label="Mobile navigation">
						<AtlNavigationMenuList>
							<AtlNavigationMenuItem>
								<AtlNavigationMenuLink href="#home" active>
									Home
								</AtlNavigationMenuLink>
							</AtlNavigationMenuItem>
							<AtlNavigationMenuItem>
								<AtlNavigationMenuLink href="#about">About</AtlNavigationMenuLink>
							</AtlNavigationMenuItem>
							<AtlNavigationMenuItem>
								<AtlNavigationMenuLink href="#team">Team</AtlNavigationMenuLink>
							</AtlNavigationMenuItem>
						</AtlNavigationMenuList>
					</AtlNavigationMenu>
				}
				actions={headerActions}
			/>
		</div>
	),
};

const accounts = [
	{ id: "rick", name: "Rick Astley", caption: "@rick_astley", src: avatarExample },
	{ id: "never", name: "Never Gonna", caption: "@never_gonna", src: avatarExample },
];

// Signed-in state: the sign-in buttons are replaced by the user menu.
export const LoggedIn: Story = {
	args: {
		size: "desktop",
	},
	render: (args) => {
		const [current, setCurrent] = useState("rick");
		return (
			<AtlHeader
				{...args}
				logo={brandLogo}
				navigation={
					<AtlNavigationMenu aria-label="Main navigation">
						<AtlNavigationMenuList>
							<AtlNavigationMenuItem>
								<AtlNavigationMenuLink href="#home" active>
									Home
								</AtlNavigationMenuLink>
							</AtlNavigationMenuItem>
							<AtlNavigationMenuItem>
								<AtlNavigationMenuLink href="#about">About</AtlNavigationMenuLink>
							</AtlNavigationMenuItem>
							<AtlNavigationMenuItem>
								<AtlNavigationMenuLink href="#team">Team</AtlNavigationMenuLink>
							</AtlNavigationMenuItem>
						</AtlNavigationMenuList>
					</AtlNavigationMenu>
				}
				actions={
					<AtlUserMenu
						accounts={accounts}
						currentAccountId={current}
						onAccountSelect={setCurrent}
						align="end"
						size="sm"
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
							</>
						}
					>
						<AtlMenuItem label="Profile" />
						<AtlMenuItem label="Settings" />
						<AtlMenuItem label="Log out" />
					</AtlUserMenu>
				}
			/>
		);
	},
};
