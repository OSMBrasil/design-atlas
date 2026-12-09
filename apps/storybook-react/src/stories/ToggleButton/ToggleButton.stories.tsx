import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
	AtlToggleButton,
	AtlToggleGroup,
	AtlToggleGroupItem,
} from "@atlas/ToggleButton";

const meta = {
	title: "Components/ToggleButton",
	component: AtlToggleButton,
	tags: ["!autodocs", "alpha"],
	args: { children: "Follow location", icon: "my_location", size: "md", defaultPressed: false },
	argTypes: {
		size: { control: "inline-radio", options: ["sm", "md", "lg"] },
		icon: { control: "select" },
	},
} satisfies Meta<typeof AtlToggleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const IconOnly: Story = {
	args: { children: undefined, icon: "layers", "aria-label": "Show layers" },
};

export const Group: Story = {
	render: () => {
		const [value, setValue] = useState("map");
		return (
			<AtlToggleGroup value={value} onValueChange={setValue} ariaLabel="Base layer">
				<AtlToggleGroupItem value="map">Map</AtlToggleGroupItem>
				<AtlToggleGroupItem value="satellite">Satellite</AtlToggleGroupItem>
				<AtlToggleGroupItem value="terrain">Terrain</AtlToggleGroupItem>
			</AtlToggleGroup>
		);
	},
};

export const GroupSizes: Story = {
	render: () => (
		<div style={{ display: "grid", gap: "12px", justifyItems: "start" }}>
			{(["sm", "md", "lg"] as const).map((size) => (
				<AtlToggleGroup key={size} size={size} defaultValue="map" ariaLabel={`Base layer (${size})`}>
					<AtlToggleGroupItem value="map" icon="map" aria-label="Map" />
					<AtlToggleGroupItem value="satellite" icon="satellite_alt" aria-label="Satellite" />
				</AtlToggleGroup>
			))}
		</div>
	),
};

export const Disabled: Story = {
	render: () => (
		<div style={{ display: "grid", gap: "12px", justifyItems: "start" }}>
			<AtlToggleButton icon="my_location" disabled>
				Follow location
			</AtlToggleButton>
			<AtlToggleGroup defaultValue="map" disabled ariaLabel="Base layer (disabled)">
				<AtlToggleGroupItem value="map">Map</AtlToggleGroupItem>
				<AtlToggleGroupItem value="satellite">Satellite</AtlToggleGroupItem>
			</AtlToggleGroup>
		</div>
	),
};
