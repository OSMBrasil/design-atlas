import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
	AtlNavigationMenu,
	AtlNavigationMenuList,
	AtlNavigationMenuItem,
	AtlNavigationMenuTrigger,
	AtlNavigationMenuLink,
	AtlNavigationMenuContent,
} from "@atlas/NavigationMenu";
import { AtlMenuItem, AtlMenuDivider } from "@atlas/Menu";

const meta = {
	title: "Components/NavigationMenu",
	component: AtlNavigationMenu,
	tags: ["!autodocs", "alpha"],
	args: {
		orientation: "horizontal",
	},
	argTypes: {
		orientation: {
			control: "inline-radio",
			options: ["horizontal", "vertical"],
		},
	},
} satisfies Meta<typeof AtlNavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	// Tall enough canvas on the docs page so an open dropdown does not add a scrollbar.
	parameters: { docs: { story: { inline: true, height: "320px" } } },
	render: (args) => (
		<AtlNavigationMenu {...args} aria-label="Main navigation">
			<AtlNavigationMenuList>
				<AtlNavigationMenuItem>
					<AtlNavigationMenuTrigger icon="map">Maps</AtlNavigationMenuTrigger>
					<AtlNavigationMenuContent>
						<AtlMenuItem icon="layers" label="Standard layers" href="#layers" />
						<AtlMenuItem icon="satellite_alt" label="Satellite" href="#satellite" />
						<AtlMenuItem icon="terrain" label="Terrain" badgeNumber={3} href="#terrain" />
						<AtlMenuDivider />
						<AtlMenuItem icon="download" label="Export map" href="#export" />
					</AtlNavigationMenuContent>
				</AtlNavigationMenuItem>

				<AtlNavigationMenuItem>
					<AtlNavigationMenuTrigger icon="explore">Community</AtlNavigationMenuTrigger>
					<AtlNavigationMenuContent
						items={[
							{ label: "Forum", icon: "forum", href: "#forum" },
							{ label: "Wiki", icon: "menu_book", href: "#wiki" },
							{ label: "Events", icon: "event", badgeNumber: 12, href: "#events" },
						]}
					/>
				</AtlNavigationMenuItem>

				<AtlNavigationMenuItem>
					<AtlNavigationMenuLink href="#docs" active>
						Documentation
					</AtlNavigationMenuLink>
				</AtlNavigationMenuItem>
			</AtlNavigationMenuList>
		</AtlNavigationMenu>
	),
};

export const EndAlignedDropdown: Story = {
	// Tall enough canvas on the docs page so an open dropdown does not add a scrollbar.
	parameters: { docs: { story: { inline: true, height: "320px" } } },
	render: () => (
		<div style={{ display: "flex", justifyContent: "flex-end" }}>
			<AtlNavigationMenu aria-label="Account navigation">
				<AtlNavigationMenuList>
					<AtlNavigationMenuItem>
						<AtlNavigationMenuTrigger icon="account_circle">
							Account
						</AtlNavigationMenuTrigger>
						<AtlNavigationMenuContent align="end">
							<AtlMenuItem icon="person" label="Profile" href="#profile" />
							<AtlMenuItem icon="settings" label="Settings" href="#settings" />
							<AtlMenuDivider />
							<AtlMenuItem icon="logout" danger label="Sign out" />
						</AtlNavigationMenuContent>
					</AtlNavigationMenuItem>
				</AtlNavigationMenuList>
			</AtlNavigationMenu>
		</div>
	),
};

export const Vertical: Story = {
	render: () => (
		<div style={{ width: "220px" }}>
			<AtlNavigationMenu orientation="vertical" aria-label="Sidebar navigation">
				<AtlNavigationMenuList>
					<AtlNavigationMenuItem>
						<AtlNavigationMenuLink href="#overview" icon="home" active>
							Overview
						</AtlNavigationMenuLink>
					</AtlNavigationMenuItem>
					<AtlNavigationMenuItem>
						<AtlNavigationMenuTrigger icon="layers">Layers</AtlNavigationMenuTrigger>
						<AtlNavigationMenuContent>
							<AtlMenuItem icon="map" label="Base map" href="#base" />
							<AtlMenuItem icon="place" label="Points of interest" href="#poi" />
							<AtlMenuItem icon="route" label="Routes" href="#routes" />
						</AtlNavigationMenuContent>
					</AtlNavigationMenuItem>
					<AtlNavigationMenuItem>
						<AtlNavigationMenuLink href="#settings" icon="settings">
							Settings
						</AtlNavigationMenuLink>
					</AtlNavigationMenuItem>
				</AtlNavigationMenuList>
			</AtlNavigationMenu>
		</div>
	),
};
