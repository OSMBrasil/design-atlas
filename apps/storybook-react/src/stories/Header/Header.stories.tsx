import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlHeader } from "@atlas/Header";
import {
	AtlNavigationMenu,
	AtlNavigationMenuList,
	AtlNavigationMenuItem,
	AtlNavigationMenuTrigger,
	AtlNavigationMenuLink,
	AtlNavigationMenuContent,
} from "@atlas/NavigationMenu";
import { AtlMenuItem, AtlMenuDivider } from "@atlas/Menu";
import { AtlIcon } from "@atlas/Icon";

const meta = {
	title: "Components/Header",
	component: AtlHeader,
	tags: ["autodocs"],
	parameters: {
		layout: "fullscreen",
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
		<button
			type="button"
			style={{
				height: "36px",
				padding: "var(--spacing-8) var(--spacing-16)",
				border: "none",
				borderRadius: "var(--border-radius-4)",
				background: "transparent",
				color: "var(--color-base)",
				fontSize: "var(--font-size-16)",
				fontWeight: "var(--font-weight-semibold)",
				cursor: "pointer",
			}}
		>
			Sign In
		</button>
		<button
			type="button"
			style={{
				height: "36px",
				padding: "var(--spacing-8) var(--spacing-32)",
				border: "none",
				borderRadius: "var(--border-radius-4)",
				backgroundColor: "var(--bgn-accent)",
				color: "var(--color-inverse)",
				fontSize: "var(--font-size-16)",
				fontWeight: "var(--font-weight-regular)",
				cursor: "pointer",
			}}
		>
			Login
		</button>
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
