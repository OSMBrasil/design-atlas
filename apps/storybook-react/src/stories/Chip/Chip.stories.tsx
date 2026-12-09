import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlChip } from "@atlas/Chip";

const meta = {
	title: "Components/Chip",
	component: AtlChip,
	tags: ["!autodocs"],
	args: {
		kind: "default",
		label: "Tags",
		selected: false,
		removable: false,
		disabled: false,
	},
	argTypes: {
		startIcon: { control: "select" },
		endIcon: { control: "select" },
		kind: {
			control: "inline-radio",
			options: ["default", "selected", "info", "success", "warning", "error"],
		},
	},
} satisfies Meta<typeof AtlChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const AllKinds: Story = {
	render: () => (
		<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
			<AtlChip kind="default" label="Default" />
			<AtlChip kind="selected" removable label="Selected" />
			<AtlChip kind="info" label="Info" />
			<AtlChip kind="success" label="Success" />
			<AtlChip kind="warning" label="Warning" />
			<AtlChip kind="error" label="Error" />
			<AtlChip kind="default" disabled label="Disabled" />
			<AtlChip kind="selected" removable disabled label="Disabled selected" />
		</div>
	),
};

export const WithIcons: Story = {
	render: () => (
		<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
			<AtlChip startIcon="map" label="Map" />
			<AtlChip kind="selected" startIcon="layers" removable label="Layers" />
			<AtlChip kind="info" startIcon="info" label="Info" />
			<AtlChip kind="success" endIcon="check" label="Verified" />
		</div>
	),
};

export const InteractiveFilter: Story = {
	render: () => {
		const [tags, setTags] = useState(["Roads", "Buildings", "Waterways", "Parks"]);
		const [selected, setSelected] = useState<string[]>(["Roads"]);

		function toggle(tag: string) {
			setSelected((prev) =>
				prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
			);
		}

		return (
			<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
				{tags.map((tag) => {
					const isSelected = selected.includes(tag);
					return (
						<AtlChip
							key={tag}
							label={tag}
							selected={isSelected}
							removable={isSelected}
							onClick={() => toggle(tag)}
							onRemove={() =>
								setTags((prev) => prev.filter((item) => item !== tag))
							}
						/>
					);
				})}
			</div>
		);
	},
};
