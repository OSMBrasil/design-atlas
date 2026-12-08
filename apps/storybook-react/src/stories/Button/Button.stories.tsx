import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlButton } from "@atlas/Button";
import { AtlTooltip } from "@atlas/Tooltip";

const meta = {
	title: "Components/Button",
	component: AtlButton,
	tags: ["!autodocs"],
	args: {
		children: "Save",
		variant: "solid",
		tone: "accent",
		size: "md",
		disabled: false,
	},
	argTypes: {
		variant: { control: "inline-radio", options: ["solid", "outline", "ghost"] },
		tone: { control: "inline-radio", options: ["accent", "neutral", "danger"] },
		size: { control: "inline-radio", options: ["sm", "md", "lg"] },
		iconPosition: { control: "inline-radio", options: ["start", "end"] },
		icon: { control: "text" },
	},
} satisfies Meta<typeof AtlButton>;

export default meta;
type Story = StoryObj<typeof meta>;

const row: React.CSSProperties = {
	display: "flex",
	flexWrap: "wrap",
	alignItems: "center",
	gap: "12px",
};

export const BasicUsage: Story = {};

export const Variants: Story = {
	render: () => (
		<div style={row}>
			<AtlButton variant="solid">Solid</AtlButton>
			<AtlButton variant="outline">Outline</AtlButton>
			<AtlButton variant="ghost">Ghost</AtlButton>
		</div>
	),
};

export const Tones: Story = {
	render: () => (
		<div style={{ display: "grid", gap: "12px" }}>
			{(["solid", "outline", "ghost"] as const).map((variant) => (
				<div key={variant} style={row}>
					<AtlButton variant={variant} tone="accent">Accent</AtlButton>
					<AtlButton variant={variant} tone="neutral">Neutral</AtlButton>
					<AtlButton variant={variant} tone="danger">Danger</AtlButton>
					<AtlButton variant={variant} disabled>Disabled</AtlButton>
				</div>
			))}
		</div>
	),
};

export const Sizes: Story = {
	render: () => (
		<div style={row}>
			<AtlButton size="sm">Small</AtlButton>
			<AtlButton size="md">Medium</AtlButton>
			<AtlButton size="lg">Large</AtlButton>
		</div>
	),
};

export const WithIcon: Story = {
	render: () => (
		<div style={row}>
			<AtlButton icon="add">New map</AtlButton>
			<AtlButton variant="outline" icon="download" iconPosition="end">
				Export
			</AtlButton>
		</div>
	),
};

export const IconOnly: Story = {
	render: () => (
		<div style={row}>
			<AtlTooltip text="Add">
				<AtlButton size="sm" icon="add" aria-label="Add" />
			</AtlTooltip>
			<AtlTooltip text="Edit">
				<AtlButton variant="outline" tone="neutral" icon="edit" aria-label="Edit" />
			</AtlTooltip>
			<AtlTooltip text="More options">
				<AtlButton variant="ghost" tone="neutral" icon="more_horiz" aria-label="More options" />
			</AtlTooltip>
			<AtlTooltip text="Delete">
				<AtlButton size="lg" variant="ghost" tone="danger" icon="delete" aria-label="Delete" />
			</AtlTooltip>
		</div>
	),
};

export const AsLink: Story = {
	args: { href: "#", variant: "ghost", children: "Read the docs" },
};
