import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlMultiSelect } from "@atlas/MultiSelect";

const layerOptions = [
	{ value: "roads", label: "Roads" },
	{ value: "buildings", label: "Buildings" },
	{ value: "water", label: "Waterways" },
	{ value: "parks", label: "Parks" },
	{ value: "rail", label: "Railways", disabled: true },
];

const meta = {
	title: "Components/MultiSelect",
	component: AtlMultiSelect,
	tags: ["!autodocs"],
	args: {
		label: "Map layers",
		options: layerOptions,
		defaultValue: ["roads", "buildings"],
		selectAll: true,
		disabled: false,
		error: false,
	},
	argTypes: {
		icon: { control: "select" },
	},
} satisfies Meta<typeof AtlMultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Controlled: Story = {
	render: () => {
		const [selected, setSelected] = useState<string[]>(["roads"]);

		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
				<AtlMultiSelect
					label="Visible layers"
					icon="layers"
					options={layerOptions}
					value={selected}
					onValueChange={setSelected}
				/>
				<span className="body-sm color-subtle">
					Selected: {selected.length ? selected.join(", ") : "none"}
				</span>
			</div>
		);
	},
};

export const Clearable: Story = {
	args: {
		label: "Points of interest",
		options: ["Hospitals", "Schools", "Pharmacies", "Bus stops"],
		defaultValue: ["Hospitals", "Schools", "Pharmacies", "Bus stops"],
		clearable: true,
	},
};

export const InvalidAndDisabled: Story = {
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
			<AtlMultiSelect
				label="Required layers"
				options={layerOptions}
				error
				errorText="Select at least one layer."
			/>
			<AtlMultiSelect
				label="Locked layers"
				options={layerOptions}
				defaultValue={["roads"]}
				disabled
			/>
		</div>
	),
};
